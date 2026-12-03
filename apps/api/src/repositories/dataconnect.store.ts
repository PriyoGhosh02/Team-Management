import crypto from 'node:crypto';
import {
  ActivityActionType,
  DEFAULT_TASK_STATUSES,
  InvitationStatus,
  NotificationPreferencesDto,
  NotificationType,
  OrgPlanTier,
  OrgRole,
  OrganizationSettingsDto,
  PlatformRole,
  Priority,
  ProjectMemberRole,
  ProjectStatus,
  TeamMemberRole,
} from '@strata/shared';
import * as dcSdk from '../dataconnect-generated';
import { getFirebaseDataConnect } from '../config/firebase';
import {
  ActivityLogRecord,
  AttachmentRecord,
  DatabaseStore,
  InvitationRecord,
  LabelRecord,
  NotificationRecord,
  OrganizationMemberRecord,
  OrganizationRecord,
  ProjectMemberRecord,
  ProjectRecord,
  RefreshTokenRecord,
  TaskChecklistRecord,
  TaskCommentRecord,
  TaskRecord,
  TeamMemberRecord,
  TeamRecord,
  UserRecord,
} from './types';

const UUID_REGEX = /^(?:[0-9a-f]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

function isUuid(id: string): boolean {
  return UUID_REGEX.test(id);
}

function parseDate(val: string | null | undefined): Date | null {
  return val ? new Date(val) : null;
}

function defaultNotificationPrefs(raw?: unknown): NotificationPreferencesDto {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Partial<NotificationPreferencesDto>;
  return {
    taskAssigned: obj.taskAssigned ?? true,
    deadlineChanged: obj.deadlineChanged ?? true,
    mentioned: obj.mentioned ?? true,
    invitation: obj.invitation ?? true,
    statusChanged: obj.statusChanged ?? true,
    projectAssigned: obj.projectAssigned ?? true,
    deadlineApproaching: obj.deadlineApproaching ?? true,
    emailDigest: obj.emailDigest ?? false,
  };
}

function defaultOrgSettings(raw?: unknown): OrganizationSettingsDto {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Partial<OrganizationSettingsDto>;
  return {
    customTaskStatuses:
      Array.isArray(obj.customTaskStatuses) && obj.customTaskStatuses.length >= 2
        ? obj.customTaskStatuses
        : DEFAULT_TASK_STATUSES,
    allowProjectManagerInvites: obj.allowProjectManagerInvites ?? true,
    timezone: obj.timezone ?? 'UTC',
    billingEmail: obj.billingEmail ?? null,
    planTier: (obj.planTier as OrgPlanTier) ?? 'pro',
  };
}

function toPlatformRoleEnum(role?: PlatformRole): dcSdk.PlatformRole {
  return role === 'platform_super_admin'
    ? dcSdk.PlatformRole.PLATFORM_SUPER_ADMIN
    : dcSdk.PlatformRole.USER;
}

function fromPlatformRoleEnum(role: dcSdk.PlatformRole | string): PlatformRole {
  return role === 'PLATFORM_SUPER_ADMIN' ? 'platform_super_admin' : 'user';
}

function toOrgRoleEnum(role: OrgRole): dcSdk.OrgRole {
  switch (role) {
    case 'org_owner':
      return dcSdk.OrgRole.ORG_OWNER;
    case 'org_admin':
      return dcSdk.OrgRole.ORG_ADMIN;
    case 'project_manager':
      return dcSdk.OrgRole.PROJECT_MANAGER;
    case 'guest':
      return dcSdk.OrgRole.GUEST;
    case 'team_member':
    default:
      return dcSdk.OrgRole.TEAM_MEMBER;
  }
}

function fromOrgRoleEnum(role: dcSdk.OrgRole | string): OrgRole {
  switch (role) {
    case 'ORG_OWNER':
      return 'org_owner';
    case 'ORG_ADMIN':
      return 'org_admin';
    case 'PROJECT_MANAGER':
      return 'project_manager';
    case 'GUEST':
      return 'guest';
    case 'TEAM_MEMBER':
    default:
      return 'team_member';
  }
}

function toMemberStatusEnum(status: 'active' | 'suspended'): dcSdk.MemberStatus {
  return status === 'suspended' ? dcSdk.MemberStatus.SUSPENDED : dcSdk.MemberStatus.ACTIVE;
}

function fromMemberStatusEnum(status: dcSdk.MemberStatus | string): 'active' | 'suspended' {
  return status === 'SUSPENDED' ? 'suspended' : 'active';
}

function toTeamMemberRoleEnum(role: TeamMemberRole): dcSdk.TeamMemberRole {
  return role === 'leader' ? dcSdk.TeamMemberRole.LEADER : dcSdk.TeamMemberRole.MEMBER;
}

function fromTeamMemberRoleEnum(role: dcSdk.TeamMemberRole | string): TeamMemberRole {
  return role === 'LEADER' ? 'leader' : 'member';
}

function toProjectStatusEnum(status: ProjectStatus): dcSdk.ProjectStatus {
  switch (status) {
    case 'planning':
      return dcSdk.ProjectStatus.PLANNING;
    case 'on_hold':
      return dcSdk.ProjectStatus.ON_HOLD;
    case 'completed':
      return dcSdk.ProjectStatus.COMPLETED;
    case 'archived':
      return dcSdk.ProjectStatus.ARCHIVED;
    case 'in_progress':
    default:
      return dcSdk.ProjectStatus.IN_PROGRESS;
  }
}

function fromProjectStatusEnum(status: dcSdk.ProjectStatus | string): ProjectStatus {
  switch (status) {
    case 'PLANNING':
      return 'planning';
    case 'ON_HOLD':
      return 'on_hold';
    case 'COMPLETED':
      return 'completed';
    case 'ARCHIVED':
      return 'archived';
    case 'IN_PROGRESS':
    default:
      return 'in_progress';
  }
}

function toPriorityEnum(priority: Priority): dcSdk.Priority {
  switch (priority) {
    case 'low':
      return dcSdk.Priority.LOW;
    case 'high':
      return dcSdk.Priority.HIGH;
    case 'urgent':
      return dcSdk.Priority.URGENT;
    case 'medium':
    default:
      return dcSdk.Priority.MEDIUM;
  }
}

function fromPriorityEnum(priority: dcSdk.Priority | string): Priority {
  switch (priority) {
    case 'LOW':
      return 'low';
    case 'HIGH':
      return 'high';
    case 'URGENT':
      return 'urgent';
    case 'MEDIUM':
    default:
      return 'medium';
  }
}

function toProjectMemberRoleEnum(role: ProjectMemberRole): dcSdk.ProjectMemberRole {
  switch (role) {
    case 'manager':
      return dcSdk.ProjectMemberRole.MANAGER;
    case 'guest':
      return dcSdk.ProjectMemberRole.GUEST;
    case 'member':
    default:
      return dcSdk.ProjectMemberRole.MEMBER;
  }
}

function fromProjectMemberRoleEnum(role: dcSdk.ProjectMemberRole | string): ProjectMemberRole {
  switch (role) {
    case 'MANAGER':
      return 'manager';
    case 'GUEST':
      return 'guest';
    case 'MEMBER':
    default:
      return 'member';
  }
}

function toInvitationStatusEnum(status: InvitationStatus): dcSdk.InvitationStatus {
  switch (status) {
    case 'accepted':
      return dcSdk.InvitationStatus.ACCEPTED;
    case 'revoked':
      return dcSdk.InvitationStatus.REVOKED;
    case 'expired':
      return dcSdk.InvitationStatus.EXPIRED;
    case 'pending':
    default:
      return dcSdk.InvitationStatus.PENDING;
  }
}

function fromInvitationStatusEnum(status: dcSdk.InvitationStatus | string): InvitationStatus {
  switch (status) {
    case 'ACCEPTED':
      return 'accepted';
    case 'REVOKED':
      return 'revoked';
    case 'EXPIRED':
      return 'expired';
    case 'PENDING':
    default:
      return 'pending';
  }
}

function toStorageProviderEnum(
  p: 'local' | 's3' | 'cloudinary' | 'firebase'
): dcSdk.AttachmentStorageProvider {
  switch (p) {
    case 's3':
      return dcSdk.AttachmentStorageProvider.S3;
    case 'cloudinary':
      return dcSdk.AttachmentStorageProvider.CLOUDINARY;
    case 'firebase':
      return dcSdk.AttachmentStorageProvider.FIREBASE;
    case 'local':
    default:
      return dcSdk.AttachmentStorageProvider.LOCAL;
  }
}

function fromStorageProviderEnum(
  p: dcSdk.AttachmentStorageProvider | string
): 'local' | 's3' | 'cloudinary' | 'firebase' {
  switch (p) {
    case 'S3':
      return 's3';
    case 'CLOUDINARY':
      return 'cloudinary';
    case 'FIREBASE':
      return 'firebase';
    case 'LOCAL':
    default:
      return 'local';
  }
}

function toNotificationTypeEnum(t: NotificationType): dcSdk.NotificationType {
  switch (t) {
    case 'task_assigned':
      return dcSdk.NotificationType.TASK_ASSIGNED;
    case 'deadline_changed':
      return dcSdk.NotificationType.DEADLINE_CHANGED;
    case 'comment_mentioned':
      return dcSdk.NotificationType.COMMENT_MENTIONED;
    case 'project_invitation':
      return dcSdk.NotificationType.PROJECT_INVITATION;
    case 'task_status_changed':
      return dcSdk.NotificationType.TASK_STATUS_CHANGED;
    case 'project_assigned_to_team':
      return dcSdk.NotificationType.PROJECT_ASSIGNED_TO_TEAM;
    case 'deadline_approaching':
    default:
      return dcSdk.NotificationType.DEADLINE_APPROACHING;
  }
}

function fromNotificationTypeEnum(t: dcSdk.NotificationType | string): NotificationType {
  switch (t) {
    case 'TASK_ASSIGNED':
      return 'task_assigned';
    case 'DEADLINE_CHANGED':
      return 'deadline_changed';
    case 'COMMENT_MENTIONED':
      return 'comment_mentioned';
    case 'PROJECT_INVITATION':
      return 'project_invitation';
    case 'TASK_STATUS_CHANGED':
      return 'task_status_changed';
    case 'PROJECT_ASSIGNED_TO_TEAM':
      return 'project_assigned_to_team';
    case 'DEADLINE_APPROACHING':
    default:
      return 'deadline_approaching';
  }
}

function toEntityTypeEnum(
  t: 'project' | 'task' | 'comment' | 'invitation' | 'team'
): dcSdk.NotificationEntityType {
  switch (t) {
    case 'project':
      return dcSdk.NotificationEntityType.PROJECT;
    case 'task':
      return dcSdk.NotificationEntityType.TASK;
    case 'comment':
      return dcSdk.NotificationEntityType.COMMENT;
    case 'invitation':
      return dcSdk.NotificationEntityType.INVITATION;
    case 'team':
    default:
      return dcSdk.NotificationEntityType.TEAM;
  }
}

function fromEntityTypeEnum(
  t: dcSdk.NotificationEntityType | string
): 'project' | 'task' | 'comment' | 'invitation' | 'team' {
  switch (t) {
    case 'PROJECT':
      return 'project';
    case 'COMMENT':
      return 'comment';
    case 'INVITATION':
      return 'invitation';
    case 'TEAM':
      return 'team';
    case 'TASK':
    default:
      return 'task';
  }
}

function mapUser(u: NonNullable<dcSdk.GetUserByIdData['user']>): UserRecord {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: u.passwordHash,
    avatarUrl: u.avatarUrl ?? null,
    avatarStorageKey: u.avatarStorageKey ?? null,
    jobTitle: u.jobTitle ?? null,
    bio: u.bio ?? null,
    platformRole: fromPlatformRoleEnum(u.platformRole),
    isEmailVerified: u.isEmailVerified,
    emailVerificationTokenHash: u.emailVerificationTokenHash ?? null,
    emailVerificationExpiresAt: parseDate(u.emailVerificationExpiresAt),
    passwordResetTokenHash: u.passwordResetTokenHash ?? null,
    passwordResetExpiresAt: parseDate(u.passwordResetExpiresAt),
    notificationPreferences: defaultNotificationPrefs(u.notificationPreferences),
    lastLoginAt: parseDate(u.lastLoginAt),
    deletedAt: parseDate(u.deletedAt),
    createdAt: new Date(u.createdAt),
    updatedAt: new Date(u.updatedAt),
  };
}

function mapOrganization(
  o: NonNullable<dcSdk.GetOrganizationByIdData['organization']>
): OrganizationRecord {
  return {
    id: o.id,
    name: o.name,
    slug: o.slug,
    description: o.description ?? null,
    logoUrl: o.logoUrl ?? null,
    logoStorageKey: o.logoStorageKey ?? null,
    ownerId: o.ownerId,
    settings: defaultOrgSettings(o.settings),
    deletedAt: parseDate(o.deletedAt),
    createdAt: new Date(o.createdAt),
    updatedAt: new Date(o.updatedAt),
  };
}

function mapOrgMember(
  m: dcSdk.ListOrganizationMembersByOrgData['organizationMembers'][number]
): OrganizationMemberRecord {
  return {
    id: m.id,
    organizationId: m.organizationId,
    userId: m.userId,
    role: fromOrgRoleEnum(m.role),
    status: fromMemberStatusEnum(m.status),
    invitedBy: m.invitedById ?? null,
    joinedAt: new Date(m.joinedAt),
    createdAt: new Date(m.createdAt),
    updatedAt: new Date(m.updatedAt),
  };
}

function mapProject(
  p: NonNullable<dcSdk.GetProjectByIdData['project']>
): ProjectRecord {
  return {
    id: p.id,
    organizationId: p.organizationId,
    name: p.name,
    key: p.key,
    description: p.description ?? null,
    status: fromProjectStatusEnum(p.status),
    priority: fromPriorityEnum(p.priority),
    startDate: parseDate(p.startDate),
    deadline: parseDate(p.deadline),
    managerId: p.managerId ?? null,
    teamId: p.teamId ?? null,
    color: p.color,
    isPrivate: p.isPrivate,
    taskCounter: p.taskCounter,
    deletedAt: parseDate(p.deletedAt),
    createdAt: new Date(p.createdAt),
    updatedAt: new Date(p.updatedAt),
  };
}

function mapTask(t: dcSdk.ListTasksByOrgData['tasks'][number]): TaskRecord {
  return {
    id: t.id,
    organizationId: t.organizationId,
    projectId: t.projectId,
    identifier: t.identifier,
    title: t.title,
    description: t.description ?? null,
    status: t.status,
    priority: fromPriorityEnum(t.priority),
    order: t.order,
    assigneeId: t.assigneeId ?? null,
    reporterId: t.reporterId,
    startDate: parseDate(t.startDate),
    dueDate: parseDate(t.dueDate),
    estimatedHours: t.estimatedHours ?? null,
    labelIds: (t.labels_via_TaskLabel ?? []).map((l) => l.id),
    completedAt: parseDate(t.completedAt),
    deadlineReminderSentAt: parseDate(t.deadlineReminderSentAt),
    deletedAt: parseDate(t.deletedAt),
    createdAt: new Date(t.createdAt),
    updatedAt: new Date(t.updatedAt),
  };
}

export class DataConnectDatabaseStore implements DatabaseStore {
  private get dc() {
    return getFirebaseDataConnect();
  }

  users: DatabaseStore['users'] = {
    findById: async (id) => {
      if (!isUuid(id)) return null;
      const res = await dcSdk.getUserById(this.dc, { id });
      const u = res.data.user;
      if (!u || u.deletedAt) return null;
      return mapUser(u);
    },
    findByEmail: async (email) => {
      const res = await dcSdk.getUserByEmail(this.dc, { email: email.toLowerCase() });
      const u = res.data.users[0];
      return u ? mapUser(u) : null;
    },
    findByIds: async (ids) => {
      const valid = ids.filter(isUuid);
      if (valid.length === 0) return [];
      const res = await dcSdk.listUsersByIds(this.dc, { ids: valid });
      return res.data.users
        .filter((u) => !u.deletedAt)
        .map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          avatarUrl: u.avatarUrl ?? null,
          avatarStorageKey: u.avatarStorageKey ?? null,
          jobTitle: u.jobTitle ?? null,
          bio: u.bio ?? null,
          platformRole: fromPlatformRoleEnum(u.platformRole),
          isEmailVerified: u.isEmailVerified,
          notificationPreferences: defaultNotificationPrefs(u.notificationPreferences),
          lastLoginAt: parseDate(u.lastLoginAt),
          deletedAt: parseDate(u.deletedAt),
          createdAt: new Date(u.createdAt),
          updatedAt: new Date(u.updatedAt),
        }));
    },
    findByVerificationToken: async (tokenHash) => {
      const res = await dcSdk.getUserByVerificationToken(this.dc, { tokenHash });
      const u = res.data.users[0];
      if (!u) return null;
      if (u.emailVerificationExpiresAt && new Date(u.emailVerificationExpiresAt) <= new Date()) {
        return null;
      }
      return this.users.findById(u.id);
    },
    findByResetToken: async (tokenHash) => {
      const res = await dcSdk.getUserByResetToken(this.dc, { tokenHash });
      const u = res.data.users[0];
      if (!u) return null;
      if (u.passwordResetExpiresAt && new Date(u.passwordResetExpiresAt) <= new Date()) {
        return null;
      }
      return this.users.findById(u.id);
    },
    create: async (data) => {
      const res = await dcSdk.createUser(this.dc, {
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        platformRole: toPlatformRoleEnum(data.platformRole),
        isEmailVerified: data.isEmailVerified ?? false,
        emailVerificationTokenHash: data.emailVerificationTokenHash ?? null,
        emailVerificationExpiresAt: data.emailVerificationExpiresAt
          ? data.emailVerificationExpiresAt.toISOString()
          : null,
        notificationPreferences: defaultNotificationPrefs(),
        lastLoginAt: data.lastLoginAt ? data.lastLoginAt.toISOString() : null,
      });
      const created = await this.users.findById(res.data.user_insert.id, true);
      if (!created) throw new Error('Failed to load newly created user from SQL Connect');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateUserVariables = { id };
      if ('name' in patch && patch.name !== undefined) vars.name = patch.name;
      if ('passwordHash' in patch && patch.passwordHash !== undefined)
        vars.passwordHash = patch.passwordHash;
      if ('avatarUrl' in patch) vars.avatarUrl = patch.avatarUrl;
      if ('avatarStorageKey' in patch) vars.avatarStorageKey = patch.avatarStorageKey;
      if ('jobTitle' in patch) vars.jobTitle = patch.jobTitle;
      if ('bio' in patch) vars.bio = patch.bio;
      if ('isEmailVerified' in patch && patch.isEmailVerified !== undefined)
        vars.isEmailVerified = patch.isEmailVerified;
      if ('emailVerificationTokenHash' in patch)
        vars.emailVerificationTokenHash = patch.emailVerificationTokenHash;
      if ('emailVerificationExpiresAt' in patch)
        vars.emailVerificationExpiresAt = patch.emailVerificationExpiresAt
          ? patch.emailVerificationExpiresAt.toISOString()
          : null;
      if ('passwordResetTokenHash' in patch)
        vars.passwordResetTokenHash = patch.passwordResetTokenHash;
      if ('passwordResetExpiresAt' in patch)
        vars.passwordResetExpiresAt = patch.passwordResetExpiresAt
          ? patch.passwordResetExpiresAt.toISOString()
          : null;
      if ('notificationPreferences' in patch && patch.notificationPreferences !== undefined)
        vars.notificationPreferences = patch.notificationPreferences;
      if ('lastLoginAt' in patch)
        vars.lastLoginAt = patch.lastLoginAt ? patch.lastLoginAt.toISOString() : null;

      await dcSdk.updateUser(this.dc, vars);
      return this.users.findById(id, true);
    },
    countActive: async () => {
      const res = await dcSdk.countActiveUsers(this.dc);
      return res.data.users.length;
    },
  };

  refreshTokens: DatabaseStore['refreshTokens'] = {
    findByHash: async (tokenHash) => {
      const res = await dcSdk.getRefreshTokenByHash(this.dc, { tokenHash });
      const r = res.data.refreshTokens[0];
      if (!r) return null;
      return {
        id: r.id,
        userId: r.userId,
        familyId: r.familyId,
        tokenHash: r.tokenHash,
        expiresAt: new Date(r.expiresAt),
        revokedAt: parseDate(r.revokedAt),
        replacedByHash: r.replacedByHash ?? null,
        userAgent: r.userAgent ?? null,
        ipAddress: r.ipAddress ?? null,
        createdAt: new Date(r.createdAt),
      };
    },
    create: async (data) => {
      const res = await dcSdk.createRefreshToken(this.dc, {
        userId: data.userId,
        familyId: data.familyId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt.toISOString(),
        userAgent: data.userAgent,
        ipAddress: data.ipAddress,
      });
      return {
        id: res.data.refreshToken_insert.id,
        userId: data.userId,
        familyId: data.familyId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt,
        revokedAt: null,
        replacedByHash: null,
        userAgent: data.userAgent,
        ipAddress: data.ipAddress,
        createdAt: new Date(),
      };
    },
    revokeAndReplace: async (id, replacedByHash) => {
      if (!isUuid(id)) return false;
      const res = await dcSdk.revokeRefreshTokenIfActive(this.dc, {
        id,
        revokedAt: new Date().toISOString(),
        replacedByHash,
      });
      return res.data.refreshToken_updateMany > 0;
    },
    revokeFamily: async (familyId) => {
      await dcSdk.revokeRefreshTokenFamily(this.dc, {
        familyId,
        revokedAt: new Date().toISOString(),
      });
    },
    revokeByHash: async (tokenHash) => {
      await dcSdk.revokeRefreshTokenByHash(this.dc, {
        tokenHash,
        revokedAt: new Date().toISOString(),
      });
    },
    revokeAllForUser: async (userId) => {
      if (!isUuid(userId)) return;
      await dcSdk.revokeAllUserRefreshTokens(this.dc, {
        userId,
        revokedAt: new Date().toISOString(),
      });
    },
    revokeOthersForUser: async (userId, keepId) => {
      if (!isUuid(userId) || !isUuid(keepId)) return;
      await dcSdk.revokeOtherUserRefreshTokens(this.dc, {
        userId,
        keepId,
        revokedAt: new Date().toISOString(),
      });
    },
    listActiveForUser: async (userId) => {
      if (!isUuid(userId)) return [];
      const res = await dcSdk.listActiveRefreshTokensByUser(this.dc, { userId });
      const nowMs = Date.now();
      return res.data.refreshTokens
        .filter((r) => new Date(r.expiresAt).getTime() > nowMs)
        .map((r) => ({
          id: r.id,
          userId: r.userId,
          familyId: r.familyId,
          tokenHash: '',
          expiresAt: new Date(r.expiresAt),
          revokedAt: null,
          replacedByHash: null,
          userAgent: r.userAgent ?? null,
          ipAddress: r.ipAddress ?? null,
          createdAt: new Date(r.createdAt),
        }));
    },
    revokeSpecificForUser: async (userId, sessionId) => {
      if (!isUuid(userId) || !isUuid(sessionId)) return false;
      const list = await this.refreshTokens.listActiveForUser(userId);
      const match = list.find((s) => s.id === sessionId);
      if (!match) return false;
      await dcSdk.revokeRefreshToken(this.dc, {
        id: sessionId,
        revokedAt: new Date().toISOString(),
        replacedByHash: null,
      });
      return true;
    },
  };

  organizations: DatabaseStore['organizations'] = {
    findById: async (id) => {
      if (!isUuid(id)) return null;
      const res = await dcSdk.getOrganizationById(this.dc, { id });
      const o = res.data.organization;
      if (!o || o.deletedAt) return null;
      return mapOrganization(o);
    },
    existsBySlug: async (slug) => {
      const res = await dcSdk.getOrganizationBySlug(this.dc, { slug });
      return res.data.organizations.length > 0;
    },
    listByIds: async (ids) => {
      const valid = new Set(ids.filter(isUuid));
      if (valid.size === 0) return [];
      const res = await dcSdk.listActiveOrganizations(this.dc);
      return res.data.organizations
        .filter((o) => valid.has(o.id))
        .map((o) => ({
          id: o.id,
          name: o.name,
          slug: o.slug,
          description: o.description ?? null,
          logoUrl: o.logoUrl ?? null,
          logoStorageKey: null,
          ownerId: o.ownerId,
          settings: defaultOrgSettings(o.settings),
          deletedAt: null,
          createdAt: new Date(o.createdAt),
          updatedAt: new Date(o.updatedAt),
        }));
    },
    listRecent: async (limit) => {
      const res = await dcSdk.listActiveOrganizations(this.dc);
      return res.data.organizations.slice(0, limit).map((o) => ({
        id: o.id,
        name: o.name,
        slug: o.slug,
        description: o.description ?? null,
        logoUrl: o.logoUrl ?? null,
        logoStorageKey: null,
        ownerId: o.ownerId,
        settings: defaultOrgSettings(o.settings),
        deletedAt: null,
        createdAt: new Date(o.createdAt),
        updatedAt: new Date(o.updatedAt),
      }));
    },
    countActive: async () => {
      const res = await dcSdk.listActiveOrganizations(this.dc);
      return res.data.organizations.length;
    },
    createWithOwner: async (data) => {
      const orgId = crypto.randomUUID();
      const settings = defaultOrgSettings();
      await dcSdk.createOrganizationWithOwner(this.dc, {
        orgId,
        name: data.name,
        slug: data.slug,
        description: data.description ?? null,
        ownerId: data.ownerId,
        settings,
      });
      const org = await this.organizations.findById(orgId);
      const membership = await this.organizationMembers.findByOrgAndUser(orgId, data.ownerId);
      if (!org || !membership) {
        throw new Error('Failed to create organization in SQL Connect');
      }
      return { organization: org, membership };
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateOrganizationVariables = { id };
      if ('name' in patch && patch.name !== undefined) vars.name = patch.name;
      if ('description' in patch) vars.description = patch.description;
      if ('logoUrl' in patch) vars.logoUrl = patch.logoUrl;
      if ('logoStorageKey' in patch) vars.logoStorageKey = patch.logoStorageKey;
      if ('settings' in patch && patch.settings !== undefined) vars.settings = patch.settings;
      if ('deletedAt' in patch)
        vars.deletedAt = patch.deletedAt ? patch.deletedAt.toISOString() : null;
      await dcSdk.updateOrganization(this.dc, vars);
      return this.organizations.findById(id, true);
    },
  };

  organizationMembers: DatabaseStore['organizationMembers'] = {
    findByOrgAndUser: async (orgId, userId) => {
      if (!isUuid(orgId) || !isUuid(userId)) return null;
      const res = await dcSdk.getOrganizationMemberByOrgAndUser(this.dc, {
        organizationId: orgId,
        userId,
      });
      const m = res.data.organizationMembers[0];
      return m ? mapOrgMember(m) : null;
    },
    findActiveByUser: async (userId) => {
      if (!isUuid(userId)) return [];
      const res = await dcSdk.listOrganizationMembersByUser(this.dc, { userId });
      return res.data.organizationMembers
        .filter((m) => !m.organization.deletedAt)
        .map(mapOrgMember);
    },
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listOrganizationMembersByOrg(this.dc, { organizationId: orgId });
      return res.data.organizationMembers.map(mapOrgMember);
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getOrganizationMemberById(this.dc, { id });
      const m = res.data.organizationMember;
      if (!m || m.organizationId !== orgId) return null;
      return mapOrgMember(m);
    },
    countActiveByOrgIds: async (orgIds) => {
      const map = new Map<string, number>();
      await Promise.all(
        orgIds.map(async (orgId) => {
          const members = await this.organizationMembers.findByOrg(orgId);
          map.set(orgId, members.filter((m) => m.status === 'active').length);
        })
      );
      return map;
    },
    create: async (data) => {
      const res = await dcSdk.createOrganizationMember(this.dc, {
        organizationId: data.organizationId,
        userId: data.userId,
        role: toOrgRoleEnum(data.role),
        status: toMemberStatusEnum(data.status ?? 'active'),
        invitedById: data.invitedBy ?? null,
      });
      const created = await this.organizationMembers.findByIdAndOrg(
        res.data.organizationMember_insert.id,
        data.organizationId
      );
      if (!created) throw new Error('Failed to create organization member');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateOrganizationMemberVariables = { id };
      if (patch.role) vars.role = toOrgRoleEnum(patch.role);
      if (patch.status) vars.status = toMemberStatusEnum(patch.status);
      await dcSdk.updateOrganizationMember(this.dc, vars);
      const res = await dcSdk.getOrganizationMemberById(this.dc, { id });
      return res.data.organizationMember ? mapOrgMember(res.data.organizationMember) : null;
    },
    deleteById: async (id) => {
      if (!isUuid(id)) return;
      await dcSdk.deleteOrganizationMember(this.dc, { id });
    },
  };

  invitations: DatabaseStore['invitations'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listInvitationsByOrg(this.dc, { organizationId: orgId });
      return res.data.invitations.map((i) => ({
        id: i.id,
        organizationId: i.organizationId,
        email: i.email,
        role: fromOrgRoleEnum(i.role),
        projectIds: i.projectIds ?? [],
        invitedBy: i.invitedById,
        status: fromInvitationStatusEnum(i.status),
        expiresAt: new Date(i.expiresAt),
        acceptedAt: parseDate(i.acceptedAt),
        createdAt: new Date(i.createdAt),
      }));
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getInvitationById(this.dc, { id });
      const i = res.data.invitation;
      if (!i || i.organizationId !== orgId) return null;
      return {
        id: i.id,
        organizationId: i.organizationId,
        email: i.email,
        role: fromOrgRoleEnum(i.role),
        projectIds: i.projectIds ?? [],
        invitedBy: i.invitedById,
        status: fromInvitationStatusEnum(i.status),
        expiresAt: new Date(i.expiresAt),
        acceptedAt: parseDate(i.acceptedAt),
        createdAt: new Date(i.createdAt),
      };
    },
    findByTokenHash: async (tokenHash) => {
      const res = await dcSdk.getInvitationByTokenHash(this.dc, { tokenHash });
      const i = res.data.invitations[0];
      if (!i) return null;
      return {
        id: i.id,
        organizationId: i.organizationId,
        email: i.email,
        role: fromOrgRoleEnum(i.role),
        projectIds: i.projectIds ?? [],
        invitedBy: i.invitedById,
        status: fromInvitationStatusEnum(i.status),
        expiresAt: new Date(i.expiresAt),
        acceptedAt: parseDate(i.acceptedAt),
        createdAt: new Date(i.createdAt),
      };
    },
    findPendingByOrgAndEmail: async (orgId, email) => {
      if (!isUuid(orgId)) return null;
      const res = await dcSdk.getPendingInvitation(this.dc, {
        organizationId: orgId,
        email: email.toLowerCase(),
      });
      const first = res.data.invitations[0];
      return first ? this.invitations.findByIdAndOrg(first.id, orgId) : null;
    },
    create: async (data) => {
      const res = await dcSdk.createInvitation(this.dc, {
        organizationId: data.organizationId,
        email: data.email.toLowerCase(),
        role: toOrgRoleEnum(data.role),
        projectIds: data.projectIds,
        tokenHash: data.tokenHash,
        invitedById: data.invitedBy,
        expiresAt: data.expiresAt.toISOString(),
      });
      const created = await this.invitations.findByIdAndOrg(
        res.data.invitation_insert.id,
        data.organizationId
      );
      if (!created) throw new Error('Failed to create invitation');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateInvitationVariables = { id };
      if (patch.tokenHash !== undefined) vars.tokenHash = patch.tokenHash;
      if (patch.expiresAt !== undefined) vars.expiresAt = patch.expiresAt.toISOString();
      if (patch.status !== undefined) vars.status = toInvitationStatusEnum(patch.status);
      if ('acceptedAt' in patch)
        vars.acceptedAt = patch.acceptedAt ? patch.acceptedAt.toISOString() : null;
      await dcSdk.updateInvitation(this.dc, vars);
      const res = await dcSdk.getInvitationById(this.dc, { id });
      const i = res.data.invitation;
      if (!i) return null;
      return {
        id: i.id,
        organizationId: i.organizationId,
        email: i.email,
        role: fromOrgRoleEnum(i.role),
        projectIds: i.projectIds ?? [],
        invitedBy: i.invitedById,
        status: fromInvitationStatusEnum(i.status),
        expiresAt: new Date(i.expiresAt),
        acceptedAt: parseDate(i.acceptedAt),
        createdAt: new Date(i.createdAt),
      };
    },
  };

  teams: DatabaseStore['teams'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listTeamsByOrg(this.dc, { organizationId: orgId });
      return res.data.teams.map((t) => ({
        id: t.id,
        organizationId: t.organizationId,
        name: t.name,
        description: t.description ?? null,
        color: t.color,
        leaderId: t.leaderId ?? null,
        deletedAt: parseDate(t.deletedAt),
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      }));
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getTeamById(this.dc, { id });
      const t = res.data.team;
      if (!t || t.deletedAt || t.organizationId !== orgId) return null;
      return {
        id: t.id,
        organizationId: t.organizationId,
        name: t.name,
        description: t.description ?? null,
        color: t.color,
        leaderId: t.leaderId ?? null,
        deletedAt: null,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      };
    },
    findByOrgAndName: async (orgId, name) => {
      if (!isUuid(orgId)) return null;
      const res = await dcSdk.getTeamByOrgAndName(this.dc, { organizationId: orgId, name });
      const t = res.data.teams[0];
      if (!t) return null;
      return {
        id: t.id,
        organizationId: t.organizationId,
        name: t.name,
        description: t.description ?? null,
        color: t.color,
        leaderId: t.leaderId ?? null,
        deletedAt: null,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      };
    },
    findByIds: async (ids) => {
      const valid = ids.filter(isUuid);
      if (valid.length === 0) return [];
      const res = await dcSdk.listTeamsByIds(this.dc, { ids: valid });
      return res.data.teams.map((t) => ({
        id: t.id,
        organizationId: t.organizationId,
        name: t.name,
        description: t.description ?? null,
        color: t.color,
        leaderId: t.leaderId ?? null,
        deletedAt: null,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      }));
    },
    create: async (data) => {
      const id = crypto.randomUUID();
      await dcSdk.createTeam(this.dc, {
        id,
        organizationId: data.organizationId,
        name: data.name,
        description: data.description ?? null,
        color: data.color ?? '#6366f1',
        leaderId: data.leaderId ?? null,
      });
      const created = await this.teams.findByIdAndOrg(id, data.organizationId);
      if (!created) throw new Error('Failed to create team');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateTeamVariables = { id };
      if (patch.name !== undefined) vars.name = patch.name;
      if ('description' in patch) vars.description = patch.description;
      if (patch.color !== undefined) vars.color = patch.color;
      if ('leaderId' in patch) vars.leaderId = patch.leaderId;
      if ('deletedAt' in patch)
        vars.deletedAt = patch.deletedAt ? patch.deletedAt.toISOString() : null;
      await dcSdk.updateTeam(this.dc, vars);
      const res = await dcSdk.getTeamById(this.dc, { id });
      const t = res.data.team;
      if (!t || t.deletedAt) return null;
      return {
        id: t.id,
        organizationId: t.organizationId,
        name: t.name,
        description: t.description ?? null,
        color: t.color,
        leaderId: t.leaderId ?? null,
        deletedAt: null,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      };
    },
  };

  teamMembers: DatabaseStore['teamMembers'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listTeamMembersByOrg(this.dc, { organizationId: orgId });
      return res.data.teamMembers.map((m) => ({
        id: m.id,
        organizationId: m.organizationId,
        teamId: m.teamId,
        userId: m.userId,
        role: fromTeamMemberRoleEnum(m.role),
        joinedAt: new Date(m.joinedAt),
      }));
    },
    findByTeam: async (teamId) => {
      if (!isUuid(teamId)) return [];
      const res = await dcSdk.listTeamMembersByTeam(this.dc, { teamId });
      return res.data.teamMembers.map((m) => ({
        id: m.id,
        organizationId: m.organizationId,
        teamId: m.teamId,
        userId: m.userId,
        role: fromTeamMemberRoleEnum(m.role),
        joinedAt: new Date(m.joinedAt),
      }));
    },
    findByUserInOrg: async (orgId, userId) => {
      const all = await this.teamMembers.findByOrg(orgId);
      return all.filter((m) => m.userId === userId);
    },
    findByTeamAndUser: async (teamId, userId) => {
      const list = await this.teamMembers.findByTeam(teamId);
      return list.find((m) => m.userId === userId) ?? null;
    },
    upsert: async (data) => {
      const existing = await this.teamMembers.findByTeamAndUser(data.teamId, data.userId);
      if (existing) {
        await dcSdk.updateTeamMember(this.dc, {
          id: existing.id,
          role: toTeamMemberRoleEnum(data.role),
        });
        return { ...existing, role: data.role };
      }
      const res = await dcSdk.createTeamMember(this.dc, {
        organizationId: data.organizationId,
        teamId: data.teamId,
        userId: data.userId,
        role: toTeamMemberRoleEnum(data.role),
      });
      return {
        id: res.data.teamMember_insert.id,
        organizationId: data.organizationId,
        teamId: data.teamId,
        userId: data.userId,
        role: data.role,
        joinedAt: new Date(),
      };
    },
    deleteByTeamAndUser: async (teamId, userId) => {
      if (!isUuid(teamId) || !isUuid(userId)) return false;
      const res = await dcSdk.deleteTeamMemberByTeamAndUser(this.dc, { teamId, userId });
      return res.data.teamMember_deleteMany > 0;
    },
    deleteByTeam: async (teamId) => {
      if (!isUuid(teamId)) return;
      await dcSdk.deleteTeamMembersByTeam(this.dc, { teamId });
    },
    deleteByOrgAndUser: async (orgId, userId) => {
      if (!isUuid(orgId) || !isUuid(userId)) return;
      await dcSdk.deleteTeamMembersByOrgAndUser(this.dc, {
        organizationId: orgId,
        userId,
      });
    },
  };

  projects: DatabaseStore['projects'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listProjectsByOrg(this.dc, { organizationId: orgId });
      return res.data.projects.map(mapProject);
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getProjectById(this.dc, { id });
      const p = res.data.project;
      if (!p || p.deletedAt || p.organizationId !== orgId) return null;
      return mapProject(p);
    },
    findByKey: async (orgId, key) => {
      if (!isUuid(orgId)) return null;
      const res = await dcSdk.getProjectByKey(this.dc, {
        organizationId: orgId,
        key: key.toUpperCase(),
      });
      const p = res.data.projects[0];
      return p ? mapProject(p) : null;
    },
    findByIds: async (ids) => {
      const valid = ids.filter(isUuid);
      if (valid.length === 0) return [];
      const res = await dcSdk.listProjectsByIds(this.dc, { ids: valid });
      return res.data.projects.map(mapProject);
    },
    countActiveByOrgIds: async (orgIds) => {
      const map = new Map<string, number>();
      await Promise.all(
        orgIds.map(async (orgId) => {
          const list = await this.projects.findByOrg(orgId);
          map.set(orgId, list.length);
        })
      );
      return map;
    },
    countActiveAll: async () => {
      const res = await dcSdk.countAllProjects(this.dc);
      return res.data.projects.length;
    },
    create: async (data) => {
      const id = crypto.randomUUID();
      await dcSdk.createProject(this.dc, {
        id,
        organizationId: data.organizationId,
        name: data.name,
        key: data.key.toUpperCase(),
        description: data.description ?? null,
        status: toProjectStatusEnum(data.status),
        priority: toPriorityEnum(data.priority),
        startDate: data.startDate ? data.startDate.toISOString() : null,
        deadline: data.deadline ? data.deadline.toISOString() : null,
        managerId: data.managerId ?? null,
        teamId: data.teamId ?? null,
        color: data.color,
        isPrivate: data.isPrivate,
      });
      const created = await this.projects.findByIdAndOrg(id, data.organizationId);
      if (!created) throw new Error('Failed to create project');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateProjectVariables = { id };
      if (patch.name !== undefined) vars.name = patch.name;
      if ('description' in patch) vars.description = patch.description;
      if (patch.status !== undefined) vars.status = toProjectStatusEnum(patch.status);
      if (patch.priority !== undefined) vars.priority = toPriorityEnum(patch.priority);
      if ('startDate' in patch)
        vars.startDate = patch.startDate ? patch.startDate.toISOString() : null;
      if ('deadline' in patch)
        vars.deadline = patch.deadline ? patch.deadline.toISOString() : null;
      if ('managerId' in patch) vars.managerId = patch.managerId;
      if ('teamId' in patch) vars.teamId = patch.teamId;
      if (patch.color !== undefined) vars.color = patch.color;
      if (patch.isPrivate !== undefined) vars.isPrivate = patch.isPrivate;
      if ('deletedAt' in patch)
        vars.deletedAt = patch.deletedAt ? patch.deletedAt.toISOString() : null;
      await dcSdk.updateProject(this.dc, vars);
      const res = await dcSdk.getProjectById(this.dc, { id });
      const p = res.data.project;
      return p && !p.deletedAt ? mapProject(p) : null;
    },
    clearTeamFromProjects: async (orgId, teamId) => {
      if (!isUuid(orgId) || !isUuid(teamId)) return;
      await dcSdk.clearTeamFromProjects(this.dc, { organizationId: orgId, teamId });
    },
    incrementTaskCounter: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      await dcSdk.incrementProjectTaskCounter(this.dc, { id });
      return this.projects.findByIdAndOrg(id, orgId);
    },
  };

  projectMembers: DatabaseStore['projectMembers'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listProjectMembersByOrg(this.dc, { organizationId: orgId });
      return res.data.projectMembers.map((m) => ({
        id: m.id,
        organizationId: m.organizationId,
        projectId: m.projectId,
        userId: m.userId,
        role: fromProjectMemberRoleEnum(m.role),
        addedBy: m.addedById ?? null,
        createdAt: new Date(m.createdAt),
      }));
    },
    findByProject: async (projectId) => {
      if (!isUuid(projectId)) return [];
      const res = await dcSdk.listProjectMembersByProject(this.dc, { projectId });
      return res.data.projectMembers.map((m) => ({
        id: m.id,
        organizationId: m.organizationId,
        projectId: m.projectId,
        userId: m.userId,
        role: fromProjectMemberRoleEnum(m.role),
        addedBy: m.addedById ?? null,
        createdAt: new Date(m.createdAt),
      }));
    },
    findByProjectAndUser: async (projectId, userId) => {
      const list = await this.projectMembers.findByProject(projectId);
      return list.find((m) => m.userId === userId) ?? null;
    },
    findByUserInOrg: async (orgId, userId) => {
      const list = await this.projectMembers.findByOrg(orgId);
      return list.filter((m) => m.userId === userId);
    },
    upsert: async (data) => {
      const existing = await this.projectMembers.findByProjectAndUser(
        data.projectId,
        data.userId
      );
      if (existing) {
        await dcSdk.updateProjectMember(this.dc, {
          id: existing.id,
          role: toProjectMemberRoleEnum(data.role),
        });
        return { ...existing, role: data.role };
      }
      const res = await dcSdk.createProjectMember(this.dc, {
        organizationId: data.organizationId,
        projectId: data.projectId,
        userId: data.userId,
        role: toProjectMemberRoleEnum(data.role),
        addedById: data.addedBy ?? null,
      });
      return {
        id: res.data.projectMember_insert.id,
        organizationId: data.organizationId,
        projectId: data.projectId,
        userId: data.userId,
        role: data.role,
        addedBy: data.addedBy ?? null,
        createdAt: new Date(),
      };
    },
    deleteByProjectAndUser: async (projectId, userId) => {
      if (!isUuid(projectId) || !isUuid(userId)) return false;
      const res = await dcSdk.deleteProjectMemberByProjectAndUser(this.dc, {
        projectId,
        userId,
      });
      return res.data.projectMember_deleteMany > 0;
    },
    deleteByOrgAndUser: async (orgId, userId) => {
      if (!isUuid(orgId) || !isUuid(userId)) return;
      await dcSdk.deleteProjectMembersByOrgAndUser(this.dc, {
        organizationId: orgId,
        userId,
      });
    },
  };

  labels: DatabaseStore['labels'] = {
    findByOrg: async (orgId, projectId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listLabelsByOrg(this.dc, { organizationId: orgId });
      return res.data.labels
        .filter((l) => !projectId || l.projectId === projectId || l.projectId === null)
        .map((l) => ({
          id: l.id,
          organizationId: l.organizationId,
          projectId: l.projectId ?? null,
          name: l.name,
          color: l.color,
        }));
    },
    findByIds: async (ids) => {
      const valid = ids.filter(isUuid);
      if (valid.length === 0) return [];
      const res = await dcSdk.listLabelsByIds(this.dc, { ids: valid });
      return res.data.labels.map((l) => ({
        id: l.id,
        organizationId: l.organizationId,
        projectId: l.projectId ?? null,
        name: l.name,
        color: l.color,
      }));
    },
    create: async (data) => {
      const res = await dcSdk.createLabel(this.dc, {
        organizationId: data.organizationId,
        projectId: data.projectId,
        name: data.name,
        color: data.color,
      });
      return {
        id: res.data.label_insert.id,
        organizationId: data.organizationId,
        projectId: data.projectId,
        name: data.name,
        color: data.color,
      };
    },
    updateByIdAndOrg: async (id, orgId, patch) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const existing = await dcSdk.getLabelById(this.dc, { id });
      if (!existing.data.label || existing.data.label.organizationId !== orgId) return null;
      await dcSdk.updateLabel(this.dc, { id, ...patch });
      const updated = await dcSdk.getLabelById(this.dc, { id });
      const l = updated.data.label;
      return l
        ? {
            id: l.id,
            organizationId: l.organizationId,
            projectId: l.projectId ?? null,
            name: l.name,
            color: l.color,
          }
        : null;
    },
    deleteByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return false;
      const existing = await dcSdk.getLabelById(this.dc, { id });
      if (!existing.data.label || existing.data.label.organizationId !== orgId) return false;
      await dcSdk.deleteLabel(this.dc, { id });
      return true;
    },
  };

  tasks: DatabaseStore['tasks'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listTasksByOrg(this.dc, { organizationId: orgId });
      return res.data.tasks.map(mapTask);
    },
    findByProject: async (projectId, orgId) => {
      if (!isUuid(projectId) || !isUuid(orgId)) return [];
      const res = await dcSdk.listTasksByProject(this.dc, {
        projectId,
        organizationId: orgId,
      });
      return res.data.tasks.map(mapTask);
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getTaskById(this.dc, { id });
      const t = res.data.task;
      if (!t || t.deletedAt || t.organizationId !== orgId) return null;
      return mapTask(t);
    },
    findUpcomingForReminders: async (now, horizon) => {
      const res = await dcSdk.listUpcomingTasks(this.dc, {
        now: now.toISOString(),
        horizon: horizon.toISOString(),
      });
      return res.data.tasks.map((t) => ({
        id: t.id,
        organizationId: t.organizationId,
        projectId: t.projectId,
        identifier: t.identifier,
        title: t.title,
        description: null,
        status: t.status,
        priority: 'medium',
        order: 0,
        assigneeId: t.assigneeId ?? null,
        reporterId: '',
        startDate: null,
        dueDate: parseDate(t.dueDate),
        estimatedHours: null,
        labelIds: [],
        completedAt: null,
        deadlineReminderSentAt: null,
        deletedAt: null,
        createdAt: now,
        updatedAt: now,
      }));
    },
    claimDeadlineReminder: async (taskId, now) => {
      if (!isUuid(taskId)) return false;
      const res = await dcSdk.claimTaskDeadlineReminder(this.dc, {
        id: taskId,
        now: now.toISOString(),
      });
      return res.data.task_updateMany > 0;
    },
    countActiveAll: async () => {
      const res = await dcSdk.countAllTasks(this.dc);
      return res.data.tasks.length;
    },
    create: async (data) => {
      const id = crypto.randomUUID();
      await dcSdk.createTask(this.dc, {
        id,
        organizationId: data.organizationId,
        projectId: data.projectId,
        identifier: data.identifier,
        title: data.title,
        description: data.description ?? null,
        status: data.status,
        priority: toPriorityEnum(data.priority),
        order: data.order,
        assigneeId: data.assigneeId ?? null,
        reporterId: data.reporterId,
        startDate: data.startDate ? data.startDate.toISOString() : null,
        dueDate: data.dueDate ? data.dueDate.toISOString() : null,
        estimatedHours: data.estimatedHours ?? null,
        completedAt: data.completedAt ? data.completedAt.toISOString() : null,
      });

      if (data.labelIds.length > 0) {
        await Promise.all(
          data.labelIds
            .filter(isUuid)
            .map((labelId) => dcSdk.addTaskLabel(this.dc, { taskId: id, labelId }))
        );
      }

      const created = await this.tasks.findByIdAndOrg(id, data.organizationId);
      if (!created) throw new Error('Failed to create task');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateTaskVariables = { id };
      if (patch.title !== undefined) vars.title = patch.title;
      if ('description' in patch) vars.description = patch.description;
      if (patch.status !== undefined) vars.status = patch.status;
      if (patch.priority !== undefined) vars.priority = toPriorityEnum(patch.priority);
      if (patch.order !== undefined) vars.order = patch.order;
      if ('assigneeId' in patch) vars.assigneeId = patch.assigneeId;
      if ('startDate' in patch)
        vars.startDate = patch.startDate ? patch.startDate.toISOString() : null;
      if ('dueDate' in patch) vars.dueDate = patch.dueDate ? patch.dueDate.toISOString() : null;
      if ('estimatedHours' in patch) vars.estimatedHours = patch.estimatedHours;
      if ('completedAt' in patch)
        vars.completedAt = patch.completedAt ? patch.completedAt.toISOString() : null;
      if ('deadlineReminderSentAt' in patch)
        vars.deadlineReminderSentAt = patch.deadlineReminderSentAt
          ? patch.deadlineReminderSentAt.toISOString()
          : null;
      if ('deletedAt' in patch)
        vars.deletedAt = patch.deletedAt ? patch.deletedAt.toISOString() : null;

      await dcSdk.updateTask(this.dc, vars);

      if (patch.labelIds !== undefined) {
        await dcSdk.removeTaskLabelsByTask(this.dc, { taskId: id });
        if (patch.labelIds.length > 0) {
          await Promise.all(
            patch.labelIds
              .filter(isUuid)
              .map((labelId) => dcSdk.addTaskLabel(this.dc, { taskId: id, labelId }))
          );
        }
      }

      const res = await dcSdk.getTaskById(this.dc, { id });
      const t = res.data.task;
      return t && !t.deletedAt ? mapTask(t) : null;
    },
    softDeleteByProject: async (projectId, deletedAt) => {
      if (!isUuid(projectId)) return;
      await dcSdk.softDeleteTasksByProject(this.dc, {
        projectId,
        deletedAt: deletedAt.toISOString(),
      });
    },
  };

  checklists: DatabaseStore['checklists'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listTaskChecklistsByOrg(this.dc, { organizationId: orgId });
      return res.data.taskChecklists.map((cl) => ({
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      }));
    },
    findByTask: async (taskId) => {
      if (!isUuid(taskId)) return [];
      const res = await dcSdk.listTaskChecklistsByTask(this.dc, { taskId });
      return res.data.taskChecklists.map((cl) => ({
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      }));
    },
    findByIdAndTask: async (id, taskId, orgId) => {
      if (!isUuid(id) || !isUuid(taskId) || !isUuid(orgId)) return null;
      const res = await dcSdk.getTaskChecklistById(this.dc, { id });
      const cl = res.data.taskChecklist;
      if (!cl || cl.taskId !== taskId || cl.organizationId !== orgId) return null;
      return {
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      };
    },
    create: async (data) => {
      const checklistId = crypto.randomUUID();
      await dcSdk.createTaskChecklist(this.dc, {
        id: checklistId,
        organizationId: data.organizationId,
        projectId: data.projectId,
        taskId: data.taskId,
        title: data.title,
      });
      await Promise.all(
        data.items.map((item) =>
          dcSdk.createTaskChecklistItem(this.dc, {
            checklistId,
            text: item.text,
            completed: item.completed,
            completedAt: item.completedAt ? item.completedAt.toISOString() : null,
            completedById: item.completedBy,
            order: item.order,
          })
        )
      );
      const created = await this.checklists.findByIdAndTask(
        checklistId,
        data.taskId,
        data.organizationId
      );
      if (!created) throw new Error('Failed to create checklist');
      return created;
    },
    addItem: async (checklistId, item) => {
      if (!isUuid(checklistId)) return null;
      await dcSdk.createTaskChecklistItem(this.dc, {
        checklistId,
        text: item.text,
        completed: false,
        completedAt: null,
        completedById: null,
        order: item.order,
      });
      const res = await dcSdk.getTaskChecklistById(this.dc, { id: checklistId });
      const cl = res.data.taskChecklist;
      if (!cl) return null;
      return {
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      };
    },
    updateItem: async (checklistId, itemId, patch) => {
      if (!isUuid(checklistId) || !isUuid(itemId)) return null;
      const vars: dcSdk.UpdateTaskChecklistItemVariables = { id: itemId };
      if (patch.text !== undefined) vars.text = patch.text;
      if (patch.completed !== undefined) vars.completed = patch.completed;
      if ('completedAt' in patch)
        vars.completedAt = patch.completedAt ? patch.completedAt.toISOString() : null;
      if ('completedBy' in patch) vars.completedById = patch.completedBy;
      await dcSdk.updateTaskChecklistItem(this.dc, vars);

      const res = await dcSdk.getTaskChecklistById(this.dc, { id: checklistId });
      const cl = res.data.taskChecklist;
      if (!cl) return null;
      return {
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      };
    },
    deleteItem: async (checklistId, itemId) => {
      if (!isUuid(checklistId) || !isUuid(itemId)) return null;
      await dcSdk.deleteTaskChecklistItem(this.dc, { id: itemId });
      const res = await dcSdk.getTaskChecklistById(this.dc, { id: checklistId });
      const cl = res.data.taskChecklist;
      if (!cl) return null;
      return {
        id: cl.id,
        organizationId: cl.organizationId,
        projectId: cl.projectId,
        taskId: cl.taskId,
        title: cl.title,
        items: (cl.taskChecklistItems_on_checklist ?? []).map((i) => ({
          id: i.id,
          text: i.text,
          completed: i.completed,
          completedAt: parseDate(i.completedAt),
          completedBy: i.completedById ?? null,
          order: i.order,
        })),
        createdAt: new Date(cl.createdAt),
      };
    },
  };

  comments: DatabaseStore['comments'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listTaskCommentsByOrg(this.dc, { organizationId: orgId });
      return res.data.taskComments.map((c) => ({
        id: c.id,
        organizationId: c.organizationId,
        projectId: c.projectId,
        taskId: c.taskId,
        authorId: c.authorId,
        parentId: c.parentId ?? null,
        body: c.body,
        mentions: c.mentionUserIds ?? [],
        editedAt: parseDate(c.editedAt),
        deletedAt: parseDate(c.deletedAt),
        createdAt: new Date(c.createdAt),
      }));
    },
    findByTask: async (taskId) => {
      if (!isUuid(taskId)) return [];
      const res = await dcSdk.listTaskCommentsByTask(this.dc, { taskId });
      return res.data.taskComments.map((c) => ({
        id: c.id,
        organizationId: c.organizationId,
        projectId: c.projectId,
        taskId: c.taskId,
        authorId: c.authorId,
        parentId: c.parentId ?? null,
        body: c.body,
        mentions: c.mentionUserIds ?? [],
        editedAt: parseDate(c.editedAt),
        deletedAt: parseDate(c.deletedAt),
        createdAt: new Date(c.createdAt),
      }));
    },
    findByIdAndOrg: async (id, orgId) => {
      if (!isUuid(id) || !isUuid(orgId)) return null;
      const res = await dcSdk.getTaskCommentById(this.dc, { id });
      const c = res.data.taskComment;
      if (!c || c.deletedAt || c.organizationId !== orgId) return null;
      return {
        id: c.id,
        organizationId: c.organizationId,
        projectId: c.projectId,
        taskId: c.taskId,
        authorId: c.authorId,
        parentId: c.parentId ?? null,
        body: c.body,
        mentions: c.mentionUserIds ?? [],
        editedAt: parseDate(c.editedAt),
        deletedAt: null,
        createdAt: new Date(c.createdAt),
      };
    },
    create: async (data) => {
      const res = await dcSdk.createTaskComment(this.dc, {
        organizationId: data.organizationId,
        projectId: data.projectId,
        taskId: data.taskId,
        authorId: data.authorId,
        parentId: data.parentId,
        body: data.body,
        mentionUserIds: data.mentions,
      });
      const created = await this.comments.findByIdAndOrg(
        res.data.taskComment_insert.id,
        data.organizationId
      );
      if (!created) throw new Error('Failed to create comment');
      return created;
    },
    updateById: async (id, patch) => {
      if (!isUuid(id)) return null;
      const vars: dcSdk.UpdateTaskCommentVariables = { id };
      if (patch.body !== undefined) vars.body = patch.body;
      if (patch.mentions !== undefined) vars.mentionUserIds = patch.mentions;
      if ('editedAt' in patch)
        vars.editedAt = patch.editedAt ? patch.editedAt.toISOString() : null;
      if ('deletedAt' in patch)
        vars.deletedAt = patch.deletedAt ? patch.deletedAt.toISOString() : null;
      await dcSdk.updateTaskComment(this.dc, vars);
      const res = await dcSdk.getTaskCommentById(this.dc, { id });
      const c = res.data.taskComment;
      if (!c || c.deletedAt) return null;
      return {
        id: c.id,
        organizationId: c.organizationId,
        projectId: c.projectId,
        taskId: c.taskId,
        authorId: c.authorId,
        parentId: c.parentId ?? null,
        body: c.body,
        mentions: c.mentionUserIds ?? [],
        editedAt: parseDate(c.editedAt),
        deletedAt: null,
        createdAt: new Date(c.createdAt),
      };
    },
  };

  attachments: DatabaseStore['attachments'] = {
    findByOrg: async (orgId) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listAttachmentsByOrg(this.dc, { organizationId: orgId });
      return res.data.attachments.map((a) => ({
        id: a.id,
        organizationId: a.organizationId,
        projectId: a.projectId,
        taskId: a.taskId ?? null,
        commentId: a.commentId ?? null,
        uploadedBy: a.uploadedById,
        originalName: a.originalName,
        mimeType: a.mimeType,
        sizeBytes: a.sizeBytes,
        storageProvider: fromStorageProviderEnum(a.storageProvider),
        storageKey: a.storageKey,
        url: a.url ?? null,
        deletedAt: parseDate(a.deletedAt),
        createdAt: new Date(a.createdAt),
      }));
    },
    findById: async (id) => {
      if (!isUuid(id)) return null;
      const res = await dcSdk.getAttachmentById(this.dc, { id });
      const a = res.data.attachment;
      if (!a || a.deletedAt) return null;
      return {
        id: a.id,
        organizationId: a.organizationId,
        projectId: a.projectId,
        taskId: a.taskId ?? null,
        commentId: a.commentId ?? null,
        uploadedBy: a.uploadedById,
        originalName: a.originalName,
        mimeType: a.mimeType,
        sizeBytes: a.sizeBytes,
        storageProvider: fromStorageProviderEnum(a.storageProvider),
        storageKey: a.storageKey,
        url: a.url ?? null,
        deletedAt: null,
        createdAt: new Date(a.createdAt),
      };
    },
    create: async (data) => {
      const res = await dcSdk.createAttachment(this.dc, {
        organizationId: data.organizationId,
        projectId: data.projectId,
        taskId: data.taskId,
        commentId: data.commentId,
        uploadedById: data.uploadedBy,
        originalName: data.originalName,
        mimeType: data.mimeType,
        sizeBytes: data.sizeBytes,
        storageProvider: toStorageProviderEnum(data.storageProvider),
        storageKey: data.storageKey,
        url: data.url,
      });
      const created = await this.attachments.findById(res.data.attachment_insert.id);
      if (!created) throw new Error('Failed to create attachment');
      return created;
    },
    softDeleteById: async (id) => {
      if (!isUuid(id)) return;
      await dcSdk.softDeleteAttachment(this.dc, {
        id,
        deletedAt: new Date().toISOString(),
      });
    },
  };

  notifications: DatabaseStore['notifications'] = {
    findByRecipientInOrg: async (orgId, recipientId, unreadOnly = false) => {
      if (!isUuid(orgId) || !isUuid(recipientId)) return [];
      const res = await dcSdk.listNotifications(this.dc, {
        organizationId: orgId,
        recipientId,
      });
      return res.data.notifications
        .filter((n) => !unreadOnly || !n.isRead)
        .map((n) => ({
          id: n.id,
          organizationId: n.organizationId,
          recipientId: n.recipientId,
          actorId: n.actorId ?? null,
          type: fromNotificationTypeEnum(n.type),
          title: n.title,
          description: n.description,
          entityType: fromEntityTypeEnum(n.entityType),
          entityId: n.entityId,
          actionUrl: n.actionUrl ?? null,
          isRead: n.isRead,
          readAt: parseDate(n.readAt),
          createdAt: new Date(n.createdAt),
        }));
    },
    countUnread: async (orgId, recipientId) => {
      const list = await this.notifications.findByRecipientInOrg(orgId, recipientId, true);
      return list.length;
    },
    create: async (data) => {
      const res = await dcSdk.createNotification(this.dc, {
        organizationId: data.organizationId,
        recipientId: data.recipientId,
        actorId: data.actorId,
        type: toNotificationTypeEnum(data.type),
        title: data.title,
        description: data.description,
        entityType: toEntityTypeEnum(data.entityType),
        entityId: data.entityId,
        actionUrl: data.actionUrl,
      });
      const getRes = await dcSdk.getNotificationById(this.dc, {
        id: res.data.notification_insert.id,
      });
      const n = getRes.data.notification;
      if (!n) throw new Error('Failed to create notification');
      return {
        id: n.id,
        organizationId: n.organizationId,
        recipientId: n.recipientId,
        actorId: n.actorId ?? null,
        type: fromNotificationTypeEnum(n.type),
        title: n.title,
        description: n.description,
        entityType: fromEntityTypeEnum(n.entityType),
        entityId: n.entityId,
        actionUrl: n.actionUrl ?? null,
        isRead: n.isRead,
        readAt: parseDate(n.readAt),
        createdAt: new Date(n.createdAt),
      };
    },
    markRead: async (id, recipientId, orgId) => {
      if (!isUuid(id) || !isUuid(recipientId) || !isUuid(orgId)) return null;
      const existing = await dcSdk.getNotificationById(this.dc, { id });
      const n = existing.data.notification;
      if (!n || n.recipientId !== recipientId || n.organizationId !== orgId) return null;
      await dcSdk.markNotificationRead(this.dc, {
        id,
        readAt: new Date().toISOString(),
      });
      const updated = await dcSdk.getNotificationById(this.dc, { id });
      const u = updated.data.notification;
      if (!u) return null;
      return {
        id: u.id,
        organizationId: u.organizationId,
        recipientId: u.recipientId,
        actorId: u.actorId ?? null,
        type: fromNotificationTypeEnum(u.type),
        title: u.title,
        description: u.description,
        entityType: fromEntityTypeEnum(u.entityType),
        entityId: u.entityId,
        actionUrl: u.actionUrl ?? null,
        isRead: u.isRead,
        readAt: parseDate(u.readAt),
        createdAt: new Date(u.createdAt),
      };
    },
    markAllRead: async (orgId, recipientId) => {
      if (!isUuid(orgId) || !isUuid(recipientId)) return;
      await dcSdk.markAllNotificationsRead(this.dc, {
        organizationId: orgId,
        recipientId,
        readAt: new Date().toISOString(),
      });
    },
    deleteById: async (id, recipientId, orgId) => {
      if (!isUuid(id) || !isUuid(recipientId) || !isUuid(orgId)) return false;
      const existing = await dcSdk.getNotificationById(this.dc, { id });
      const n = existing.data.notification;
      if (!n || n.recipientId !== recipientId || n.organizationId !== orgId) return false;
      await dcSdk.deleteNotification(this.dc, { id });
      return true;
    },
  };

  activityLogs: DatabaseStore['activityLogs'] = {
    findByOrg: async (orgId, limit = 100) => {
      if (!isUuid(orgId)) return [];
      const res = await dcSdk.listActivityLogsByOrg(this.dc, {
        organizationId: orgId,
        limit,
      });
      return res.data.activityLogs.map((l) => ({
        id: l.id,
        organizationId: l.organizationId,
        projectId: l.projectId ?? null,
        taskId: l.taskId ?? null,
        teamId: l.teamId ?? null,
        actorId: l.actorId ?? null,
        actionType: l.actionType as ActivityActionType,
        entityType: l.entityType,
        entityId: l.entityId,
        previousValue: l.previousValue ?? null,
        newValue: l.newValue ?? null,
        metadata: (l.metadata as Record<string, unknown> | null) ?? null,
        createdAt: new Date(l.createdAt),
      }));
    },
    create: async (data) => {
      const res = await dcSdk.createActivityLog(this.dc, {
        organizationId: data.organizationId,
        projectId: data.projectId,
        taskId: data.taskId,
        teamId: data.teamId,
        actorId: data.actorId,
        actionType: data.actionType,
        entityType: data.entityType,
        entityId: data.entityId,
        previousValue: data.previousValue ?? null,
        newValue: data.newValue ?? null,
        metadata: data.metadata ?? null,
      });
      return {
        id: res.data.activityLog_insert.id,
        ...data,
        createdAt: new Date(),
      };
    },
  };
}
