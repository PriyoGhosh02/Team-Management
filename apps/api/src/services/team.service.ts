import {
  AddTeamMemberInput,
  CreateTeamInput,
  UpdateTeamInput,
} from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { UserRecord } from '../repositories/types';
import { ConflictError, NotFoundError } from '../utils/errors';
import { toTeamDto, toTeamMemberDto } from '../utils/serializers';
import { hydrateActivityLogs, recordActivity } from './activity.service';
import { hydrateProjects } from './project.service';

export async function listTeams(orgId: string) {
  const store = getStore();
  const teams = await store.teams.findByOrg(orgId);
  if (teams.length === 0) return [];

  teams.sort((a, b) => a.name.localeCompare(b.name));

  const leaderIds = Array.from(
    new Set(teams.map((t) => t.leaderId).filter((id): id is string => Boolean(id)))
  );

  const [leaders, allTeamMembers, allProjects] = await Promise.all([
    leaderIds.length ? store.users.findByIds(leaderIds) : [],
    store.teamMembers.findByOrg(orgId),
    store.projects.findByOrg(orgId),
  ]);

  const leaderMap = new Map<string, UserRecord>(leaders.map((u) => [u.id, u]));
  const memberCountMap = new Map<string, number>();
  for (const m of allTeamMembers) {
    memberCountMap.set(m.teamId, (memberCountMap.get(m.teamId) ?? 0) + 1);
  }
  const projectCountMap = new Map<string, number>();
  for (const p of allProjects) {
    if (p.teamId) {
      projectCountMap.set(p.teamId, (projectCountMap.get(p.teamId) ?? 0) + 1);
    }
  }

  return teams.map((t) =>
    toTeamDto(t, {
      leader: t.leaderId ? leaderMap.get(t.leaderId) ?? null : null,
      memberCount: memberCountMap.get(t.id) ?? 0,
      projectCount: projectCountMap.get(t.id) ?? 0,
    })
  );
}

export async function createTeam(
  orgId: string,
  actorId: string,
  input: CreateTeamInput
) {
  const store = getStore();
  const existing = await store.teams.findByOrgAndName(orgId, input.name);
  if (existing) {
    throw new ConflictError('A team with this name already exists in the organization');
  }

  const memberIdsSet = new Set<string>(input.memberIds ?? []);
  if (input.leaderId) {
    memberIdsSet.add(input.leaderId);
  }

  const memberIds = Array.from(memberIdsSet);
  if (memberIds.length > 0) {
    const orgMembers = await store.organizationMembers.findByOrg(orgId);
    const activeMemberIds = new Set(
      orgMembers.filter((m) => m.status === 'active').map((m) => m.userId)
    );
    const allValid = memberIds.every((uid) => activeMemberIds.has(uid));
    if (!allValid) {
      throw new NotFoundError('One or more selected members do not belong to this organization');
    }
  }

  const team = await store.teams.create({
    organizationId: orgId,
    name: input.name,
    description: input.description ?? null,
    color: input.color ?? '#6366f1',
    leaderId: input.leaderId ?? null,
  });

  if (memberIds.length > 0) {
    await Promise.all(
      memberIds.map((uid) =>
        store.teamMembers.upsert({
          organizationId: orgId,
          teamId: team.id,
          userId: uid,
          role: uid === input.leaderId ? 'leader' : 'member',
        })
      )
    );
  }

  await recordActivity({
    organizationId: orgId,
    teamId: team.id,
    actorId,
    actionType: 'team.created',
    entityType: 'team',
    entityId: team.id,
    newValue: { name: team.name },
  });

  const leader = team.leaderId ? await store.users.findById(team.leaderId) : null;
  return toTeamDto(team, {
    leader,
    memberCount: memberIds.length,
    projectCount: 0,
  });
}

export async function getTeamDetail(orgId: string, teamId: string) {
  if (!isValidEntityId(teamId)) throw new NotFoundError('Team not found');
  const store = getStore();
  const team = await store.teams.findByIdAndOrg(teamId, orgId);
  if (!team) throw new NotFoundError('Team not found');

  const [teamMembers, orgProjects, orgActivities, leader] = await Promise.all([
    store.teamMembers.findByTeam(team.id),
    store.projects.findByOrg(orgId),
    store.activityLogs.findByOrg(orgId, 100),
    team.leaderId ? store.users.findById(team.leaderId) : null,
  ]);

  teamMembers.sort((a, b) => {
    if (a.role !== b.role) return a.role.localeCompare(b.role);
    return a.joinedAt.getTime() - b.joinedAt.getTime();
  });

  const projects = orgProjects
    .filter((p) => p.teamId === team.id)
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  const activities = orgActivities
    .filter((a) => a.teamId === team.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 20);

  const userIds = Array.from(new Set(teamMembers.map((m) => m.userId)));
  const users = userIds.length ? await store.users.findByIds(userIds) : [];
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));

  const members = teamMembers
    .map((m) => {
      const user = userMap.get(m.userId);
      return user ? toTeamMemberDto(m, user) : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const hydratedProjects = await hydrateProjects(projects);
  const hydratedActivity = await hydrateActivityLogs(activities);

  return {
    team: toTeamDto(team, {
      leader,
      memberCount: members.length,
      projectCount: hydratedProjects.length,
    }),
    members,
    projects: hydratedProjects,
    activity: hydratedActivity,
  };
}

export async function updateTeam(
  orgId: string,
  teamId: string,
  actorId: string,
  input: UpdateTeamInput
) {
  if (!isValidEntityId(teamId)) throw new NotFoundError('Team not found');
  const store = getStore();
  const team = await store.teams.findByIdAndOrg(teamId, orgId);
  if (!team) throw new NotFoundError('Team not found');

  const patch: Parameters<typeof store.teams.updateById>[1] = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.description !== undefined) patch.description = input.description;
  if (input.color !== undefined) patch.color = input.color;

  if (input.leaderId !== undefined) {
    if (input.leaderId) {
      const orgMember = await store.organizationMembers.findByOrgAndUser(orgId, input.leaderId);
      if (!orgMember || orgMember.status !== 'active') {
        throw new NotFoundError('Leader must be an active organization member');
      }

      await store.teamMembers.upsert({
        organizationId: orgId,
        teamId: team.id,
        userId: input.leaderId,
        role: 'leader',
      });
    }
    patch.leaderId = input.leaderId ?? null;
  }

  const updated = (await store.teams.updateById(team.id, patch)) ?? team;
  await recordActivity({
    organizationId: orgId,
    teamId: updated.id,
    actorId,
    actionType: 'team.updated',
    entityType: 'team',
    entityId: updated.id,
    newValue: { name: updated.name },
  });

  const [leader, teamMembers, orgProjects] = await Promise.all([
    updated.leaderId ? store.users.findById(updated.leaderId) : null,
    store.teamMembers.findByTeam(updated.id),
    store.projects.findByOrg(orgId),
  ]);

  const projectCount = orgProjects.filter((p) => p.teamId === updated.id).length;

  return toTeamDto(updated, {
    leader,
    memberCount: teamMembers.length,
    projectCount,
  });
}

export async function deleteTeam(orgId: string, teamId: string, actorId: string) {
  if (!isValidEntityId(teamId)) throw new NotFoundError('Team not found');
  const store = getStore();
  const team = await store.teams.findByIdAndOrg(teamId, orgId);
  if (!team) throw new NotFoundError('Team not found');

  await store.teams.updateById(team.id, { deletedAt: new Date() });
  await store.teamMembers.deleteByTeam(team.id);
  await store.projects.clearTeamFromProjects(orgId, team.id);
  await recordActivity({
    organizationId: orgId,
    teamId: team.id,
    actorId,
    actionType: 'team.deleted',
    entityType: 'team',
    entityId: team.id,
    previousValue: { name: team.name },
  });
}

export async function addTeamMember(
  orgId: string,
  teamId: string,
  input: AddTeamMemberInput
) {
  if (!isValidEntityId(teamId)) throw new NotFoundError('Team not found');
  const store = getStore();
  const [team, orgMember, user] = await Promise.all([
    store.teams.findByIdAndOrg(teamId, orgId),
    store.organizationMembers.findByOrgAndUser(orgId, input.userId),
    store.users.findById(input.userId),
  ]);

  if (!team) throw new NotFoundError('Team not found');
  if (!orgMember || orgMember.status !== 'active' || !user) {
    throw new NotFoundError('Organization member not found');
  }

  const member = await store.teamMembers.upsert({
    organizationId: orgId,
    teamId: team.id,
    userId: input.userId,
    role: input.role,
  });

  if (input.role === 'leader') {
    await store.teams.updateById(team.id, { leaderId: user.id });
  }

  return toTeamMemberDto(member, user);
}

export async function removeTeamMember(orgId: string, teamId: string, userId: string) {
  if (!isValidEntityId(teamId)) throw new NotFoundError('Team not found');
  const store = getStore();
  const team = await store.teams.findByIdAndOrg(teamId, orgId);
  if (!team) throw new NotFoundError('Team not found');

  const deleted = await store.teamMembers.deleteByTeamAndUser(team.id, userId);
  if (!deleted) throw new NotFoundError('Team member not found');

  if (team.leaderId === userId) {
    await store.teams.updateById(team.id, { leaderId: null });
  }
}
