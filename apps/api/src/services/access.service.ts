import { OrgRole } from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { ProjectRecord } from '../repositories/types';
import { ForbiddenError, NotFoundError } from '../utils/errors';

export type ProjectAccessMode = 'read' | 'contribute' | 'manage';

/**
 * Returns the list of Project IDs accessible to a user within an organization.
 * Strictly enforces Guest/Client isolation (explicit ProjectMember only) and private project visibility.
 */
export async function getAccessibleProjectIds(
  organizationId: string,
  userId: string,
  orgRole: OrgRole
): Promise<string[]> {
  const store = getStore();

  if (orgRole === 'org_owner' || orgRole === 'org_admin') {
    const allProjects = await store.projects.findByOrg(organizationId);
    return allProjects.map((p) => p.id);
  }

  if (orgRole === 'guest') {
    const memberships = await store.projectMembers.findByUserInOrg(organizationId, userId);
    if (memberships.length === 0) return [];
    const activeProjects = await store.projects.findByIds(memberships.map((m) => m.projectId));
    return activeProjects.filter((p) => p.organizationId === organizationId).map((p) => p.id);
  }

  const [allProjects, explicitMemberships, teamMemberships] = await Promise.all([
    store.projects.findByOrg(organizationId),
    store.projectMembers.findByUserInOrg(organizationId, userId),
    store.teamMembers.findByUserInOrg(organizationId, userId),
  ]);

  const explicitProjectIds = new Set(explicitMemberships.map((m) => m.projectId));
  const userTeamIds = new Set(teamMemberships.map((t) => t.teamId));

  return allProjects
    .filter(
      (project) =>
        !project.isPrivate ||
        project.managerId === userId ||
        explicitProjectIds.has(project.id) ||
        (project.teamId ? userTeamIds.has(project.teamId) : false)
    )
    .map((project) => project.id);
}

/**
 * Verifies a user can access and perform `mode` operations on a single project within an organization.
 */
export async function assertProjectAccess(params: {
  organizationId: string;
  projectId: string;
  userId: string;
  orgRole: OrgRole;
  mode: ProjectAccessMode;
}): Promise<ProjectRecord> {
  const { organizationId, projectId, userId, orgRole, mode } = params;

  if (!isValidEntityId(projectId)) {
    throw new NotFoundError('Project not found');
  }

  const store = getStore();
  const project = await store.projects.findByIdAndOrg(projectId, organizationId);

  if (!project) {
    throw new NotFoundError('Project not found');
  }

  if (orgRole === 'org_owner' || orgRole === 'org_admin') {
    return project;
  }

  const explicitMember = await store.projectMembers.findByProjectAndUser(project.id, userId);

  if (orgRole === 'guest') {
    if (!explicitMember) {
      throw new ForbiddenError('Guest access is limited to explicitly shared projects');
    }
    if (mode !== 'read') {
      throw new ForbiddenError('Guests have read-and-comment access only');
    }
    return project;
  }

  const isManager =
    project.managerId === userId || explicitMember?.role === 'manager';

  let isTeamMember = false;
  if (project.teamId) {
    const tm = await store.teamMembers.findByTeamAndUser(project.teamId, userId);
    isTeamMember = Boolean(tm);
  }

  const canRead =
    !project.isPrivate || Boolean(explicitMember) || isManager || isTeamMember;

  if (!canRead) {
    throw new ForbiddenError('You do not have access to this private project');
  }

  if (mode === 'manage') {
    if (orgRole === 'project_manager' && (isManager || !project.isPrivate)) {
      return project;
    }
    if (isManager) {
      return project;
    }
    throw new ForbiddenError('Only organization admins or project managers can manage this project');
  }

  return project;
}
