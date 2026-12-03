import {
  AddProjectMemberInput,
  CreateLabelInput,
  CreateProjectInput,
  OrgRole,
  ProjectDto,
  UpdateLabelInput,
  UpdateProjectInput,
} from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { ProjectRecord, TeamRecord, UserRecord } from '../repositories/types';
import { emitToOrganization, emitToProject } from '../sockets';
import { ConflictError, NotFoundError } from '../utils/errors';
import { toLabelDto, toProjectDto, toProjectMemberDto } from '../utils/serializers';
import { assertProjectAccess, getAccessibleProjectIds } from './access.service';
import { hydrateActivityLogs, recordActivity } from './activity.service';
import { createNotification } from './notification.service';

export async function hydrateProjects(projects: ProjectRecord[]): Promise<ProjectDto[]> {
  if (projects.length === 0) return [];

  const store = getStore();
  const projectIdSet = new Set(projects.map((p) => p.id));
  const orgIds = Array.from(new Set(projects.map((p) => p.organizationId)));
  const managerIds = Array.from(
    new Set(projects.map((p) => p.managerId).filter((id): id is string => Boolean(id)))
  );
  const teamIds = Array.from(
    new Set(projects.map((p) => p.teamId).filter((id): id is string => Boolean(id)))
  );

  const [orgs, managers, teams, tasksPerOrg, membersPerOrg] = await Promise.all([
    store.organizations.listByIds(orgIds),
    managerIds.length ? store.users.findByIds(managerIds) : [],
    teamIds.length ? store.teams.findByIds(teamIds) : [],
    Promise.all(orgIds.map((oid) => store.tasks.findByOrg(oid))),
    Promise.all(orgIds.map((oid) => store.projectMembers.findByOrg(oid))),
  ]);

  const doneStatusesByOrg = new Map<string, Set<string>>();
  for (const org of orgs) {
    const doneKeys = org.settings.customTaskStatuses
      .filter((s) => s.category === 'done')
      .map((s) => s.key);
    doneStatusesByOrg.set(org.id, new Set(doneKeys.length ? doneKeys : ['done']));
  }

  const managerMap = new Map<string, UserRecord>(managers.map((u) => [u.id, u]));
  const teamMap = new Map<string, TeamRecord>(teams.map((t) => [t.id, t]));

  const taskStatMap = new Map<string, string[]>();
  for (const orgTasks of tasksPerOrg) {
    for (const t of orgTasks) {
      if (!projectIdSet.has(t.projectId)) continue;
      const arr = taskStatMap.get(t.projectId) ?? [];
      arr.push(t.status);
      taskStatMap.set(t.projectId, arr);
    }
  }

  const memberCountMap = new Map<string, number>();
  for (const orgMembers of membersPerOrg) {
    for (const m of orgMembers) {
      if (!projectIdSet.has(m.projectId)) continue;
      memberCountMap.set(m.projectId, (memberCountMap.get(m.projectId) ?? 0) + 1);
    }
  }

  return projects.map((p) => {
    const statuses = taskStatMap.get(p.id) ?? [];
    const doneSet = doneStatusesByOrg.get(p.organizationId) ?? new Set(['done']);
    const completedTaskCount = statuses.filter((s) => doneSet.has(s)).length;
    const team = p.teamId ? teamMap.get(p.teamId) : undefined;

    return toProjectDto(p, {
      manager: p.managerId ? managerMap.get(p.managerId) ?? null : null,
      team: team ? { id: team.id, name: team.name, color: team.color } : null,
      taskCount: statuses.length,
      completedTaskCount,
      memberCount: memberCountMap.get(p.id) ?? 0,
    });
  });
}

export async function listProjects(
  orgId: string,
  userId: string,
  orgRole: OrgRole,
  filters: { status?: string; priority?: string; search?: string; teamId?: string }
) {
  const accessibleIds = await getAccessibleProjectIds(orgId, userId, orgRole);
  if (accessibleIds.length === 0) return [];

  const accessibleSet = new Set(accessibleIds);
  const allProjects = await getStore().projects.findByOrg(orgId);

  let projects = allProjects.filter((p) => accessibleSet.has(p.id));

  if (filters.status && filters.status !== 'all') {
    projects = projects.filter((p) => p.status === filters.status);
  } else if (!filters.status) {
    projects = projects.filter((p) => p.status !== 'archived');
  }

  if (filters.priority && filters.priority !== 'all') {
    projects = projects.filter((p) => p.priority === filters.priority);
  }

  if (filters.teamId && isValidEntityId(filters.teamId)) {
    projects = projects.filter((p) => p.teamId === filters.teamId);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    projects = projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.key.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q)
    );
  }

  projects.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  return hydrateProjects(projects);
}

export async function createProject(
  orgId: string,
  actorId: string,
  actorName: string,
  input: CreateProjectInput
) {
  const store = getStore();
  const existingKey = await store.projects.findByKey(orgId, input.key.toUpperCase());
  if (existingKey) {
    throw new ConflictError(`Project key "${input.key}" is already in use`, 'PROJECT_KEY_TAKEN');
  }

  const managerId = input.managerId ?? actorId;

  if (input.teamId) {
    const team = await store.teams.findByIdAndOrg(input.teamId, orgId);
    if (!team) throw new NotFoundError('Assigned team not found in this organization');
  }

  const memberIds = Array.from(new Set([...(input.memberIds ?? []), actorId, managerId]));
  const orgMembers = await store.organizationMembers.findByOrg(orgId);
  const activeMemberIds = new Set(
    orgMembers.filter((m) => m.status === 'active').map((m) => m.userId)
  );
  if (!memberIds.every((uid) => activeMemberIds.has(uid))) {
    throw new NotFoundError('One or more selected project members are not active in this organization');
  }

  const project = await store.projects.create({
    organizationId: orgId,
    name: input.name,
    key: input.key.toUpperCase(),
    description: input.description ?? null,
    status: input.status ?? 'planning',
    priority: input.priority ?? 'medium',
    startDate: input.startDate ? new Date(input.startDate) : null,
    deadline: input.deadline ? new Date(input.deadline) : null,
    managerId,
    teamId: input.teamId ?? null,
    color: input.color ?? '#4f46e5',
    isPrivate: input.isPrivate ?? false,
  });

  await Promise.all(
    memberIds.map((uid) =>
      store.projectMembers.upsert({
        organizationId: orgId,
        projectId: project.id,
        userId: uid,
        role: uid === managerId ? 'manager' : 'member',
        addedBy: actorId,
      })
    )
  );

  await recordActivity({
    organizationId: orgId,
    projectId: project.id,
    teamId: project.teamId,
    actorId,
    actionType: 'project.created',
    entityType: 'project',
    entityId: project.id,
    newValue: { name: project.name, key: project.key },
  });

  if (project.teamId) {
    const teamMembers = await store.teamMembers.findByTeam(project.teamId);
    await Promise.all(
      teamMembers.map((tm) =>
        createNotification({
          organizationId: orgId,
          recipientId: tm.userId,
          actorId,
          type: 'project_assigned_to_team',
          title: 'New project assigned to your team',
          description: `${actorName} created ${project.name} (${project.key}) for your team.`,
          entityType: 'project',
          entityId: project.id,
          actionUrl: `/projects/${project.id}`,
        })
      )
    );
  }

  const [dto] = await hydrateProjects([project]);
  emitToOrganization(orgId, 'project:updated', { project: dto! });
  return dto!;
}

export async function getProjectDetail(
  orgId: string,
  projectId: string,
  userId: string,
  orgRole: OrgRole
) {
  const project = await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId,
    orgRole,
    mode: 'read',
  });

  const store = getStore();
  const [hydratedList, members, labels] = await Promise.all([
    hydrateProjects([project]),
    store.projectMembers.findByProject(project.id),
    store.labels.findByOrg(orgId, project.id),
  ]);

  members.sort((a, b) => {
    if (a.role !== b.role) return a.role.localeCompare(b.role);
    return a.createdAt.getTime() - b.createdAt.getTime();
  });
  labels.sort((a, b) => a.name.localeCompare(b.name));

  const userIds = Array.from(new Set(members.map((m) => m.userId)));
  const users = userIds.length ? await store.users.findByIds(userIds) : [];
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));

  return {
    project: hydratedList[0]!,
    members: members
      .map((m) => {
        const u = userMap.get(m.userId);
        return u ? toProjectMemberDto(m, u) : null;
      })
      .filter((v): v is NonNullable<typeof v> => v !== null),
    labels: labels.map(toLabelDto),
  };
}

export async function updateProject(
  orgId: string,
  projectId: string,
  actorId: string,
  actorName: string,
  orgRole: OrgRole,
  input: UpdateProjectInput
) {
  const project = await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId: actorId,
    orgRole,
    mode: 'manage',
  });

  const store = getStore();
  const prevTeamId = project.teamId ?? null;
  const prevStatus = project.status;

  const patch: Parameters<typeof store.projects.updateById>[1] = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.description !== undefined) patch.description = input.description;
  if (input.status !== undefined) patch.status = input.status;
  if (input.priority !== undefined) patch.priority = input.priority;
  if (input.startDate !== undefined) {
    patch.startDate = input.startDate ? new Date(input.startDate) : null;
  }
  if (input.deadline !== undefined) {
    patch.deadline = input.deadline ? new Date(input.deadline) : null;
  }
  if (input.color !== undefined) patch.color = input.color;
  if (input.isPrivate !== undefined) patch.isPrivate = input.isPrivate;

  if (input.managerId !== undefined) {
    if (input.managerId) {
      const m = await store.organizationMembers.findByOrgAndUser(orgId, input.managerId);
      if (!m || m.status !== 'active') {
        throw new NotFoundError('Manager not found in organization');
      }
      await store.projectMembers.upsert({
        organizationId: orgId,
        projectId: project.id,
        userId: input.managerId,
        role: 'manager',
        addedBy: actorId,
      });
      patch.managerId = input.managerId;
    } else {
      patch.managerId = null;
    }
  }

  if (input.teamId !== undefined) {
    if (input.teamId) {
      const team = await store.teams.findByIdAndOrg(input.teamId, orgId);
      if (!team) throw new NotFoundError('Team not found in organization');
      patch.teamId = team.id;
    } else {
      patch.teamId = null;
    }
  }

  const updated = (await store.projects.updateById(project.id, patch)) ?? project;

  await recordActivity({
    organizationId: orgId,
    projectId: updated.id,
    teamId: updated.teamId,
    actorId,
    actionType:
      input.status === 'archived' && prevStatus !== 'archived'
        ? 'project.archived'
        : prevStatus === 'archived' && input.status && input.status !== 'archived'
          ? 'project.restored'
          : 'project.updated',
    entityType: 'project',
    entityId: updated.id,
    previousValue: { status: prevStatus, teamId: prevTeamId },
    newValue: { status: updated.status, teamId: updated.teamId ?? null },
  });

  if (input.teamId && input.teamId !== prevTeamId) {
    const teamMembers = await store.teamMembers.findByTeam(input.teamId);
    await Promise.all(
      teamMembers.map((tm) =>
        createNotification({
          organizationId: orgId,
          recipientId: tm.userId,
          actorId,
          type: 'project_assigned_to_team',
          title: 'Project assigned to your team',
          description: `${actorName} assigned ${updated.name} (${updated.key}) to your team.`,
          entityType: 'project',
          entityId: updated.id,
          actionUrl: `/projects/${updated.id}`,
        })
      )
    );
  }

  const [dto] = await hydrateProjects([updated]);
  emitToOrganization(orgId, 'project:updated', { project: dto! });
  emitToProject(projectId, 'project:updated', { project: dto! });
  return dto!;
}

export async function deleteProject(
  orgId: string,
  projectId: string,
  actorId: string,
  orgRole: OrgRole
) {
  const project = await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId: actorId,
    orgRole,
    mode: 'manage',
  });

  const store = getStore();
  const deletedAt = new Date();
  await store.projects.updateById(project.id, { deletedAt });
  await store.tasks.softDeleteByProject(project.id, deletedAt);
  await recordActivity({
    organizationId: orgId,
    projectId: project.id,
    actorId,
    actionType: 'project.deleted',
    entityType: 'project',
    entityId: project.id,
    previousValue: { name: project.name, key: project.key },
  });
}

export async function addProjectMember(
  orgId: string,
  projectId: string,
  actorId: string,
  orgRole: OrgRole,
  input: AddProjectMemberInput
) {
  const project = await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId: actorId,
    orgRole,
    mode: 'manage',
  });

  const store = getStore();
  const [orgMember, user] = await Promise.all([
    store.organizationMembers.findByOrgAndUser(orgId, input.userId),
    store.users.findById(input.userId),
  ]);
  if (!orgMember || orgMember.status !== 'active' || !user) {
    throw new NotFoundError('User is not an active member of this organization');
  }

  const effectiveRole = orgMember.role === 'guest' ? 'guest' : input.role;
  const member = await store.projectMembers.upsert({
    organizationId: orgId,
    projectId: project.id,
    userId: input.userId,
    role: effectiveRole,
    addedBy: actorId,
  });

  return toProjectMemberDto(member, user);
}

export async function removeProjectMember(
  orgId: string,
  projectId: string,
  actorId: string,
  orgRole: OrgRole,
  targetUserId: string
) {
  const project = await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId: actorId,
    orgRole,
    mode: 'manage',
  });

  const deleted = await getStore().projectMembers.deleteByProjectAndUser(project.id, targetUserId);
  if (!deleted) throw new NotFoundError('Project member not found');
}

export async function getProjectActivity(
  orgId: string,
  projectId: string,
  userId: string,
  orgRole: OrgRole,
  limit = 50
) {
  await assertProjectAccess({
    organizationId: orgId,
    projectId,
    userId,
    orgRole,
    mode: 'read',
  });

  const logs = await getStore().activityLogs.findByOrg(orgId, 200);
  const filtered = logs
    .filter((l) => l.projectId === projectId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, Math.min(limit, 100));

  return hydrateActivityLogs(filtered);
}

export async function listLabels(orgId: string, projectId?: string) {
  const validProjectId = projectId && isValidEntityId(projectId) ? projectId : undefined;
  const labels = await getStore().labels.findByOrg(orgId, validProjectId);
  labels.sort((a, b) => a.name.localeCompare(b.name));
  return labels.map(toLabelDto);
}

export async function createLabel(orgId: string, input: CreateLabelInput) {
  const label = await getStore().labels.create({
    organizationId: orgId,
    projectId: input.projectId ?? null,
    name: input.name,
    color: input.color,
  });
  return toLabelDto(label);
}

export async function updateLabel(orgId: string, labelId: string, input: UpdateLabelInput) {
  if (!isValidEntityId(labelId)) throw new NotFoundError('Label not found');
  const label = await getStore().labels.updateByIdAndOrg(labelId, orgId, input);
  if (!label) throw new NotFoundError('Label not found');
  return toLabelDto(label);
}

export async function deleteLabel(orgId: string, labelId: string) {
  if (!isValidEntityId(labelId)) throw new NotFoundError('Label not found');
  const store = getStore();
  const deleted = await store.labels.deleteByIdAndOrg(labelId, orgId);
  if (!deleted) throw new NotFoundError('Label not found');

  const orgTasks = await store.tasks.findByOrg(orgId);
  const affected = orgTasks.filter((t) => t.labelIds.includes(labelId));
  await Promise.all(
    affected.map((t) =>
      store.tasks.updateById(t.id, {
        labelIds: t.labelIds.filter((id) => id !== labelId),
      })
    )
  );
}
