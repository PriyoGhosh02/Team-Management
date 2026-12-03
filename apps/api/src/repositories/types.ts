import {
  ActivityActionType,
  InvitationStatus,
  NotificationPreferencesDto,
  NotificationType,
  OrganizationSettingsDto,
  OrgRole,
  PlatformRole,
  Priority,
  ProjectMemberRole,
  ProjectStatus,
  TeamMemberRole,
} from '@strata/shared';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  avatarUrl: string | null;
  avatarStorageKey?: string | null;
  jobTitle: string | null;
  bio: string | null;
  platformRole: PlatformRole;
  isEmailVerified: boolean;
  emailVerificationTokenHash?: string | null;
  emailVerificationExpiresAt?: Date | null;
  passwordResetTokenHash?: string | null;
  passwordResetExpiresAt?: Date | null;
  notificationPreferences: NotificationPreferencesDto;
  lastLoginAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface RefreshTokenRecord {
  id: string;
  userId: string;
  familyId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt: Date | null;
  replacedByHash: string | null;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: Date;
}

export interface OrganizationRecord {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  logoStorageKey?: string | null;
  ownerId: string;
  settings: OrganizationSettingsDto;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrganizationMemberRecord {
  id: string;
  organizationId: string;
  userId: string;
  role: OrgRole;
  status: 'active' | 'suspended';
  invitedBy: string | null;
  joinedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvitationRecord {
  id: string;
  organizationId: string;
  email: string;
  role: OrgRole;
  projectIds: string[];
  tokenHash?: string;
  invitedBy: string;
  status: InvitationStatus;
  expiresAt: Date;
  acceptedAt: Date | null;
  createdAt: Date;
}

export interface TeamRecord {
  id: string;
  organizationId: string;
  name: string;
  description: string | null;
  color: string;
  leaderId: string | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeamMemberRecord {
  id: string;
  organizationId: string;
  teamId: string;
  userId: string;
  role: TeamMemberRole;
  joinedAt: Date;
}

export interface ProjectRecord {
  id: string;
  organizationId: string;
  name: string;
  key: string;
  description: string | null;
  status: ProjectStatus;
  priority: Priority;
  startDate: Date | null;
  deadline: Date | null;
  managerId: string | null;
  teamId: string | null;
  color: string;
  isPrivate: boolean;
  taskCounter: number;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectMemberRecord {
  id: string;
  organizationId: string;
  projectId: string;
  userId: string;
  role: ProjectMemberRole;
  addedBy: string | null;
  createdAt: Date;
}

export interface LabelRecord {
  id: string;
  organizationId: string;
  projectId: string | null;
  name: string;
  color: string;
}

export interface TaskChecklistItemRecord {
  id: string;
  text: string;
  completed: boolean;
  completedAt: Date | null;
  completedBy: string | null;
  order: number;
}

export interface TaskChecklistRecord {
  id: string;
  organizationId: string;
  projectId: string;
  taskId: string;
  title: string;
  items: TaskChecklistItemRecord[];
  createdAt: Date;
}

export interface TaskRecord {
  id: string;
  organizationId: string;
  projectId: string;
  identifier: string;
  title: string;
  description: string | null;
  status: string;
  priority: Priority;
  order: number;
  assigneeId: string | null;
  reporterId: string;
  startDate: Date | null;
  dueDate: Date | null;
  estimatedHours: number | null;
  labelIds: string[];
  completedAt: Date | null;
  deadlineReminderSentAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskCommentRecord {
  id: string;
  organizationId: string;
  projectId: string;
  taskId: string;
  authorId: string;
  parentId: string | null;
  body: string;
  mentions: string[];
  editedAt: Date | null;
  deletedAt: Date | null;
  createdAt: Date;
}

export interface AttachmentRecord {
  id: string;
  organizationId: string;
  projectId: string;
  taskId: string | null;
  commentId: string | null;
  uploadedBy: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageProvider: 'local' | 's3' | 'cloudinary' | 'firebase';
  storageKey: string;
  url: string | null;
  deletedAt: Date | null;
  createdAt: Date;
}

export interface NotificationRecord {
  id: string;
  organizationId: string;
  recipientId: string;
  actorId: string | null;
  type: NotificationType;
  title: string;
  description: string;
  entityType: 'project' | 'task' | 'comment' | 'invitation' | 'team';
  entityId: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
}

export interface ActivityLogRecord {
  id: string;
  organizationId: string;
  projectId: string | null;
  taskId: string | null;
  teamId: string | null;
  actorId: string | null;
  actionType: ActivityActionType;
  entityType: string;
  entityId: string;
  previousValue: unknown;
  newValue: unknown;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

export interface DatabaseStore {
  users: {
    findById(id: string, includeSensitive?: boolean): Promise<UserRecord | null>;
    findByEmail(email: string, includePassword?: boolean): Promise<UserRecord | null>;
    findByIds(ids: string[]): Promise<UserRecord[]>;
    findByVerificationToken(tokenHash: string): Promise<UserRecord | null>;
    findByResetToken(tokenHash: string): Promise<UserRecord | null>;
    create(data: {
      name: string;
      email: string;
      passwordHash: string;
      platformRole?: PlatformRole;
      isEmailVerified?: boolean;
      emailVerificationTokenHash?: string | null;
      emailVerificationExpiresAt?: Date | null;
      lastLoginAt?: Date | null;
    }): Promise<UserRecord>;
    updateById(
      id: string,
      patch: Partial<{
        name: string;
        passwordHash: string;
        avatarUrl: string | null;
        avatarStorageKey: string | null;
        jobTitle: string | null;
        bio: string | null;
        isEmailVerified: boolean;
        emailVerificationTokenHash: string | null;
        emailVerificationExpiresAt: Date | null;
        passwordResetTokenHash: string | null;
        passwordResetExpiresAt: Date | null;
        notificationPreferences: NotificationPreferencesDto;
        lastLoginAt: Date | null;
      }>
    ): Promise<UserRecord | null>;
    countActive(): Promise<number>;
  };

  refreshTokens: {
    findByHash(tokenHash: string): Promise<RefreshTokenRecord | null>;
    create(data: {
      userId: string;
      familyId: string;
      tokenHash: string;
      expiresAt: Date;
      userAgent: string | null;
      ipAddress: string | null;
    }): Promise<RefreshTokenRecord>;
    revokeAndReplace(id: string, replacedByHash: string): Promise<boolean>;
    revokeFamily(familyId: string): Promise<void>;
    revokeByHash(tokenHash: string): Promise<void>;
    revokeAllForUser(userId: string): Promise<void>;
    revokeOthersForUser(userId: string, keepId: string): Promise<void>;
    listActiveForUser(userId: string): Promise<RefreshTokenRecord[]>;
    revokeSpecificForUser(userId: string, sessionId: string): Promise<boolean>;
  };

  organizations: {
    findById(id: string, includeLogoKey?: boolean): Promise<OrganizationRecord | null>;
    existsBySlug(slug: string): Promise<boolean>;
    listByIds(ids: string[]): Promise<OrganizationRecord[]>;
    listRecent(limit: number): Promise<OrganizationRecord[]>;
    countActive(): Promise<number>;
    createWithOwner(data: {
      name: string;
      slug: string;
      description?: string | null;
      ownerId: string;
    }): Promise<{ organization: OrganizationRecord; membership: OrganizationMemberRecord }>;
    updateById(
      id: string,
      patch: Partial<{
        name: string;
        description: string | null;
        logoUrl: string | null;
        logoStorageKey: string | null;
        settings: OrganizationSettingsDto;
        deletedAt: Date | null;
      }>
    ): Promise<OrganizationRecord | null>;
  };

  organizationMembers: {
    findByOrgAndUser(orgId: string, userId: string): Promise<OrganizationMemberRecord | null>;
    findActiveByUser(userId: string): Promise<OrganizationMemberRecord[]>;
    findByOrg(orgId: string): Promise<OrganizationMemberRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<OrganizationMemberRecord | null>;
    countActiveByOrgIds(orgIds: string[]): Promise<Map<string, number>>;
    create(data: {
      organizationId: string;
      userId: string;
      role: OrgRole;
      status?: 'active' | 'suspended';
      invitedBy?: string | null;
    }): Promise<OrganizationMemberRecord>;
    updateById(
      id: string,
      patch: Partial<{ role: OrgRole; status: 'active' | 'suspended' }>
    ): Promise<OrganizationMemberRecord | null>;
    deleteById(id: string): Promise<void>;
  };

  invitations: {
    findByOrg(orgId: string): Promise<InvitationRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<InvitationRecord | null>;
    findByTokenHash(tokenHash: string): Promise<InvitationRecord | null>;
    findPendingByOrgAndEmail(orgId: string, email: string): Promise<InvitationRecord | null>;
    create(data: {
      organizationId: string;
      email: string;
      role: OrgRole;
      projectIds: string[];
      tokenHash: string;
      invitedBy: string;
      expiresAt: Date;
    }): Promise<InvitationRecord>;
    updateById(
      id: string,
      patch: Partial<{
        tokenHash: string;
        expiresAt: Date;
        status: InvitationStatus;
        acceptedAt: Date | null;
      }>
    ): Promise<InvitationRecord | null>;
  };

  teams: {
    findByOrg(orgId: string): Promise<TeamRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<TeamRecord | null>;
    findByOrgAndName(orgId: string, name: string): Promise<TeamRecord | null>;
    findByIds(ids: string[]): Promise<TeamRecord[]>;
    create(data: {
      organizationId: string;
      name: string;
      description?: string | null;
      color?: string;
      leaderId?: string | null;
    }): Promise<TeamRecord>;
    updateById(
      id: string,
      patch: Partial<{
        name: string;
        description: string | null;
        color: string;
        leaderId: string | null;
        deletedAt: Date | null;
      }>
    ): Promise<TeamRecord | null>;
  };

  teamMembers: {
    findByOrg(orgId: string): Promise<TeamMemberRecord[]>;
    findByTeam(teamId: string): Promise<TeamMemberRecord[]>;
    findByUserInOrg(orgId: string, userId: string): Promise<TeamMemberRecord[]>;
    findByTeamAndUser(teamId: string, userId: string): Promise<TeamMemberRecord | null>;
    upsert(data: {
      organizationId: string;
      teamId: string;
      userId: string;
      role: TeamMemberRole;
    }): Promise<TeamMemberRecord>;
    deleteByTeamAndUser(teamId: string, userId: string): Promise<boolean>;
    deleteByTeam(teamId: string): Promise<void>;
    deleteByOrgAndUser(orgId: string, userId: string): Promise<void>;
  };

  projects: {
    findByOrg(orgId: string): Promise<ProjectRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<ProjectRecord | null>;
    findByKey(orgId: string, key: string): Promise<ProjectRecord | null>;
    findByIds(ids: string[]): Promise<ProjectRecord[]>;
    countActiveByOrgIds(orgIds: string[]): Promise<Map<string, number>>;
    countActiveAll(): Promise<number>;
    create(data: {
      organizationId: string;
      name: string;
      key: string;
      description?: string | null;
      status: ProjectStatus;
      priority: Priority;
      startDate?: Date | null;
      deadline?: Date | null;
      managerId?: string | null;
      teamId?: string | null;
      color: string;
      isPrivate: boolean;
    }): Promise<ProjectRecord>;
    updateById(
      id: string,
      patch: Partial<{
        name: string;
        description: string | null;
        status: ProjectStatus;
        priority: Priority;
        startDate: Date | null;
        deadline: Date | null;
        managerId: string | null;
        teamId: string | null;
        color: string;
        isPrivate: boolean;
        deletedAt: Date | null;
      }>
    ): Promise<ProjectRecord | null>;
    clearTeamFromProjects(orgId: string, teamId: string): Promise<void>;
    incrementTaskCounter(id: string, orgId: string): Promise<ProjectRecord | null>;
  };

  projectMembers: {
    findByOrg(orgId: string): Promise<ProjectMemberRecord[]>;
    findByProject(projectId: string): Promise<ProjectMemberRecord[]>;
    findByProjectAndUser(projectId: string, userId: string): Promise<ProjectMemberRecord | null>;
    findByUserInOrg(orgId: string, userId: string): Promise<ProjectMemberRecord[]>;
    upsert(data: {
      organizationId: string;
      projectId: string;
      userId: string;
      role: ProjectMemberRole;
      addedBy?: string | null;
    }): Promise<ProjectMemberRecord>;
    deleteByProjectAndUser(projectId: string, userId: string): Promise<boolean>;
    deleteByOrgAndUser(orgId: string, userId: string): Promise<void>;
  };

  labels: {
    findByOrg(orgId: string, projectId?: string): Promise<LabelRecord[]>;
    findByIds(ids: string[]): Promise<LabelRecord[]>;
    create(data: {
      organizationId: string;
      projectId: string | null;
      name: string;
      color: string;
    }): Promise<LabelRecord>;
    updateByIdAndOrg(
      id: string,
      orgId: string,
      patch: Partial<{ name: string; color: string }>
    ): Promise<LabelRecord | null>;
    deleteByIdAndOrg(id: string, orgId: string): Promise<boolean>;
  };

  tasks: {
    findByOrg(orgId: string): Promise<TaskRecord[]>;
    findByProject(projectId: string, orgId: string): Promise<TaskRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<TaskRecord | null>;
    findUpcomingForReminders(now: Date, horizon: Date): Promise<TaskRecord[]>;
    claimDeadlineReminder(taskId: string, now: Date): Promise<boolean>;
    countActiveAll(): Promise<number>;
    create(data: {
      organizationId: string;
      projectId: string;
      identifier: string;
      title: string;
      description?: string | null;
      status: string;
      priority: Priority;
      order: number;
      assigneeId?: string | null;
      reporterId: string;
      startDate?: Date | null;
      dueDate?: Date | null;
      estimatedHours?: number | null;
      labelIds: string[];
      completedAt?: Date | null;
    }): Promise<TaskRecord>;
    updateById(
      id: string,
      patch: Partial<{
        title: string;
        description: string | null;
        status: string;
        priority: Priority;
        order: number;
        assigneeId: string | null;
        startDate: Date | null;
        dueDate: Date | null;
        estimatedHours: number | null;
        labelIds: string[];
        completedAt: Date | null;
        deadlineReminderSentAt: Date | null;
        deletedAt: Date | null;
      }>
    ): Promise<TaskRecord | null>;
    softDeleteByProject(projectId: string, deletedAt: Date): Promise<void>;
  };

  checklists: {
    findByOrg(orgId: string): Promise<TaskChecklistRecord[]>;
    findByTask(taskId: string): Promise<TaskChecklistRecord[]>;
    findByIdAndTask(id: string, taskId: string, orgId: string): Promise<TaskChecklistRecord | null>;
    create(data: {
      organizationId: string;
      projectId: string;
      taskId: string;
      title: string;
      items: Array<{
        text: string;
        completed: boolean;
        completedAt: Date | null;
        completedBy: string | null;
        order: number;
      }>;
    }): Promise<TaskChecklistRecord>;
    addItem(
      checklistId: string,
      item: { text: string; order: number }
    ): Promise<TaskChecklistRecord | null>;
    updateItem(
      checklistId: string,
      itemId: string,
      patch: Partial<{
        text: string;
        completed: boolean;
        completedAt: Date | null;
        completedBy: string | null;
      }>
    ): Promise<TaskChecklistRecord | null>;
    deleteItem(checklistId: string, itemId: string): Promise<TaskChecklistRecord | null>;
  };

  comments: {
    findByOrg(orgId: string): Promise<TaskCommentRecord[]>;
    findByTask(taskId: string): Promise<TaskCommentRecord[]>;
    findByIdAndOrg(id: string, orgId: string): Promise<TaskCommentRecord | null>;
    create(data: {
      organizationId: string;
      projectId: string;
      taskId: string;
      authorId: string;
      parentId: string | null;
      body: string;
      mentions: string[];
    }): Promise<TaskCommentRecord>;
    updateById(
      id: string,
      patch: Partial<{
        body: string;
        mentions: string[];
        editedAt: Date | null;
        deletedAt: Date | null;
      }>
    ): Promise<TaskCommentRecord | null>;
  };

  attachments: {
    findByOrg(orgId: string): Promise<AttachmentRecord[]>;
    findById(id: string): Promise<AttachmentRecord | null>;
    create(data: {
      organizationId: string;
      projectId: string;
      taskId: string | null;
      commentId: string | null;
      uploadedBy: string;
      originalName: string;
      mimeType: string;
      sizeBytes: number;
      storageProvider: 'local' | 's3' | 'cloudinary' | 'firebase';
      storageKey: string;
      url: string | null;
    }): Promise<AttachmentRecord>;
    softDeleteById(id: string): Promise<void>;
  };

  notifications: {
    findByRecipientInOrg(
      orgId: string,
      recipientId: string,
      unreadOnly?: boolean
    ): Promise<NotificationRecord[]>;
    countUnread(orgId: string, recipientId: string): Promise<number>;
    create(data: {
      organizationId: string;
      recipientId: string;
      actorId: string | null;
      type: NotificationType;
      title: string;
      description: string;
      entityType: 'project' | 'task' | 'comment' | 'invitation' | 'team';
      entityId: string;
      actionUrl: string | null;
    }): Promise<NotificationRecord>;
    markRead(id: string, recipientId: string, orgId: string): Promise<NotificationRecord | null>;
    markAllRead(orgId: string, recipientId: string): Promise<void>;
    deleteById(id: string, recipientId: string, orgId: string): Promise<boolean>;
  };

  activityLogs: {
    findByOrg(orgId: string, limit?: number): Promise<ActivityLogRecord[]>;
    create(data: {
      organizationId: string;
      projectId: string | null;
      taskId: string | null;
      teamId: string | null;
      actorId: string | null;
      actionType: ActivityActionType;
      entityType: string;
      entityId: string;
      previousValue: unknown;
      newValue: unknown;
      metadata: Record<string, unknown> | null;
    }): Promise<ActivityLogRecord>;
  };
}
