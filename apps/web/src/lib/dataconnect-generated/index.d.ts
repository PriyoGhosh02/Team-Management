import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export enum AttachmentStorageProvider {
  LOCAL = "LOCAL",
  S3 = "S3",
  CLOUDINARY = "CLOUDINARY",
  FIREBASE = "FIREBASE",
};

export enum InvitationStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REVOKED = "REVOKED",
  EXPIRED = "EXPIRED",
};

export enum MemberStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
};

export enum NotificationEntityType {
  PROJECT = "PROJECT",
  TASK = "TASK",
  COMMENT = "COMMENT",
  INVITATION = "INVITATION",
  TEAM = "TEAM",
};

export enum NotificationType {
  TASK_ASSIGNED = "TASK_ASSIGNED",
  DEADLINE_CHANGED = "DEADLINE_CHANGED",
  COMMENT_MENTIONED = "COMMENT_MENTIONED",
  PROJECT_INVITATION = "PROJECT_INVITATION",
  TASK_STATUS_CHANGED = "TASK_STATUS_CHANGED",
  PROJECT_ASSIGNED_TO_TEAM = "PROJECT_ASSIGNED_TO_TEAM",
  DEADLINE_APPROACHING = "DEADLINE_APPROACHING",
};

export enum OrgRole {
  ORG_OWNER = "ORG_OWNER",
  ORG_ADMIN = "ORG_ADMIN",
  PROJECT_MANAGER = "PROJECT_MANAGER",
  TEAM_MEMBER = "TEAM_MEMBER",
  GUEST = "GUEST",
};

export enum PlatformRole {
  PLATFORM_SUPER_ADMIN = "PLATFORM_SUPER_ADMIN",
  USER = "USER",
};

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
};

export enum ProjectMemberRole {
  MANAGER = "MANAGER",
  MEMBER = "MEMBER",
  GUEST = "GUEST",
};

export enum ProjectStatus {
  PLANNING = "PLANNING",
  IN_PROGRESS = "IN_PROGRESS",
  ON_HOLD = "ON_HOLD",
  COMPLETED = "COMPLETED",
  ARCHIVED = "ARCHIVED",
};

export enum TeamMemberRole {
  LEADER = "LEADER",
  MEMBER = "MEMBER",
};



export interface ActivityLog_Key {
  id: UUIDString;
  __typename?: 'ActivityLog_Key';
}

export interface AddTaskLabelData {
  taskLabel_upsert: TaskLabel_Key;
}

export interface AddTaskLabelVariables {
  taskId: UUIDString;
  labelId: UUIDString;
}

export interface Attachment_Key {
  id: UUIDString;
  __typename?: 'Attachment_Key';
}

export interface ClaimTaskDeadlineReminderData {
  task_updateMany: number;
}

export interface ClaimTaskDeadlineReminderVariables {
  id: UUIDString;
  now: TimestampString;
}

export interface ClearTeamFromProjectsData {
  project_updateMany: number;
}

export interface ClearTeamFromProjectsVariables {
  organizationId: UUIDString;
  teamId: UUIDString;
}

export interface CountActiveUsersData {
  users: ({
    id: UUIDString;
  } & User_Key)[];
}

export interface CountAllProjectsData {
  projects: ({
    id: UUIDString;
  } & Project_Key)[];
}

export interface CountAllTasksData {
  tasks: ({
    id: UUIDString;
  } & Task_Key)[];
}

export interface CreateActivityLogData {
  activityLog_insert: ActivityLog_Key;
}

export interface CreateActivityLogVariables {
  organizationId: UUIDString;
  projectId?: UUIDString | null;
  taskId?: UUIDString | null;
  teamId?: UUIDString | null;
  actorId?: UUIDString | null;
  actionType: string;
  entityType: string;
  entityId: string;
  previousValue?: unknown | null;
  newValue?: unknown | null;
  metadata?: unknown | null;
}

export interface CreateAttachmentData {
  attachment_insert: Attachment_Key;
}

export interface CreateAttachmentVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId?: UUIDString | null;
  commentId?: UUIDString | null;
  uploadedById: UUIDString;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageProvider: AttachmentStorageProvider;
  storageKey: string;
  url?: string | null;
}

export interface CreateInvitationData {
  invitation_insert: Invitation_Key;
}

export interface CreateInvitationVariables {
  organizationId: UUIDString;
  email: string;
  role: OrgRole;
  projectIds?: UUIDString[] | null;
  tokenHash: string;
  invitedById: UUIDString;
  expiresAt: TimestampString;
}

export interface CreateLabelData {
  label_insert: Label_Key;
}

export interface CreateLabelVariables {
  organizationId: UUIDString;
  projectId?: UUIDString | null;
  name: string;
  color: string;
}

export interface CreateNotificationData {
  notification_insert: Notification_Key;
}

export interface CreateNotificationVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
  actorId?: UUIDString | null;
  type: NotificationType;
  title: string;
  description: string;
  entityType: NotificationEntityType;
  entityId: string;
  actionUrl?: string | null;
}

export interface CreateOrganizationData {
  organization_insert: Organization_Key;
}

export interface CreateOrganizationMemberData {
  organizationMember_insert: OrganizationMember_Key;
}

export interface CreateOrganizationMemberVariables {
  organizationId: UUIDString;
  userId: UUIDString;
  role: OrgRole;
  status: MemberStatus;
  invitedById?: UUIDString | null;
}

export interface CreateOrganizationVariables {
  id: UUIDString;
  name: string;
  slug: string;
  description?: string | null;
  ownerId: UUIDString;
  settings: unknown;
}

export interface CreateOrganizationWithOwnerData {
  organization_insert: Organization_Key;
  organizationMember_insert: OrganizationMember_Key;
}

export interface CreateOrganizationWithOwnerVariables {
  orgId: UUIDString;
  name: string;
  slug: string;
  description?: string | null;
  ownerId: UUIDString;
  settings: unknown;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectMemberData {
  projectMember_insert: ProjectMember_Key;
}

export interface CreateProjectMemberVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  userId: UUIDString;
  role: ProjectMemberRole;
  addedById?: UUIDString | null;
}

export interface CreateProjectVariables {
  id: UUIDString;
  organizationId: UUIDString;
  name: string;
  key: string;
  description?: string | null;
  status: ProjectStatus;
  priority: Priority;
  startDate?: TimestampString | null;
  deadline?: TimestampString | null;
  managerId?: UUIDString | null;
  teamId?: UUIDString | null;
  color: string;
  isPrivate: boolean;
}

export interface CreateRefreshTokenData {
  refreshToken_insert: RefreshToken_Key;
}

export interface CreateRefreshTokenVariables {
  userId: UUIDString;
  familyId: string;
  tokenHash: string;
  expiresAt: TimestampString;
  userAgent?: string | null;
  ipAddress?: string | null;
}

export interface CreateTaskChecklistData {
  taskChecklist_insert: TaskChecklist_Key;
}

export interface CreateTaskChecklistItemData {
  taskChecklistItem_insert: TaskChecklistItem_Key;
}

export interface CreateTaskChecklistItemVariables {
  checklistId: UUIDString;
  text: string;
  completed: boolean;
  completedAt?: TimestampString | null;
  completedById?: UUIDString | null;
  order: number;
}

export interface CreateTaskChecklistVariables {
  id: UUIDString;
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId: UUIDString;
  title: string;
}

export interface CreateTaskCommentData {
  taskComment_insert: TaskComment_Key;
}

export interface CreateTaskCommentVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId: UUIDString;
  authorId: UUIDString;
  parentId?: UUIDString | null;
  body: string;
  mentionUserIds?: UUIDString[] | null;
}

export interface CreateTaskData {
  task_insert: Task_Key;
}

export interface CreateTaskVariables {
  id: UUIDString;
  organizationId: UUIDString;
  projectId: UUIDString;
  identifier: string;
  title: string;
  description?: string | null;
  status: string;
  priority: Priority;
  order: number;
  assigneeId?: UUIDString | null;
  reporterId: UUIDString;
  startDate?: TimestampString | null;
  dueDate?: TimestampString | null;
  estimatedHours?: number | null;
  completedAt?: TimestampString | null;
}

export interface CreateTeamData {
  team_insert: Team_Key;
}

export interface CreateTeamMemberData {
  teamMember_insert: TeamMember_Key;
}

export interface CreateTeamMemberVariables {
  organizationId: UUIDString;
  teamId: UUIDString;
  userId: UUIDString;
  role: TeamMemberRole;
}

export interface CreateTeamVariables {
  id: UUIDString;
  organizationId: UUIDString;
  name: string;
  description?: string | null;
  color: string;
  leaderId?: UUIDString | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  name: string;
  email: string;
  passwordHash: string;
  platformRole: PlatformRole;
  isEmailVerified: boolean;
  emailVerificationTokenHash?: string | null;
  emailVerificationExpiresAt?: TimestampString | null;
  notificationPreferences: unknown;
  lastLoginAt?: TimestampString | null;
}

export interface DeleteLabelData {
  label_delete?: Label_Key | null;
}

export interface DeleteLabelVariables {
  id: UUIDString;
}

export interface DeleteNotificationData {
  notification_delete?: Notification_Key | null;
}

export interface DeleteNotificationVariables {
  id: UUIDString;
}

export interface DeleteOrganizationMemberData {
  organizationMember_delete?: OrganizationMember_Key | null;
}

export interface DeleteOrganizationMemberVariables {
  id: UUIDString;
}

export interface DeleteProjectMemberByProjectAndUserData {
  projectMember_deleteMany: number;
}

export interface DeleteProjectMemberByProjectAndUserVariables {
  projectId: UUIDString;
  userId: UUIDString;
}

export interface DeleteProjectMembersByOrgAndUserData {
  projectMember_deleteMany: number;
}

export interface DeleteProjectMembersByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}

export interface DeleteTaskChecklistItemData {
  taskChecklistItem_delete?: TaskChecklistItem_Key | null;
}

export interface DeleteTaskChecklistItemVariables {
  id: UUIDString;
}

export interface DeleteTeamMemberByTeamAndUserData {
  teamMember_deleteMany: number;
}

export interface DeleteTeamMemberByTeamAndUserVariables {
  teamId: UUIDString;
  userId: UUIDString;
}

export interface DeleteTeamMembersByOrgAndUserData {
  teamMember_deleteMany: number;
}

export interface DeleteTeamMembersByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}

export interface DeleteTeamMembersByTeamData {
  teamMember_deleteMany: number;
}

export interface DeleteTeamMembersByTeamVariables {
  teamId: UUIDString;
}

export interface GetAttachmentByIdData {
  attachment?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId?: UUIDString | null;
    commentId?: UUIDString | null;
    uploadedById: UUIDString;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    storageProvider: AttachmentStorageProvider;
    storageKey: string;
    url?: string | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Attachment_Key;
}

export interface GetAttachmentByIdVariables {
  id: UUIDString;
}

export interface GetInvitationByIdData {
  invitation?: {
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key;
}

export interface GetInvitationByIdVariables {
  id: UUIDString;
}

export interface GetInvitationByTokenHashData {
  invitations: ({
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key)[];
}

export interface GetInvitationByTokenHashVariables {
  tokenHash: string;
}

export interface GetLabelByIdData {
  label?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key;
}

export interface GetLabelByIdVariables {
  id: UUIDString;
}

export interface GetNotificationByIdData {
  notification?: {
    id: UUIDString;
    organizationId: UUIDString;
    recipientId: UUIDString;
    actorId?: UUIDString | null;
    type: NotificationType;
    title: string;
    description: string;
    entityType: NotificationEntityType;
    entityId: string;
    actionUrl?: string | null;
    isRead: boolean;
    readAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Notification_Key;
}

export interface GetNotificationByIdVariables {
  id: UUIDString;
}

export interface GetOrganizationByIdData {
  organization?: {
    id: UUIDString;
    name: string;
    slug: string;
    description?: string | null;
    logoUrl?: string | null;
    logoStorageKey?: string | null;
    ownerId: UUIDString;
    settings: unknown;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Organization_Key;
}

export interface GetOrganizationByIdVariables {
  id: UUIDString;
}

export interface GetOrganizationBySlugData {
  organizations: ({
    id: UUIDString;
    slug: string;
  } & Organization_Key)[];
}

export interface GetOrganizationBySlugVariables {
  slug: string;
}

export interface GetOrganizationMemberByIdData {
  organizationMember?: {
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key;
}

export interface GetOrganizationMemberByIdVariables {
  id: UUIDString;
}

export interface GetOrganizationMemberByOrgAndUserData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key)[];
}

export interface GetOrganizationMemberByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}

export interface GetPendingInvitationData {
  invitations: ({
    id: UUIDString;
  } & Invitation_Key)[];
}

export interface GetPendingInvitationVariables {
  organizationId: UUIDString;
  email: string;
}

export interface GetProjectByIdData {
  project?: {
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key;
}

export interface GetProjectByIdVariables {
  id: UUIDString;
}

export interface GetProjectByKeyData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}

export interface GetProjectByKeyVariables {
  organizationId: UUIDString;
  key: string;
}

export interface GetRefreshTokenByHashData {
  refreshTokens: ({
    id: UUIDString;
    userId: UUIDString;
    familyId: string;
    tokenHash: string;
    expiresAt: TimestampString;
    revokedAt?: TimestampString | null;
    replacedByHash?: string | null;
    userAgent?: string | null;
    ipAddress?: string | null;
    createdAt: TimestampString;
  } & RefreshToken_Key)[];
}

export interface GetRefreshTokenByHashVariables {
  tokenHash: string;
}

export interface GetTaskByIdData {
  task?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key;
}

export interface GetTaskByIdVariables {
  id: UUIDString;
}

export interface GetTaskChecklistByIdData {
  taskChecklist?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key;
}

export interface GetTaskChecklistByIdVariables {
  id: UUIDString;
}

export interface GetTaskCommentByIdData {
  taskComment?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & TaskComment_Key;
}

export interface GetTaskCommentByIdVariables {
  id: UUIDString;
}

export interface GetTeamByIdData {
  team?: {
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key;
}

export interface GetTeamByIdVariables {
  id: UUIDString;
}

export interface GetTeamByOrgAndNameData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}

export interface GetTeamByOrgAndNameVariables {
  organizationId: UUIDString;
  name: string;
}

export interface GetUserByEmailData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationTokenHash?: string | null;
    emailVerificationExpiresAt?: TimestampString | null;
    passwordResetTokenHash?: string | null;
    passwordResetExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}

export interface GetUserByEmailVariables {
  email: string;
}

export interface GetUserByIdData {
  user?: {
    id: UUIDString;
    name: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationTokenHash?: string | null;
    emailVerificationExpiresAt?: TimestampString | null;
    passwordResetTokenHash?: string | null;
    passwordResetExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key;
}

export interface GetUserByIdVariables {
  id: UUIDString;
}

export interface GetUserByResetTokenData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    passwordResetExpiresAt?: TimestampString | null;
    createdAt: TimestampString;
  } & User_Key)[];
}

export interface GetUserByResetTokenVariables {
  tokenHash: string;
}

export interface GetUserByVerificationTokenData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    avatarUrl?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}

export interface GetUserByVerificationTokenVariables {
  tokenHash: string;
}

export interface IncrementProjectTaskCounterData {
  project_update?: Project_Key | null;
}

export interface IncrementProjectTaskCounterVariables {
  id: UUIDString;
}

export interface Invitation_Key {
  id: UUIDString;
  __typename?: 'Invitation_Key';
}

export interface Label_Key {
  id: UUIDString;
  __typename?: 'Label_Key';
}

export interface ListActiveOrganizationsData {
  organizations: ({
    id: UUIDString;
    name: string;
    slug: string;
    description?: string | null;
    logoUrl?: string | null;
    ownerId: UUIDString;
    settings: unknown;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Organization_Key)[];
}

export interface ListActiveRefreshTokensByUserData {
  refreshTokens: ({
    id: UUIDString;
    userId: UUIDString;
    familyId: string;
    expiresAt: TimestampString;
    userAgent?: string | null;
    ipAddress?: string | null;
    createdAt: TimestampString;
  } & RefreshToken_Key)[];
}

export interface ListActiveRefreshTokensByUserVariables {
  userId: UUIDString;
}

export interface ListActivityLogsByOrgData {
  activityLogs: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    taskId?: UUIDString | null;
    teamId?: UUIDString | null;
    actorId?: UUIDString | null;
    actionType: string;
    entityType: string;
    entityId: string;
    previousValue?: unknown | null;
    newValue?: unknown | null;
    metadata?: unknown | null;
    createdAt: TimestampString;
  } & ActivityLog_Key)[];
}

export interface ListActivityLogsByOrgVariables {
  organizationId: UUIDString;
  limit?: number | null;
}

export interface ListAttachmentsByOrgData {
  attachments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId?: UUIDString | null;
    commentId?: UUIDString | null;
    uploadedById: UUIDString;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    storageProvider: AttachmentStorageProvider;
    storageKey: string;
    url?: string | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Attachment_Key)[];
}

export interface ListAttachmentsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListInvitationsByOrgData {
  invitations: ({
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key)[];
}

export interface ListInvitationsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListLabelsByIdsData {
  labels: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key)[];
}

export interface ListLabelsByIdsVariables {
  ids: UUIDString[];
}

export interface ListLabelsByOrgData {
  labels: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key)[];
}

export interface ListLabelsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListNotificationsData {
  notifications: ({
    id: UUIDString;
    organizationId: UUIDString;
    recipientId: UUIDString;
    actorId?: UUIDString | null;
    type: NotificationType;
    title: string;
    description: string;
    entityType: NotificationEntityType;
    entityId: string;
    actionUrl?: string | null;
    isRead: boolean;
    readAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Notification_Key)[];
}

export interface ListNotificationsVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
}

export interface ListOrganizationMembersByOrgData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key)[];
}

export interface ListOrganizationMembersByOrgVariables {
  organizationId: UUIDString;
}

export interface ListOrganizationMembersByUserData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    organization: {
      id: UUIDString;
      name: string;
      slug: string;
      description?: string | null;
      logoUrl?: string | null;
      ownerId: UUIDString;
      settings: unknown;
      deletedAt?: TimestampString | null;
      createdAt: TimestampString;
      updatedAt: TimestampString;
    } & Organization_Key;
  } & OrganizationMember_Key)[];
}

export interface ListOrganizationMembersByUserVariables {
  userId: UUIDString;
}

export interface ListProjectMembersByOrgData {
  projectMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    userId: UUIDString;
    role: ProjectMemberRole;
    addedById?: UUIDString | null;
    createdAt: TimestampString;
  } & ProjectMember_Key)[];
}

export interface ListProjectMembersByOrgVariables {
  organizationId: UUIDString;
}

export interface ListProjectMembersByProjectData {
  projectMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    userId: UUIDString;
    role: ProjectMemberRole;
    addedById?: UUIDString | null;
    createdAt: TimestampString;
  } & ProjectMember_Key)[];
}

export interface ListProjectMembersByProjectVariables {
  projectId: UUIDString;
}

export interface ListProjectsByIdsData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}

export interface ListProjectsByIdsVariables {
  ids: UUIDString[];
}

export interface ListProjectsByOrgData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}

export interface ListProjectsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListTaskChecklistsByOrgData {
  taskChecklists: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key)[];
}

export interface ListTaskChecklistsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListTaskChecklistsByTaskData {
  taskChecklists: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key)[];
}

export interface ListTaskChecklistsByTaskVariables {
  taskId: UUIDString;
}

export interface ListTaskCommentsByOrgData {
  taskComments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & TaskComment_Key)[];
}

export interface ListTaskCommentsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListTaskCommentsByTaskData {
  taskComments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & TaskComment_Key)[];
}

export interface ListTaskCommentsByTaskVariables {
  taskId: UUIDString;
}

export interface ListTasksByOrgData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key)[];
}

export interface ListTasksByOrgVariables {
  organizationId: UUIDString;
}

export interface ListTasksByProjectData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key)[];
}

export interface ListTasksByProjectVariables {
  projectId: UUIDString;
  organizationId: UUIDString;
}

export interface ListTeamMembersByOrgData {
  teamMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    teamId: UUIDString;
    userId: UUIDString;
    role: TeamMemberRole;
    joinedAt: TimestampString;
  } & TeamMember_Key)[];
}

export interface ListTeamMembersByOrgVariables {
  organizationId: UUIDString;
}

export interface ListTeamMembersByTeamData {
  teamMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    teamId: UUIDString;
    userId: UUIDString;
    role: TeamMemberRole;
    joinedAt: TimestampString;
  } & TeamMember_Key)[];
}

export interface ListTeamMembersByTeamVariables {
  teamId: UUIDString;
}

export interface ListTeamsByIdsData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}

export interface ListTeamsByIdsVariables {
  ids: UUIDString[];
}

export interface ListTeamsByOrgData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}

export interface ListTeamsByOrgVariables {
  organizationId: UUIDString;
}

export interface ListUpcomingTasksData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    status: string;
    assigneeId?: UUIDString | null;
    dueDate?: TimestampString | null;
  } & Task_Key)[];
}

export interface ListUpcomingTasksVariables {
  now: TimestampString;
  horizon: TimestampString;
}

export interface ListUsersByIdsData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}

export interface ListUsersByIdsVariables {
  ids: UUIDString[];
}

export interface MarkAllNotificationsReadData {
  notification_updateMany: number;
}

export interface MarkAllNotificationsReadVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
  readAt: TimestampString;
}

export interface MarkNotificationReadData {
  notification_update?: Notification_Key | null;
}

export interface MarkNotificationReadVariables {
  id: UUIDString;
  readAt: TimestampString;
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface OrganizationMember_Key {
  id: UUIDString;
  __typename?: 'OrganizationMember_Key';
}

export interface Organization_Key {
  id: UUIDString;
  __typename?: 'Organization_Key';
}

export interface ProjectMember_Key {
  id: UUIDString;
  __typename?: 'ProjectMember_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface RefreshToken_Key {
  id: UUIDString;
  __typename?: 'RefreshToken_Key';
}

export interface RemoveTaskLabelsByTaskData {
  taskLabel_deleteMany: number;
}

export interface RemoveTaskLabelsByTaskVariables {
  taskId: UUIDString;
}

export interface RevokeAllUserRefreshTokensData {
  refreshToken_updateMany: number;
}

export interface RevokeAllUserRefreshTokensVariables {
  userId: UUIDString;
  revokedAt: TimestampString;
}

export interface RevokeOtherUserRefreshTokensData {
  refreshToken_updateMany: number;
}

export interface RevokeOtherUserRefreshTokensVariables {
  userId: UUIDString;
  keepId: UUIDString;
  revokedAt: TimestampString;
}

export interface RevokeRefreshTokenByHashData {
  refreshToken_updateMany: number;
}

export interface RevokeRefreshTokenByHashVariables {
  tokenHash: string;
  revokedAt: TimestampString;
}

export interface RevokeRefreshTokenData {
  refreshToken_update?: RefreshToken_Key | null;
}

export interface RevokeRefreshTokenFamilyData {
  refreshToken_updateMany: number;
}

export interface RevokeRefreshTokenFamilyVariables {
  familyId: string;
  revokedAt: TimestampString;
}

export interface RevokeRefreshTokenIfActiveData {
  refreshToken_updateMany: number;
}

export interface RevokeRefreshTokenIfActiveVariables {
  id: UUIDString;
  revokedAt: TimestampString;
  replacedByHash: string;
}

export interface RevokeRefreshTokenVariables {
  id: UUIDString;
  revokedAt: TimestampString;
  replacedByHash?: string | null;
}

export interface SoftDeleteAttachmentData {
  attachment_update?: Attachment_Key | null;
}

export interface SoftDeleteAttachmentVariables {
  id: UUIDString;
  deletedAt: TimestampString;
}

export interface SoftDeleteTasksByProjectData {
  task_updateMany: number;
}

export interface SoftDeleteTasksByProjectVariables {
  projectId: UUIDString;
  deletedAt: TimestampString;
}

export interface TaskChecklistItem_Key {
  id: UUIDString;
  __typename?: 'TaskChecklistItem_Key';
}

export interface TaskChecklist_Key {
  id: UUIDString;
  __typename?: 'TaskChecklist_Key';
}

export interface TaskComment_Key {
  id: UUIDString;
  __typename?: 'TaskComment_Key';
}

export interface TaskLabel_Key {
  taskId: UUIDString;
  labelId: UUIDString;
  __typename?: 'TaskLabel_Key';
}

export interface Task_Key {
  id: UUIDString;
  __typename?: 'Task_Key';
}

export interface TeamMember_Key {
  id: UUIDString;
  __typename?: 'TeamMember_Key';
}

export interface Team_Key {
  id: UUIDString;
  __typename?: 'Team_Key';
}

export interface UpdateInvitationData {
  invitation_update?: Invitation_Key | null;
}

export interface UpdateInvitationVariables {
  id: UUIDString;
  tokenHash?: string | null;
  expiresAt?: TimestampString | null;
  status?: InvitationStatus | null;
  acceptedAt?: TimestampString | null;
}

export interface UpdateLabelData {
  label_update?: Label_Key | null;
}

export interface UpdateLabelVariables {
  id: UUIDString;
  name?: string | null;
  color?: string | null;
}

export interface UpdateOrganizationData {
  organization_update?: Organization_Key | null;
}

export interface UpdateOrganizationMemberData {
  organizationMember_update?: OrganizationMember_Key | null;
}

export interface UpdateOrganizationMemberVariables {
  id: UUIDString;
  role?: OrgRole | null;
  status?: MemberStatus | null;
}

export interface UpdateOrganizationVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  logoUrl?: string | null;
  logoStorageKey?: string | null;
  settings?: unknown | null;
  deletedAt?: TimestampString | null;
}

export interface UpdateProjectData {
  project_update?: Project_Key | null;
}

export interface UpdateProjectMemberData {
  projectMember_update?: ProjectMember_Key | null;
}

export interface UpdateProjectMemberVariables {
  id: UUIDString;
  role: ProjectMemberRole;
}

export interface UpdateProjectVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  status?: ProjectStatus | null;
  priority?: Priority | null;
  startDate?: TimestampString | null;
  deadline?: TimestampString | null;
  managerId?: UUIDString | null;
  teamId?: UUIDString | null;
  color?: string | null;
  isPrivate?: boolean | null;
  deletedAt?: TimestampString | null;
}

export interface UpdateTaskChecklistItemData {
  taskChecklistItem_update?: TaskChecklistItem_Key | null;
}

export interface UpdateTaskChecklistItemVariables {
  id: UUIDString;
  text?: string | null;
  completed?: boolean | null;
  completedAt?: TimestampString | null;
  completedById?: UUIDString | null;
}

export interface UpdateTaskCommentData {
  taskComment_update?: TaskComment_Key | null;
}

export interface UpdateTaskCommentVariables {
  id: UUIDString;
  body?: string | null;
  mentionUserIds?: UUIDString[] | null;
  editedAt?: TimestampString | null;
  deletedAt?: TimestampString | null;
}

export interface UpdateTaskData {
  task_update?: Task_Key | null;
}

export interface UpdateTaskVariables {
  id: UUIDString;
  title?: string | null;
  description?: string | null;
  status?: string | null;
  priority?: Priority | null;
  order?: number | null;
  assigneeId?: UUIDString | null;
  startDate?: TimestampString | null;
  dueDate?: TimestampString | null;
  estimatedHours?: number | null;
  completedAt?: TimestampString | null;
  deadlineReminderSentAt?: TimestampString | null;
  deletedAt?: TimestampString | null;
}

export interface UpdateTeamData {
  team_update?: Team_Key | null;
}

export interface UpdateTeamMemberData {
  teamMember_update?: TeamMember_Key | null;
}

export interface UpdateTeamMemberVariables {
  id: UUIDString;
  role: TeamMemberRole;
}

export interface UpdateTeamVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  color?: string | null;
  leaderId?: UUIDString | null;
  deletedAt?: TimestampString | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  id: UUIDString;
  name?: string | null;
  passwordHash?: string | null;
  avatarUrl?: string | null;
  avatarStorageKey?: string | null;
  jobTitle?: string | null;
  bio?: string | null;
  isEmailVerified?: boolean | null;
  emailVerificationTokenHash?: string | null;
  emailVerificationExpiresAt?: TimestampString | null;
  passwordResetTokenHash?: string | null;
  passwordResetExpiresAt?: TimestampString | null;
  notificationPreferences?: unknown | null;
  lastLoginAt?: TimestampString | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface CreateRefreshTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRefreshTokenVariables): MutationRef<CreateRefreshTokenData, CreateRefreshTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateRefreshTokenVariables): MutationRef<CreateRefreshTokenData, CreateRefreshTokenVariables>;
  operationName: string;
}
export const createRefreshTokenRef: CreateRefreshTokenRef;

export function createRefreshToken(vars: CreateRefreshTokenVariables): MutationPromise<CreateRefreshTokenData, CreateRefreshTokenVariables>;
export function createRefreshToken(dc: DataConnect, vars: CreateRefreshTokenVariables): MutationPromise<CreateRefreshTokenData, CreateRefreshTokenVariables>;

interface RevokeRefreshTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenVariables): MutationRef<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeRefreshTokenVariables): MutationRef<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;
  operationName: string;
}
export const revokeRefreshTokenRef: RevokeRefreshTokenRef;

export function revokeRefreshToken(vars: RevokeRefreshTokenVariables): MutationPromise<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;
export function revokeRefreshToken(dc: DataConnect, vars: RevokeRefreshTokenVariables): MutationPromise<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;

interface RevokeRefreshTokenIfActiveRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenIfActiveVariables): MutationRef<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeRefreshTokenIfActiveVariables): MutationRef<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;
  operationName: string;
}
export const revokeRefreshTokenIfActiveRef: RevokeRefreshTokenIfActiveRef;

export function revokeRefreshTokenIfActive(vars: RevokeRefreshTokenIfActiveVariables): MutationPromise<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;
export function revokeRefreshTokenIfActive(dc: DataConnect, vars: RevokeRefreshTokenIfActiveVariables): MutationPromise<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;

interface RevokeRefreshTokenFamilyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenFamilyVariables): MutationRef<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeRefreshTokenFamilyVariables): MutationRef<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;
  operationName: string;
}
export const revokeRefreshTokenFamilyRef: RevokeRefreshTokenFamilyRef;

export function revokeRefreshTokenFamily(vars: RevokeRefreshTokenFamilyVariables): MutationPromise<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;
export function revokeRefreshTokenFamily(dc: DataConnect, vars: RevokeRefreshTokenFamilyVariables): MutationPromise<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;

interface RevokeRefreshTokenByHashRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenByHashVariables): MutationRef<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeRefreshTokenByHashVariables): MutationRef<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;
  operationName: string;
}
export const revokeRefreshTokenByHashRef: RevokeRefreshTokenByHashRef;

export function revokeRefreshTokenByHash(vars: RevokeRefreshTokenByHashVariables): MutationPromise<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;
export function revokeRefreshTokenByHash(dc: DataConnect, vars: RevokeRefreshTokenByHashVariables): MutationPromise<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;

interface RevokeAllUserRefreshTokensRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeAllUserRefreshTokensVariables): MutationRef<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeAllUserRefreshTokensVariables): MutationRef<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;
  operationName: string;
}
export const revokeAllUserRefreshTokensRef: RevokeAllUserRefreshTokensRef;

export function revokeAllUserRefreshTokens(vars: RevokeAllUserRefreshTokensVariables): MutationPromise<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;
export function revokeAllUserRefreshTokens(dc: DataConnect, vars: RevokeAllUserRefreshTokensVariables): MutationPromise<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;

interface RevokeOtherUserRefreshTokensRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeOtherUserRefreshTokensVariables): MutationRef<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RevokeOtherUserRefreshTokensVariables): MutationRef<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;
  operationName: string;
}
export const revokeOtherUserRefreshTokensRef: RevokeOtherUserRefreshTokensRef;

export function revokeOtherUserRefreshTokens(vars: RevokeOtherUserRefreshTokensVariables): MutationPromise<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;
export function revokeOtherUserRefreshTokens(dc: DataConnect, vars: RevokeOtherUserRefreshTokensVariables): MutationPromise<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;

interface CreateOrganizationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
  operationName: string;
}
export const createOrganizationRef: CreateOrganizationRef;

export function createOrganization(vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;
export function createOrganization(dc: DataConnect, vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateOrganizationWithOwnerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationWithOwnerVariables): MutationRef<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrganizationWithOwnerVariables): MutationRef<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;
  operationName: string;
}
export const createOrganizationWithOwnerRef: CreateOrganizationWithOwnerRef;

export function createOrganizationWithOwner(vars: CreateOrganizationWithOwnerVariables): MutationPromise<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;
export function createOrganizationWithOwner(dc: DataConnect, vars: CreateOrganizationWithOwnerVariables): MutationPromise<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;

interface UpdateOrganizationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrganizationVariables): MutationRef<UpdateOrganizationData, UpdateOrganizationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOrganizationVariables): MutationRef<UpdateOrganizationData, UpdateOrganizationVariables>;
  operationName: string;
}
export const updateOrganizationRef: UpdateOrganizationRef;

export function updateOrganization(vars: UpdateOrganizationVariables): MutationPromise<UpdateOrganizationData, UpdateOrganizationVariables>;
export function updateOrganization(dc: DataConnect, vars: UpdateOrganizationVariables): MutationPromise<UpdateOrganizationData, UpdateOrganizationVariables>;

interface CreateOrganizationMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationMemberVariables): MutationRef<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrganizationMemberVariables): MutationRef<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;
  operationName: string;
}
export const createOrganizationMemberRef: CreateOrganizationMemberRef;

export function createOrganizationMember(vars: CreateOrganizationMemberVariables): MutationPromise<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;
export function createOrganizationMember(dc: DataConnect, vars: CreateOrganizationMemberVariables): MutationPromise<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;

interface UpdateOrganizationMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrganizationMemberVariables): MutationRef<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOrganizationMemberVariables): MutationRef<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;
  operationName: string;
}
export const updateOrganizationMemberRef: UpdateOrganizationMemberRef;

export function updateOrganizationMember(vars: UpdateOrganizationMemberVariables): MutationPromise<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;
export function updateOrganizationMember(dc: DataConnect, vars: UpdateOrganizationMemberVariables): MutationPromise<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;

interface DeleteOrganizationMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrganizationMemberVariables): MutationRef<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteOrganizationMemberVariables): MutationRef<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;
  operationName: string;
}
export const deleteOrganizationMemberRef: DeleteOrganizationMemberRef;

export function deleteOrganizationMember(vars: DeleteOrganizationMemberVariables): MutationPromise<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;
export function deleteOrganizationMember(dc: DataConnect, vars: DeleteOrganizationMemberVariables): MutationPromise<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;

interface CreateInvitationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvitationVariables): MutationRef<CreateInvitationData, CreateInvitationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateInvitationVariables): MutationRef<CreateInvitationData, CreateInvitationVariables>;
  operationName: string;
}
export const createInvitationRef: CreateInvitationRef;

export function createInvitation(vars: CreateInvitationVariables): MutationPromise<CreateInvitationData, CreateInvitationVariables>;
export function createInvitation(dc: DataConnect, vars: CreateInvitationVariables): MutationPromise<CreateInvitationData, CreateInvitationVariables>;

interface UpdateInvitationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInvitationVariables): MutationRef<UpdateInvitationData, UpdateInvitationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateInvitationVariables): MutationRef<UpdateInvitationData, UpdateInvitationVariables>;
  operationName: string;
}
export const updateInvitationRef: UpdateInvitationRef;

export function updateInvitation(vars: UpdateInvitationVariables): MutationPromise<UpdateInvitationData, UpdateInvitationVariables>;
export function updateInvitation(dc: DataConnect, vars: UpdateInvitationVariables): MutationPromise<UpdateInvitationData, UpdateInvitationVariables>;

interface CreateTeamRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeamVariables): MutationRef<CreateTeamData, CreateTeamVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTeamVariables): MutationRef<CreateTeamData, CreateTeamVariables>;
  operationName: string;
}
export const createTeamRef: CreateTeamRef;

export function createTeam(vars: CreateTeamVariables): MutationPromise<CreateTeamData, CreateTeamVariables>;
export function createTeam(dc: DataConnect, vars: CreateTeamVariables): MutationPromise<CreateTeamData, CreateTeamVariables>;

interface UpdateTeamRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTeamVariables): MutationRef<UpdateTeamData, UpdateTeamVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTeamVariables): MutationRef<UpdateTeamData, UpdateTeamVariables>;
  operationName: string;
}
export const updateTeamRef: UpdateTeamRef;

export function updateTeam(vars: UpdateTeamVariables): MutationPromise<UpdateTeamData, UpdateTeamVariables>;
export function updateTeam(dc: DataConnect, vars: UpdateTeamVariables): MutationPromise<UpdateTeamData, UpdateTeamVariables>;

interface CreateTeamMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeamMemberVariables): MutationRef<CreateTeamMemberData, CreateTeamMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTeamMemberVariables): MutationRef<CreateTeamMemberData, CreateTeamMemberVariables>;
  operationName: string;
}
export const createTeamMemberRef: CreateTeamMemberRef;

export function createTeamMember(vars: CreateTeamMemberVariables): MutationPromise<CreateTeamMemberData, CreateTeamMemberVariables>;
export function createTeamMember(dc: DataConnect, vars: CreateTeamMemberVariables): MutationPromise<CreateTeamMemberData, CreateTeamMemberVariables>;

interface UpdateTeamMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTeamMemberVariables): MutationRef<UpdateTeamMemberData, UpdateTeamMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTeamMemberVariables): MutationRef<UpdateTeamMemberData, UpdateTeamMemberVariables>;
  operationName: string;
}
export const updateTeamMemberRef: UpdateTeamMemberRef;

export function updateTeamMember(vars: UpdateTeamMemberVariables): MutationPromise<UpdateTeamMemberData, UpdateTeamMemberVariables>;
export function updateTeamMember(dc: DataConnect, vars: UpdateTeamMemberVariables): MutationPromise<UpdateTeamMemberData, UpdateTeamMemberVariables>;

interface DeleteTeamMemberByTeamAndUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMemberByTeamAndUserVariables): MutationRef<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTeamMemberByTeamAndUserVariables): MutationRef<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;
  operationName: string;
}
export const deleteTeamMemberByTeamAndUserRef: DeleteTeamMemberByTeamAndUserRef;

export function deleteTeamMemberByTeamAndUser(vars: DeleteTeamMemberByTeamAndUserVariables): MutationPromise<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;
export function deleteTeamMemberByTeamAndUser(dc: DataConnect, vars: DeleteTeamMemberByTeamAndUserVariables): MutationPromise<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;

interface DeleteTeamMembersByTeamRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMembersByTeamVariables): MutationRef<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTeamMembersByTeamVariables): MutationRef<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;
  operationName: string;
}
export const deleteTeamMembersByTeamRef: DeleteTeamMembersByTeamRef;

export function deleteTeamMembersByTeam(vars: DeleteTeamMembersByTeamVariables): MutationPromise<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;
export function deleteTeamMembersByTeam(dc: DataConnect, vars: DeleteTeamMembersByTeamVariables): MutationPromise<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;

interface DeleteTeamMembersByOrgAndUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMembersByOrgAndUserVariables): MutationRef<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTeamMembersByOrgAndUserVariables): MutationRef<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;
  operationName: string;
}
export const deleteTeamMembersByOrgAndUserRef: DeleteTeamMembersByOrgAndUserRef;

export function deleteTeamMembersByOrgAndUser(vars: DeleteTeamMembersByOrgAndUserVariables): MutationPromise<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;
export function deleteTeamMembersByOrgAndUser(dc: DataConnect, vars: DeleteTeamMembersByOrgAndUserVariables): MutationPromise<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface UpdateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
  operationName: string;
}
export const updateProjectRef: UpdateProjectRef;

export function updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface ClearTeamFromProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClearTeamFromProjectsVariables): MutationRef<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ClearTeamFromProjectsVariables): MutationRef<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;
  operationName: string;
}
export const clearTeamFromProjectsRef: ClearTeamFromProjectsRef;

export function clearTeamFromProjects(vars: ClearTeamFromProjectsVariables): MutationPromise<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;
export function clearTeamFromProjects(dc: DataConnect, vars: ClearTeamFromProjectsVariables): MutationPromise<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;

interface IncrementProjectTaskCounterRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: IncrementProjectTaskCounterVariables): MutationRef<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: IncrementProjectTaskCounterVariables): MutationRef<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;
  operationName: string;
}
export const incrementProjectTaskCounterRef: IncrementProjectTaskCounterRef;

export function incrementProjectTaskCounter(vars: IncrementProjectTaskCounterVariables): MutationPromise<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;
export function incrementProjectTaskCounter(dc: DataConnect, vars: IncrementProjectTaskCounterVariables): MutationPromise<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;

interface CreateProjectMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectMemberVariables): MutationRef<CreateProjectMemberData, CreateProjectMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectMemberVariables): MutationRef<CreateProjectMemberData, CreateProjectMemberVariables>;
  operationName: string;
}
export const createProjectMemberRef: CreateProjectMemberRef;

export function createProjectMember(vars: CreateProjectMemberVariables): MutationPromise<CreateProjectMemberData, CreateProjectMemberVariables>;
export function createProjectMember(dc: DataConnect, vars: CreateProjectMemberVariables): MutationPromise<CreateProjectMemberData, CreateProjectMemberVariables>;

interface UpdateProjectMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectMemberVariables): MutationRef<UpdateProjectMemberData, UpdateProjectMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateProjectMemberVariables): MutationRef<UpdateProjectMemberData, UpdateProjectMemberVariables>;
  operationName: string;
}
export const updateProjectMemberRef: UpdateProjectMemberRef;

export function updateProjectMember(vars: UpdateProjectMemberVariables): MutationPromise<UpdateProjectMemberData, UpdateProjectMemberVariables>;
export function updateProjectMember(dc: DataConnect, vars: UpdateProjectMemberVariables): MutationPromise<UpdateProjectMemberData, UpdateProjectMemberVariables>;

interface DeleteProjectMemberByProjectAndUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectMemberByProjectAndUserVariables): MutationRef<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProjectMemberByProjectAndUserVariables): MutationRef<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;
  operationName: string;
}
export const deleteProjectMemberByProjectAndUserRef: DeleteProjectMemberByProjectAndUserRef;

export function deleteProjectMemberByProjectAndUser(vars: DeleteProjectMemberByProjectAndUserVariables): MutationPromise<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;
export function deleteProjectMemberByProjectAndUser(dc: DataConnect, vars: DeleteProjectMemberByProjectAndUserVariables): MutationPromise<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;

interface DeleteProjectMembersByOrgAndUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectMembersByOrgAndUserVariables): MutationRef<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteProjectMembersByOrgAndUserVariables): MutationRef<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;
  operationName: string;
}
export const deleteProjectMembersByOrgAndUserRef: DeleteProjectMembersByOrgAndUserRef;

export function deleteProjectMembersByOrgAndUser(vars: DeleteProjectMembersByOrgAndUserVariables): MutationPromise<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;
export function deleteProjectMembersByOrgAndUser(dc: DataConnect, vars: DeleteProjectMembersByOrgAndUserVariables): MutationPromise<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;

interface CreateLabelRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLabelVariables): MutationRef<CreateLabelData, CreateLabelVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateLabelVariables): MutationRef<CreateLabelData, CreateLabelVariables>;
  operationName: string;
}
export const createLabelRef: CreateLabelRef;

export function createLabel(vars: CreateLabelVariables): MutationPromise<CreateLabelData, CreateLabelVariables>;
export function createLabel(dc: DataConnect, vars: CreateLabelVariables): MutationPromise<CreateLabelData, CreateLabelVariables>;

interface UpdateLabelRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLabelVariables): MutationRef<UpdateLabelData, UpdateLabelVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateLabelVariables): MutationRef<UpdateLabelData, UpdateLabelVariables>;
  operationName: string;
}
export const updateLabelRef: UpdateLabelRef;

export function updateLabel(vars: UpdateLabelVariables): MutationPromise<UpdateLabelData, UpdateLabelVariables>;
export function updateLabel(dc: DataConnect, vars: UpdateLabelVariables): MutationPromise<UpdateLabelData, UpdateLabelVariables>;

interface DeleteLabelRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteLabelVariables): MutationRef<DeleteLabelData, DeleteLabelVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteLabelVariables): MutationRef<DeleteLabelData, DeleteLabelVariables>;
  operationName: string;
}
export const deleteLabelRef: DeleteLabelRef;

export function deleteLabel(vars: DeleteLabelVariables): MutationPromise<DeleteLabelData, DeleteLabelVariables>;
export function deleteLabel(dc: DataConnect, vars: DeleteLabelVariables): MutationPromise<DeleteLabelData, DeleteLabelVariables>;

interface CreateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  operationName: string;
}
export const createTaskRef: CreateTaskRef;

export function createTask(vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;
export function createTask(dc: DataConnect, vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface UpdateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  operationName: string;
}
export const updateTaskRef: UpdateTaskRef;

export function updateTask(vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;
export function updateTask(dc: DataConnect, vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface SoftDeleteTasksByProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeleteTasksByProjectVariables): MutationRef<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SoftDeleteTasksByProjectVariables): MutationRef<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;
  operationName: string;
}
export const softDeleteTasksByProjectRef: SoftDeleteTasksByProjectRef;

export function softDeleteTasksByProject(vars: SoftDeleteTasksByProjectVariables): MutationPromise<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;
export function softDeleteTasksByProject(dc: DataConnect, vars: SoftDeleteTasksByProjectVariables): MutationPromise<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;

interface ClaimTaskDeadlineReminderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClaimTaskDeadlineReminderVariables): MutationRef<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ClaimTaskDeadlineReminderVariables): MutationRef<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;
  operationName: string;
}
export const claimTaskDeadlineReminderRef: ClaimTaskDeadlineReminderRef;

export function claimTaskDeadlineReminder(vars: ClaimTaskDeadlineReminderVariables): MutationPromise<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;
export function claimTaskDeadlineReminder(dc: DataConnect, vars: ClaimTaskDeadlineReminderVariables): MutationPromise<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;

interface AddTaskLabelRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddTaskLabelVariables): MutationRef<AddTaskLabelData, AddTaskLabelVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddTaskLabelVariables): MutationRef<AddTaskLabelData, AddTaskLabelVariables>;
  operationName: string;
}
export const addTaskLabelRef: AddTaskLabelRef;

export function addTaskLabel(vars: AddTaskLabelVariables): MutationPromise<AddTaskLabelData, AddTaskLabelVariables>;
export function addTaskLabel(dc: DataConnect, vars: AddTaskLabelVariables): MutationPromise<AddTaskLabelData, AddTaskLabelVariables>;

interface RemoveTaskLabelsByTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveTaskLabelsByTaskVariables): MutationRef<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RemoveTaskLabelsByTaskVariables): MutationRef<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;
  operationName: string;
}
export const removeTaskLabelsByTaskRef: RemoveTaskLabelsByTaskRef;

export function removeTaskLabelsByTask(vars: RemoveTaskLabelsByTaskVariables): MutationPromise<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;
export function removeTaskLabelsByTask(dc: DataConnect, vars: RemoveTaskLabelsByTaskVariables): MutationPromise<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;

interface CreateTaskChecklistRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskChecklistVariables): MutationRef<CreateTaskChecklistData, CreateTaskChecklistVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskChecklistVariables): MutationRef<CreateTaskChecklistData, CreateTaskChecklistVariables>;
  operationName: string;
}
export const createTaskChecklistRef: CreateTaskChecklistRef;

export function createTaskChecklist(vars: CreateTaskChecklistVariables): MutationPromise<CreateTaskChecklistData, CreateTaskChecklistVariables>;
export function createTaskChecklist(dc: DataConnect, vars: CreateTaskChecklistVariables): MutationPromise<CreateTaskChecklistData, CreateTaskChecklistVariables>;

interface CreateTaskChecklistItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskChecklistItemVariables): MutationRef<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskChecklistItemVariables): MutationRef<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;
  operationName: string;
}
export const createTaskChecklistItemRef: CreateTaskChecklistItemRef;

export function createTaskChecklistItem(vars: CreateTaskChecklistItemVariables): MutationPromise<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;
export function createTaskChecklistItem(dc: DataConnect, vars: CreateTaskChecklistItemVariables): MutationPromise<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;

interface UpdateTaskChecklistItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskChecklistItemVariables): MutationRef<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTaskChecklistItemVariables): MutationRef<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;
  operationName: string;
}
export const updateTaskChecklistItemRef: UpdateTaskChecklistItemRef;

export function updateTaskChecklistItem(vars: UpdateTaskChecklistItemVariables): MutationPromise<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;
export function updateTaskChecklistItem(dc: DataConnect, vars: UpdateTaskChecklistItemVariables): MutationPromise<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;

interface DeleteTaskChecklistItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTaskChecklistItemVariables): MutationRef<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTaskChecklistItemVariables): MutationRef<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;
  operationName: string;
}
export const deleteTaskChecklistItemRef: DeleteTaskChecklistItemRef;

export function deleteTaskChecklistItem(vars: DeleteTaskChecklistItemVariables): MutationPromise<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;
export function deleteTaskChecklistItem(dc: DataConnect, vars: DeleteTaskChecklistItemVariables): MutationPromise<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;

interface CreateTaskCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskCommentVariables): MutationRef<CreateTaskCommentData, CreateTaskCommentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskCommentVariables): MutationRef<CreateTaskCommentData, CreateTaskCommentVariables>;
  operationName: string;
}
export const createTaskCommentRef: CreateTaskCommentRef;

export function createTaskComment(vars: CreateTaskCommentVariables): MutationPromise<CreateTaskCommentData, CreateTaskCommentVariables>;
export function createTaskComment(dc: DataConnect, vars: CreateTaskCommentVariables): MutationPromise<CreateTaskCommentData, CreateTaskCommentVariables>;

interface UpdateTaskCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskCommentVariables): MutationRef<UpdateTaskCommentData, UpdateTaskCommentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTaskCommentVariables): MutationRef<UpdateTaskCommentData, UpdateTaskCommentVariables>;
  operationName: string;
}
export const updateTaskCommentRef: UpdateTaskCommentRef;

export function updateTaskComment(vars: UpdateTaskCommentVariables): MutationPromise<UpdateTaskCommentData, UpdateTaskCommentVariables>;
export function updateTaskComment(dc: DataConnect, vars: UpdateTaskCommentVariables): MutationPromise<UpdateTaskCommentData, UpdateTaskCommentVariables>;

interface CreateAttachmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAttachmentVariables): MutationRef<CreateAttachmentData, CreateAttachmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAttachmentVariables): MutationRef<CreateAttachmentData, CreateAttachmentVariables>;
  operationName: string;
}
export const createAttachmentRef: CreateAttachmentRef;

export function createAttachment(vars: CreateAttachmentVariables): MutationPromise<CreateAttachmentData, CreateAttachmentVariables>;
export function createAttachment(dc: DataConnect, vars: CreateAttachmentVariables): MutationPromise<CreateAttachmentData, CreateAttachmentVariables>;

interface SoftDeleteAttachmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeleteAttachmentVariables): MutationRef<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SoftDeleteAttachmentVariables): MutationRef<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;
  operationName: string;
}
export const softDeleteAttachmentRef: SoftDeleteAttachmentRef;

export function softDeleteAttachment(vars: SoftDeleteAttachmentVariables): MutationPromise<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;
export function softDeleteAttachment(dc: DataConnect, vars: SoftDeleteAttachmentVariables): MutationPromise<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;

interface CreateNotificationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  operationName: string;
}
export const createNotificationRef: CreateNotificationRef;

export function createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;
export function createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface MarkNotificationReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
  operationName: string;
}
export const markNotificationReadRef: MarkNotificationReadRef;

export function markNotificationRead(vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;
export function markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface MarkAllNotificationsReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAllNotificationsReadVariables): MutationRef<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkAllNotificationsReadVariables): MutationRef<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;
  operationName: string;
}
export const markAllNotificationsReadRef: MarkAllNotificationsReadRef;

export function markAllNotificationsRead(vars: MarkAllNotificationsReadVariables): MutationPromise<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;
export function markAllNotificationsRead(dc: DataConnect, vars: MarkAllNotificationsReadVariables): MutationPromise<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;

interface DeleteNotificationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteNotificationVariables): MutationRef<DeleteNotificationData, DeleteNotificationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteNotificationVariables): MutationRef<DeleteNotificationData, DeleteNotificationVariables>;
  operationName: string;
}
export const deleteNotificationRef: DeleteNotificationRef;

export function deleteNotification(vars: DeleteNotificationVariables): MutationPromise<DeleteNotificationData, DeleteNotificationVariables>;
export function deleteNotification(dc: DataConnect, vars: DeleteNotificationVariables): MutationPromise<DeleteNotificationData, DeleteNotificationVariables>;

interface CreateActivityLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityLogVariables): MutationRef<CreateActivityLogData, CreateActivityLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateActivityLogVariables): MutationRef<CreateActivityLogData, CreateActivityLogVariables>;
  operationName: string;
}
export const createActivityLogRef: CreateActivityLogRef;

export function createActivityLog(vars: CreateActivityLogVariables): MutationPromise<CreateActivityLogData, CreateActivityLogVariables>;
export function createActivityLog(dc: DataConnect, vars: CreateActivityLogVariables): MutationPromise<CreateActivityLogData, CreateActivityLogVariables>;

interface GetUserByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
  operationName: string;
}
export const getUserByIdRef: GetUserByIdRef;

export function getUserById(vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;
export function getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByEmailRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
  operationName: string;
}
export const getUserByEmailRef: GetUserByEmailRef;

export function getUserByEmail(vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;
export function getUserByEmail(dc: DataConnect, vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface ListUsersByIdsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUsersByIdsVariables): QueryRef<ListUsersByIdsData, ListUsersByIdsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListUsersByIdsVariables): QueryRef<ListUsersByIdsData, ListUsersByIdsVariables>;
  operationName: string;
}
export const listUsersByIdsRef: ListUsersByIdsRef;

export function listUsersByIds(vars: ListUsersByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUsersByIdsData, ListUsersByIdsVariables>;
export function listUsersByIds(dc: DataConnect, vars: ListUsersByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUsersByIdsData, ListUsersByIdsVariables>;

interface GetUserByVerificationTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByVerificationTokenVariables): QueryRef<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByVerificationTokenVariables): QueryRef<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;
  operationName: string;
}
export const getUserByVerificationTokenRef: GetUserByVerificationTokenRef;

export function getUserByVerificationToken(vars: GetUserByVerificationTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;
export function getUserByVerificationToken(dc: DataConnect, vars: GetUserByVerificationTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;

interface GetUserByResetTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByResetTokenVariables): QueryRef<GetUserByResetTokenData, GetUserByResetTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetUserByResetTokenVariables): QueryRef<GetUserByResetTokenData, GetUserByResetTokenVariables>;
  operationName: string;
}
export const getUserByResetTokenRef: GetUserByResetTokenRef;

export function getUserByResetToken(vars: GetUserByResetTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByResetTokenData, GetUserByResetTokenVariables>;
export function getUserByResetToken(dc: DataConnect, vars: GetUserByResetTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByResetTokenData, GetUserByResetTokenVariables>;

interface CountActiveUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountActiveUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<CountActiveUsersData, undefined>;
  operationName: string;
}
export const countActiveUsersRef: CountActiveUsersRef;

export function countActiveUsers(options?: ExecuteQueryOptions): QueryPromise<CountActiveUsersData, undefined>;
export function countActiveUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountActiveUsersData, undefined>;

interface GetRefreshTokenByHashRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRefreshTokenByHashVariables): QueryRef<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetRefreshTokenByHashVariables): QueryRef<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;
  operationName: string;
}
export const getRefreshTokenByHashRef: GetRefreshTokenByHashRef;

export function getRefreshTokenByHash(vars: GetRefreshTokenByHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;
export function getRefreshTokenByHash(dc: DataConnect, vars: GetRefreshTokenByHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;

interface ListActiveRefreshTokensByUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActiveRefreshTokensByUserVariables): QueryRef<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListActiveRefreshTokensByUserVariables): QueryRef<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;
  operationName: string;
}
export const listActiveRefreshTokensByUserRef: ListActiveRefreshTokensByUserRef;

export function listActiveRefreshTokensByUser(vars: ListActiveRefreshTokensByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;
export function listActiveRefreshTokensByUser(dc: DataConnect, vars: ListActiveRefreshTokensByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;

interface GetOrganizationByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationByIdVariables): QueryRef<GetOrganizationByIdData, GetOrganizationByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganizationByIdVariables): QueryRef<GetOrganizationByIdData, GetOrganizationByIdVariables>;
  operationName: string;
}
export const getOrganizationByIdRef: GetOrganizationByIdRef;

export function getOrganizationById(vars: GetOrganizationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationByIdData, GetOrganizationByIdVariables>;
export function getOrganizationById(dc: DataConnect, vars: GetOrganizationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationByIdData, GetOrganizationByIdVariables>;

interface GetOrganizationBySlugRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationBySlugVariables): QueryRef<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganizationBySlugVariables): QueryRef<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;
  operationName: string;
}
export const getOrganizationBySlugRef: GetOrganizationBySlugRef;

export function getOrganizationBySlug(vars: GetOrganizationBySlugVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;
export function getOrganizationBySlug(dc: DataConnect, vars: GetOrganizationBySlugVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;

interface ListActiveOrganizationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListActiveOrganizationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListActiveOrganizationsData, undefined>;
  operationName: string;
}
export const listActiveOrganizationsRef: ListActiveOrganizationsRef;

export function listActiveOrganizations(options?: ExecuteQueryOptions): QueryPromise<ListActiveOrganizationsData, undefined>;
export function listActiveOrganizations(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListActiveOrganizationsData, undefined>;

interface ListOrganizationMembersByUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrganizationMembersByUserVariables): QueryRef<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListOrganizationMembersByUserVariables): QueryRef<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;
  operationName: string;
}
export const listOrganizationMembersByUserRef: ListOrganizationMembersByUserRef;

export function listOrganizationMembersByUser(vars: ListOrganizationMembersByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;
export function listOrganizationMembersByUser(dc: DataConnect, vars: ListOrganizationMembersByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;

interface ListOrganizationMembersByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrganizationMembersByOrgVariables): QueryRef<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListOrganizationMembersByOrgVariables): QueryRef<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;
  operationName: string;
}
export const listOrganizationMembersByOrgRef: ListOrganizationMembersByOrgRef;

export function listOrganizationMembersByOrg(vars: ListOrganizationMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;
export function listOrganizationMembersByOrg(dc: DataConnect, vars: ListOrganizationMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;

interface GetOrganizationMemberByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationMemberByIdVariables): QueryRef<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganizationMemberByIdVariables): QueryRef<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;
  operationName: string;
}
export const getOrganizationMemberByIdRef: GetOrganizationMemberByIdRef;

export function getOrganizationMemberById(vars: GetOrganizationMemberByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;
export function getOrganizationMemberById(dc: DataConnect, vars: GetOrganizationMemberByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;

interface GetOrganizationMemberByOrgAndUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationMemberByOrgAndUserVariables): QueryRef<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganizationMemberByOrgAndUserVariables): QueryRef<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;
  operationName: string;
}
export const getOrganizationMemberByOrgAndUserRef: GetOrganizationMemberByOrgAndUserRef;

export function getOrganizationMemberByOrgAndUser(vars: GetOrganizationMemberByOrgAndUserVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;
export function getOrganizationMemberByOrgAndUser(dc: DataConnect, vars: GetOrganizationMemberByOrgAndUserVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;

interface ListInvitationsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListInvitationsByOrgVariables): QueryRef<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListInvitationsByOrgVariables): QueryRef<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;
  operationName: string;
}
export const listInvitationsByOrgRef: ListInvitationsByOrgRef;

export function listInvitationsByOrg(vars: ListInvitationsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;
export function listInvitationsByOrg(dc: DataConnect, vars: ListInvitationsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;

interface GetInvitationByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvitationByIdVariables): QueryRef<GetInvitationByIdData, GetInvitationByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetInvitationByIdVariables): QueryRef<GetInvitationByIdData, GetInvitationByIdVariables>;
  operationName: string;
}
export const getInvitationByIdRef: GetInvitationByIdRef;

export function getInvitationById(vars: GetInvitationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByIdData, GetInvitationByIdVariables>;
export function getInvitationById(dc: DataConnect, vars: GetInvitationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByIdData, GetInvitationByIdVariables>;

interface GetInvitationByTokenHashRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvitationByTokenHashVariables): QueryRef<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetInvitationByTokenHashVariables): QueryRef<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;
  operationName: string;
}
export const getInvitationByTokenHashRef: GetInvitationByTokenHashRef;

export function getInvitationByTokenHash(vars: GetInvitationByTokenHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;
export function getInvitationByTokenHash(dc: DataConnect, vars: GetInvitationByTokenHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;

interface GetPendingInvitationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPendingInvitationVariables): QueryRef<GetPendingInvitationData, GetPendingInvitationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPendingInvitationVariables): QueryRef<GetPendingInvitationData, GetPendingInvitationVariables>;
  operationName: string;
}
export const getPendingInvitationRef: GetPendingInvitationRef;

export function getPendingInvitation(vars: GetPendingInvitationVariables, options?: ExecuteQueryOptions): QueryPromise<GetPendingInvitationData, GetPendingInvitationVariables>;
export function getPendingInvitation(dc: DataConnect, vars: GetPendingInvitationVariables, options?: ExecuteQueryOptions): QueryPromise<GetPendingInvitationData, GetPendingInvitationVariables>;

interface ListTeamsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamsByOrgVariables): QueryRef<ListTeamsByOrgData, ListTeamsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTeamsByOrgVariables): QueryRef<ListTeamsByOrgData, ListTeamsByOrgVariables>;
  operationName: string;
}
export const listTeamsByOrgRef: ListTeamsByOrgRef;

export function listTeamsByOrg(vars: ListTeamsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByOrgData, ListTeamsByOrgVariables>;
export function listTeamsByOrg(dc: DataConnect, vars: ListTeamsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByOrgData, ListTeamsByOrgVariables>;

interface GetTeamByOrgAndNameRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeamByOrgAndNameVariables): QueryRef<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTeamByOrgAndNameVariables): QueryRef<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;
  operationName: string;
}
export const getTeamByOrgAndNameRef: GetTeamByOrgAndNameRef;

export function getTeamByOrgAndName(vars: GetTeamByOrgAndNameVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;
export function getTeamByOrgAndName(dc: DataConnect, vars: GetTeamByOrgAndNameVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;

interface ListTeamsByIdsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamsByIdsVariables): QueryRef<ListTeamsByIdsData, ListTeamsByIdsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTeamsByIdsVariables): QueryRef<ListTeamsByIdsData, ListTeamsByIdsVariables>;
  operationName: string;
}
export const listTeamsByIdsRef: ListTeamsByIdsRef;

export function listTeamsByIds(vars: ListTeamsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByIdsData, ListTeamsByIdsVariables>;
export function listTeamsByIds(dc: DataConnect, vars: ListTeamsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByIdsData, ListTeamsByIdsVariables>;

interface GetTeamByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeamByIdVariables): QueryRef<GetTeamByIdData, GetTeamByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTeamByIdVariables): QueryRef<GetTeamByIdData, GetTeamByIdVariables>;
  operationName: string;
}
export const getTeamByIdRef: GetTeamByIdRef;

export function getTeamById(vars: GetTeamByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByIdData, GetTeamByIdVariables>;
export function getTeamById(dc: DataConnect, vars: GetTeamByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByIdData, GetTeamByIdVariables>;

interface ListTeamMembersByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamMembersByOrgVariables): QueryRef<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTeamMembersByOrgVariables): QueryRef<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;
  operationName: string;
}
export const listTeamMembersByOrgRef: ListTeamMembersByOrgRef;

export function listTeamMembersByOrg(vars: ListTeamMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;
export function listTeamMembersByOrg(dc: DataConnect, vars: ListTeamMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;

interface ListTeamMembersByTeamRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamMembersByTeamVariables): QueryRef<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTeamMembersByTeamVariables): QueryRef<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;
  operationName: string;
}
export const listTeamMembersByTeamRef: ListTeamMembersByTeamRef;

export function listTeamMembersByTeam(vars: ListTeamMembersByTeamVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;
export function listTeamMembersByTeam(dc: DataConnect, vars: ListTeamMembersByTeamVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;

interface ListProjectsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectsByOrgVariables): QueryRef<ListProjectsByOrgData, ListProjectsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListProjectsByOrgVariables): QueryRef<ListProjectsByOrgData, ListProjectsByOrgVariables>;
  operationName: string;
}
export const listProjectsByOrgRef: ListProjectsByOrgRef;

export function listProjectsByOrg(vars: ListProjectsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByOrgData, ListProjectsByOrgVariables>;
export function listProjectsByOrg(dc: DataConnect, vars: ListProjectsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByOrgData, ListProjectsByOrgVariables>;

interface GetProjectByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectByIdVariables): QueryRef<GetProjectByIdData, GetProjectByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProjectByIdVariables): QueryRef<GetProjectByIdData, GetProjectByIdVariables>;
  operationName: string;
}
export const getProjectByIdRef: GetProjectByIdRef;

export function getProjectById(vars: GetProjectByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByIdData, GetProjectByIdVariables>;
export function getProjectById(dc: DataConnect, vars: GetProjectByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByIdData, GetProjectByIdVariables>;

interface GetProjectByKeyRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectByKeyVariables): QueryRef<GetProjectByKeyData, GetProjectByKeyVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetProjectByKeyVariables): QueryRef<GetProjectByKeyData, GetProjectByKeyVariables>;
  operationName: string;
}
export const getProjectByKeyRef: GetProjectByKeyRef;

export function getProjectByKey(vars: GetProjectByKeyVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByKeyData, GetProjectByKeyVariables>;
export function getProjectByKey(dc: DataConnect, vars: GetProjectByKeyVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByKeyData, GetProjectByKeyVariables>;

interface ListProjectsByIdsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectsByIdsVariables): QueryRef<ListProjectsByIdsData, ListProjectsByIdsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListProjectsByIdsVariables): QueryRef<ListProjectsByIdsData, ListProjectsByIdsVariables>;
  operationName: string;
}
export const listProjectsByIdsRef: ListProjectsByIdsRef;

export function listProjectsByIds(vars: ListProjectsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByIdsData, ListProjectsByIdsVariables>;
export function listProjectsByIds(dc: DataConnect, vars: ListProjectsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByIdsData, ListProjectsByIdsVariables>;

interface ListProjectMembersByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectMembersByOrgVariables): QueryRef<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListProjectMembersByOrgVariables): QueryRef<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;
  operationName: string;
}
export const listProjectMembersByOrgRef: ListProjectMembersByOrgRef;

export function listProjectMembersByOrg(vars: ListProjectMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;
export function listProjectMembersByOrg(dc: DataConnect, vars: ListProjectMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;

interface ListProjectMembersByProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectMembersByProjectVariables): QueryRef<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListProjectMembersByProjectVariables): QueryRef<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;
  operationName: string;
}
export const listProjectMembersByProjectRef: ListProjectMembersByProjectRef;

export function listProjectMembersByProject(vars: ListProjectMembersByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;
export function listProjectMembersByProject(dc: DataConnect, vars: ListProjectMembersByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;

interface ListLabelsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListLabelsByOrgVariables): QueryRef<ListLabelsByOrgData, ListLabelsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListLabelsByOrgVariables): QueryRef<ListLabelsByOrgData, ListLabelsByOrgVariables>;
  operationName: string;
}
export const listLabelsByOrgRef: ListLabelsByOrgRef;

export function listLabelsByOrg(vars: ListLabelsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByOrgData, ListLabelsByOrgVariables>;
export function listLabelsByOrg(dc: DataConnect, vars: ListLabelsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByOrgData, ListLabelsByOrgVariables>;

interface ListLabelsByIdsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListLabelsByIdsVariables): QueryRef<ListLabelsByIdsData, ListLabelsByIdsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListLabelsByIdsVariables): QueryRef<ListLabelsByIdsData, ListLabelsByIdsVariables>;
  operationName: string;
}
export const listLabelsByIdsRef: ListLabelsByIdsRef;

export function listLabelsByIds(vars: ListLabelsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByIdsData, ListLabelsByIdsVariables>;
export function listLabelsByIds(dc: DataConnect, vars: ListLabelsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByIdsData, ListLabelsByIdsVariables>;

interface GetLabelByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLabelByIdVariables): QueryRef<GetLabelByIdData, GetLabelByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLabelByIdVariables): QueryRef<GetLabelByIdData, GetLabelByIdVariables>;
  operationName: string;
}
export const getLabelByIdRef: GetLabelByIdRef;

export function getLabelById(vars: GetLabelByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetLabelByIdData, GetLabelByIdVariables>;
export function getLabelById(dc: DataConnect, vars: GetLabelByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetLabelByIdData, GetLabelByIdVariables>;

interface ListTasksByProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksByProjectVariables): QueryRef<ListTasksByProjectData, ListTasksByProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTasksByProjectVariables): QueryRef<ListTasksByProjectData, ListTasksByProjectVariables>;
  operationName: string;
}
export const listTasksByProjectRef: ListTasksByProjectRef;

export function listTasksByProject(vars: ListTasksByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByProjectData, ListTasksByProjectVariables>;
export function listTasksByProject(dc: DataConnect, vars: ListTasksByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByProjectData, ListTasksByProjectVariables>;

interface ListTasksByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksByOrgVariables): QueryRef<ListTasksByOrgData, ListTasksByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTasksByOrgVariables): QueryRef<ListTasksByOrgData, ListTasksByOrgVariables>;
  operationName: string;
}
export const listTasksByOrgRef: ListTasksByOrgRef;

export function listTasksByOrg(vars: ListTasksByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByOrgData, ListTasksByOrgVariables>;
export function listTasksByOrg(dc: DataConnect, vars: ListTasksByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByOrgData, ListTasksByOrgVariables>;

interface ListUpcomingTasksRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUpcomingTasksVariables): QueryRef<ListUpcomingTasksData, ListUpcomingTasksVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListUpcomingTasksVariables): QueryRef<ListUpcomingTasksData, ListUpcomingTasksVariables>;
  operationName: string;
}
export const listUpcomingTasksRef: ListUpcomingTasksRef;

export function listUpcomingTasks(vars: ListUpcomingTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingTasksData, ListUpcomingTasksVariables>;
export function listUpcomingTasks(dc: DataConnect, vars: ListUpcomingTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingTasksData, ListUpcomingTasksVariables>;

interface GetTaskByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskByIdVariables): QueryRef<GetTaskByIdData, GetTaskByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTaskByIdVariables): QueryRef<GetTaskByIdData, GetTaskByIdVariables>;
  operationName: string;
}
export const getTaskByIdRef: GetTaskByIdRef;

export function getTaskById(vars: GetTaskByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskByIdData, GetTaskByIdVariables>;
export function getTaskById(dc: DataConnect, vars: GetTaskByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskByIdData, GetTaskByIdVariables>;

interface ListTaskChecklistsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskChecklistsByOrgVariables): QueryRef<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTaskChecklistsByOrgVariables): QueryRef<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;
  operationName: string;
}
export const listTaskChecklistsByOrgRef: ListTaskChecklistsByOrgRef;

export function listTaskChecklistsByOrg(vars: ListTaskChecklistsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;
export function listTaskChecklistsByOrg(dc: DataConnect, vars: ListTaskChecklistsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;

interface ListTaskChecklistsByTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskChecklistsByTaskVariables): QueryRef<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTaskChecklistsByTaskVariables): QueryRef<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;
  operationName: string;
}
export const listTaskChecklistsByTaskRef: ListTaskChecklistsByTaskRef;

export function listTaskChecklistsByTask(vars: ListTaskChecklistsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;
export function listTaskChecklistsByTask(dc: DataConnect, vars: ListTaskChecklistsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;

interface GetTaskChecklistByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskChecklistByIdVariables): QueryRef<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTaskChecklistByIdVariables): QueryRef<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;
  operationName: string;
}
export const getTaskChecklistByIdRef: GetTaskChecklistByIdRef;

export function getTaskChecklistById(vars: GetTaskChecklistByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;
export function getTaskChecklistById(dc: DataConnect, vars: GetTaskChecklistByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;

interface ListTaskCommentsByTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskCommentsByTaskVariables): QueryRef<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTaskCommentsByTaskVariables): QueryRef<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;
  operationName: string;
}
export const listTaskCommentsByTaskRef: ListTaskCommentsByTaskRef;

export function listTaskCommentsByTask(vars: ListTaskCommentsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;
export function listTaskCommentsByTask(dc: DataConnect, vars: ListTaskCommentsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;

interface ListTaskCommentsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskCommentsByOrgVariables): QueryRef<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTaskCommentsByOrgVariables): QueryRef<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;
  operationName: string;
}
export const listTaskCommentsByOrgRef: ListTaskCommentsByOrgRef;

export function listTaskCommentsByOrg(vars: ListTaskCommentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;
export function listTaskCommentsByOrg(dc: DataConnect, vars: ListTaskCommentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;

interface GetTaskCommentByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskCommentByIdVariables): QueryRef<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTaskCommentByIdVariables): QueryRef<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;
  operationName: string;
}
export const getTaskCommentByIdRef: GetTaskCommentByIdRef;

export function getTaskCommentById(vars: GetTaskCommentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;
export function getTaskCommentById(dc: DataConnect, vars: GetTaskCommentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;

interface ListAttachmentsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAttachmentsByOrgVariables): QueryRef<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListAttachmentsByOrgVariables): QueryRef<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;
  operationName: string;
}
export const listAttachmentsByOrgRef: ListAttachmentsByOrgRef;

export function listAttachmentsByOrg(vars: ListAttachmentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;
export function listAttachmentsByOrg(dc: DataConnect, vars: ListAttachmentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;

interface GetAttachmentByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAttachmentByIdVariables): QueryRef<GetAttachmentByIdData, GetAttachmentByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAttachmentByIdVariables): QueryRef<GetAttachmentByIdData, GetAttachmentByIdVariables>;
  operationName: string;
}
export const getAttachmentByIdRef: GetAttachmentByIdRef;

export function getAttachmentById(vars: GetAttachmentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetAttachmentByIdData, GetAttachmentByIdVariables>;
export function getAttachmentById(dc: DataConnect, vars: GetAttachmentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetAttachmentByIdData, GetAttachmentByIdVariables>;

interface ListNotificationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListNotificationsVariables): QueryRef<ListNotificationsData, ListNotificationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListNotificationsVariables): QueryRef<ListNotificationsData, ListNotificationsVariables>;
  operationName: string;
}
export const listNotificationsRef: ListNotificationsRef;

export function listNotifications(vars: ListNotificationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, ListNotificationsVariables>;
export function listNotifications(dc: DataConnect, vars: ListNotificationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, ListNotificationsVariables>;

interface GetNotificationByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetNotificationByIdVariables): QueryRef<GetNotificationByIdData, GetNotificationByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetNotificationByIdVariables): QueryRef<GetNotificationByIdData, GetNotificationByIdVariables>;
  operationName: string;
}
export const getNotificationByIdRef: GetNotificationByIdRef;

export function getNotificationById(vars: GetNotificationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetNotificationByIdData, GetNotificationByIdVariables>;
export function getNotificationById(dc: DataConnect, vars: GetNotificationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetNotificationByIdData, GetNotificationByIdVariables>;

interface ListActivityLogsByOrgRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActivityLogsByOrgVariables): QueryRef<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListActivityLogsByOrgVariables): QueryRef<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;
  operationName: string;
}
export const listActivityLogsByOrgRef: ListActivityLogsByOrgRef;

export function listActivityLogsByOrg(vars: ListActivityLogsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;
export function listActivityLogsByOrg(dc: DataConnect, vars: ListActivityLogsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;

interface CountAllProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountAllProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<CountAllProjectsData, undefined>;
  operationName: string;
}
export const countAllProjectsRef: CountAllProjectsRef;

export function countAllProjects(options?: ExecuteQueryOptions): QueryPromise<CountAllProjectsData, undefined>;
export function countAllProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountAllProjectsData, undefined>;

interface CountAllTasksRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountAllTasksData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<CountAllTasksData, undefined>;
  operationName: string;
}
export const countAllTasksRef: CountAllTasksRef;

export function countAllTasks(options?: ExecuteQueryOptions): QueryPromise<CountAllTasksData, undefined>;
export function countAllTasks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountAllTasksData, undefined>;

