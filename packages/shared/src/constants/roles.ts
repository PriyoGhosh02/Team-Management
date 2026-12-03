export const PLATFORM_ROLES = ['platform_super_admin', 'user'] as const;
export type PlatformRole = (typeof PLATFORM_ROLES)[number];

export const ORG_ROLES = [
  'org_owner',
  'org_admin',
  'project_manager',
  'team_member',
  'guest',
] as const;
export type OrgRole = (typeof ORG_ROLES)[number];

export const PROJECT_MEMBER_ROLES = ['manager', 'member', 'guest'] as const;
export type ProjectMemberRole = (typeof PROJECT_MEMBER_ROLES)[number];

export const TEAM_MEMBER_ROLES = ['leader', 'member'] as const;
export type TeamMemberRole = (typeof TEAM_MEMBER_ROLES)[number];

export const ORG_ROLE_LABELS: Record<OrgRole, string> = {
  org_owner: 'Organization Owner',
  org_admin: 'Organization Admin',
  project_manager: 'Project Manager',
  team_member: 'Team Member',
  guest: 'Guest / Client',
};

export const ORG_ROLE_RANK: Record<OrgRole, number> = {
  org_owner: 5,
  org_admin: 4,
  project_manager: 3,
  team_member: 2,
  guest: 1,
};

export type OrgPermission =
  | 'org:update'
  | 'org:delete'
  | 'org:billing'
  | 'org:view_audit'
  | 'member:view'
  | 'member:invite'
  | 'member:invite_admin'
  | 'member:update_role'
  | 'member:remove'
  | 'team:view'
  | 'team:create'
  | 'team:update'
  | 'team:delete'
  | 'team:manage_members'
  | 'project:create'
  | 'project:view_all'
  | 'project:update'
  | 'project:archive'
  | 'project:delete'
  | 'project:manage_members'
  | 'task:create'
  | 'task:update'
  | 'task:delete'
  | 'task:assign'
  | 'task:move'
  | 'comment:create'
  | 'comment:edit_own'
  | 'comment:delete_own'
  | 'comment:moderate'
  | 'file:upload'
  | 'file:download'
  | 'file:delete_own'
  | 'file:delete_any'
  | 'report:view'
  | 'workflow:manage';

const ROLE_PERMISSIONS: Record<OrgRole, ReadonlySet<OrgPermission>> = {
  org_owner: new Set<OrgPermission>([
    'org:update',
    'org:delete',
    'org:billing',
    'org:view_audit',
    'member:view',
    'member:invite',
    'member:invite_admin',
    'member:update_role',
    'member:remove',
    'team:view',
    'team:create',
    'team:update',
    'team:delete',
    'team:manage_members',
    'project:create',
    'project:view_all',
    'project:update',
    'project:archive',
    'project:delete',
    'project:manage_members',
    'task:create',
    'task:update',
    'task:delete',
    'task:assign',
    'task:move',
    'comment:create',
    'comment:edit_own',
    'comment:delete_own',
    'comment:moderate',
    'file:upload',
    'file:download',
    'file:delete_own',
    'file:delete_any',
    'report:view',
    'workflow:manage',
  ]),
  org_admin: new Set<OrgPermission>([
    'org:update',
    'org:view_audit',
    'member:view',
    'member:invite',
    'member:invite_admin',
    'member:update_role',
    'member:remove',
    'team:view',
    'team:create',
    'team:update',
    'team:delete',
    'team:manage_members',
    'project:create',
    'project:view_all',
    'project:update',
    'project:archive',
    'project:delete',
    'project:manage_members',
    'task:create',
    'task:update',
    'task:delete',
    'task:assign',
    'task:move',
    'comment:create',
    'comment:edit_own',
    'comment:delete_own',
    'comment:moderate',
    'file:upload',
    'file:download',
    'file:delete_own',
    'file:delete_any',
    'report:view',
    'workflow:manage',
  ]),
  project_manager: new Set<OrgPermission>([
    'member:view',
    'member:invite',
    'team:view',
    'project:create',
    'project:update',
    'project:archive',
    'project:manage_members',
    'task:create',
    'task:update',
    'task:delete',
    'task:assign',
    'task:move',
    'comment:create',
    'comment:edit_own',
    'comment:delete_own',
    'file:upload',
    'file:download',
    'file:delete_own',
    'report:view',
  ]),
  team_member: new Set<OrgPermission>([
    'member:view',
    'team:view',
    'task:create',
    'task:update',
    'task:assign',
    'task:move',
    'comment:create',
    'comment:edit_own',
    'comment:delete_own',
    'file:upload',
    'file:download',
    'file:delete_own',
    'report:view',
  ]),
  guest: new Set<OrgPermission>([
    'comment:create',
    'comment:edit_own',
    'comment:delete_own',
    'file:download',
  ]),
};

export function hasOrgPermission(role: OrgRole | undefined | null, permission: OrgPermission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.has(permission) ?? false;
}

export function canManageTargetRole(actorRole: OrgRole, targetRole: OrgRole): boolean {
  if (actorRole === 'org_owner') {
    return targetRole !== 'org_owner';
  }
  if (actorRole === 'org_admin') {
    return targetRole !== 'org_owner' && targetRole !== 'org_admin';
  }
  if (actorRole === 'project_manager') {
    return targetRole === 'team_member' || targetRole === 'guest';
  }
  return false;
}
