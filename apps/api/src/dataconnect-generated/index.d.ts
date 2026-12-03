import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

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
}
export enum InvitationStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REVOKED = "REVOKED",
  EXPIRED = "EXPIRED",
}
export enum MemberStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
}
export enum NotificationEntityType {
  PROJECT = "PROJECT",
  TASK = "TASK",
  COMMENT = "COMMENT",
  INVITATION = "INVITATION",
  TEAM = "TEAM",
}
export enum NotificationType {
  TASK_ASSIGNED = "TASK_ASSIGNED",
  DEADLINE_CHANGED = "DEADLINE_CHANGED",
  COMMENT_MENTIONED = "COMMENT_MENTIONED",
  PROJECT_INVITATION = "PROJECT_INVITATION",
  TASK_STATUS_CHANGED = "TASK_STATUS_CHANGED",
  PROJECT_ASSIGNED_TO_TEAM = "PROJECT_ASSIGNED_TO_TEAM",
  DEADLINE_APPROACHING = "DEADLINE_APPROACHING",
}
export enum OrgRole {
  ORG_OWNER = "ORG_OWNER",
  ORG_ADMIN = "ORG_ADMIN",
  PROJECT_MANAGER = "PROJECT_MANAGER",
  TEAM_MEMBER = "TEAM_MEMBER",
  GUEST = "GUEST",
}
export enum PlatformRole {
  PLATFORM_SUPER_ADMIN = "PLATFORM_SUPER_ADMIN",
  USER = "USER",
}
export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}
export enum ProjectMemberRole {
  MANAGER = "MANAGER",
  MEMBER = "MEMBER",
  GUEST = "GUEST",
}
export enum ProjectStatus {
  PLANNING = "PLANNING",
  IN_PROGRESS = "IN_PROGRESS",
  ON_HOLD = "ON_HOLD",
  COMPLETED = "COMPLETED",
  ARCHIVED = "ARCHIVED",
}
export enum TeamMemberRole {
  LEADER = "LEADER",
  MEMBER = "MEMBER",
}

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

/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function createUser(dc: DataConnect, vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUser(vars: CreateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUser(dc: DataConnect, vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUser(vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;

/** Generated Node Admin SDK operation action function for the 'CreateRefreshToken' Mutation. Allow users to execute without passing in DataConnect. */
export function createRefreshToken(dc: DataConnect, vars: CreateRefreshTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateRefreshTokenData>>;
/** Generated Node Admin SDK operation action function for the 'CreateRefreshToken' Mutation. Allow users to pass in custom DataConnect instances. */
export function createRefreshToken(vars: CreateRefreshTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateRefreshTokenData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeRefreshToken' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeRefreshToken(dc: DataConnect, vars: RevokeRefreshTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeRefreshToken' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeRefreshToken(vars: RevokeRefreshTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenIfActive' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeRefreshTokenIfActive(dc: DataConnect, vars: RevokeRefreshTokenIfActiveVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenIfActiveData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenIfActive' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeRefreshTokenIfActive(vars: RevokeRefreshTokenIfActiveVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenIfActiveData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenFamily' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeRefreshTokenFamily(dc: DataConnect, vars: RevokeRefreshTokenFamilyVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenFamilyData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenFamily' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeRefreshTokenFamily(vars: RevokeRefreshTokenFamilyVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenFamilyData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenByHash' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeRefreshTokenByHash(dc: DataConnect, vars: RevokeRefreshTokenByHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenByHashData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeRefreshTokenByHash' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeRefreshTokenByHash(vars: RevokeRefreshTokenByHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeRefreshTokenByHashData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeAllUserRefreshTokens' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeAllUserRefreshTokens(dc: DataConnect, vars: RevokeAllUserRefreshTokensVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeAllUserRefreshTokensData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeAllUserRefreshTokens' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeAllUserRefreshTokens(vars: RevokeAllUserRefreshTokensVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeAllUserRefreshTokensData>>;

/** Generated Node Admin SDK operation action function for the 'RevokeOtherUserRefreshTokens' Mutation. Allow users to execute without passing in DataConnect. */
export function revokeOtherUserRefreshTokens(dc: DataConnect, vars: RevokeOtherUserRefreshTokensVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeOtherUserRefreshTokensData>>;
/** Generated Node Admin SDK operation action function for the 'RevokeOtherUserRefreshTokens' Mutation. Allow users to pass in custom DataConnect instances. */
export function revokeOtherUserRefreshTokens(vars: RevokeOtherUserRefreshTokensVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RevokeOtherUserRefreshTokensData>>;

/** Generated Node Admin SDK operation action function for the 'CreateOrganization' Mutation. Allow users to execute without passing in DataConnect. */
export function createOrganization(dc: DataConnect, vars: CreateOrganizationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationData>>;
/** Generated Node Admin SDK operation action function for the 'CreateOrganization' Mutation. Allow users to pass in custom DataConnect instances. */
export function createOrganization(vars: CreateOrganizationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationData>>;

/** Generated Node Admin SDK operation action function for the 'CreateOrganizationWithOwner' Mutation. Allow users to execute without passing in DataConnect. */
export function createOrganizationWithOwner(dc: DataConnect, vars: CreateOrganizationWithOwnerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationWithOwnerData>>;
/** Generated Node Admin SDK operation action function for the 'CreateOrganizationWithOwner' Mutation. Allow users to pass in custom DataConnect instances. */
export function createOrganizationWithOwner(vars: CreateOrganizationWithOwnerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationWithOwnerData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateOrganization' Mutation. Allow users to execute without passing in DataConnect. */
export function updateOrganization(dc: DataConnect, vars: UpdateOrganizationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateOrganizationData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateOrganization' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateOrganization(vars: UpdateOrganizationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateOrganizationData>>;

/** Generated Node Admin SDK operation action function for the 'CreateOrganizationMember' Mutation. Allow users to execute without passing in DataConnect. */
export function createOrganizationMember(dc: DataConnect, vars: CreateOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationMemberData>>;
/** Generated Node Admin SDK operation action function for the 'CreateOrganizationMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function createOrganizationMember(vars: CreateOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateOrganizationMemberData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateOrganizationMember' Mutation. Allow users to execute without passing in DataConnect. */
export function updateOrganizationMember(dc: DataConnect, vars: UpdateOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateOrganizationMemberData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateOrganizationMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateOrganizationMember(vars: UpdateOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateOrganizationMemberData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteOrganizationMember' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteOrganizationMember(dc: DataConnect, vars: DeleteOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteOrganizationMemberData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteOrganizationMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteOrganizationMember(vars: DeleteOrganizationMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteOrganizationMemberData>>;

/** Generated Node Admin SDK operation action function for the 'CreateInvitation' Mutation. Allow users to execute without passing in DataConnect. */
export function createInvitation(dc: DataConnect, vars: CreateInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvitationData>>;
/** Generated Node Admin SDK operation action function for the 'CreateInvitation' Mutation. Allow users to pass in custom DataConnect instances. */
export function createInvitation(vars: CreateInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateInvitationData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateInvitation' Mutation. Allow users to execute without passing in DataConnect. */
export function updateInvitation(dc: DataConnect, vars: UpdateInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateInvitationData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateInvitation' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateInvitation(vars: UpdateInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateInvitationData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTeam' Mutation. Allow users to execute without passing in DataConnect. */
export function createTeam(dc: DataConnect, vars: CreateTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeamData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTeam' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTeam(vars: CreateTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeamData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTeam' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTeam(dc: DataConnect, vars: UpdateTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTeamData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTeam' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTeam(vars: UpdateTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTeamData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTeamMember' Mutation. Allow users to execute without passing in DataConnect. */
export function createTeamMember(dc: DataConnect, vars: CreateTeamMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeamMemberData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTeamMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTeamMember(vars: CreateTeamMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTeamMemberData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTeamMember' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTeamMember(dc: DataConnect, vars: UpdateTeamMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTeamMemberData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTeamMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTeamMember(vars: UpdateTeamMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTeamMemberData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTeamMemberByTeamAndUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTeamMemberByTeamAndUser(dc: DataConnect, vars: DeleteTeamMemberByTeamAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMemberByTeamAndUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTeamMemberByTeamAndUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTeamMemberByTeamAndUser(vars: DeleteTeamMemberByTeamAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMemberByTeamAndUserData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTeamMembersByTeam' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTeamMembersByTeam(dc: DataConnect, vars: DeleteTeamMembersByTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMembersByTeamData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTeamMembersByTeam' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTeamMembersByTeam(vars: DeleteTeamMembersByTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMembersByTeamData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTeamMembersByOrgAndUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTeamMembersByOrgAndUser(dc: DataConnect, vars: DeleteTeamMembersByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMembersByOrgAndUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTeamMembersByOrgAndUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTeamMembersByOrgAndUser(vars: DeleteTeamMembersByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTeamMembersByOrgAndUserData>>;

/** Generated Node Admin SDK operation action function for the 'CreateProject' Mutation. Allow users to execute without passing in DataConnect. */
export function createProject(dc: DataConnect, vars: CreateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectData>>;
/** Generated Node Admin SDK operation action function for the 'CreateProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function createProject(vars: CreateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateProject' Mutation. Allow users to execute without passing in DataConnect. */
export function updateProject(dc: DataConnect, vars: UpdateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateProject(vars: UpdateProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectData>>;

/** Generated Node Admin SDK operation action function for the 'ClearTeamFromProjects' Mutation. Allow users to execute without passing in DataConnect. */
export function clearTeamFromProjects(dc: DataConnect, vars: ClearTeamFromProjectsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClearTeamFromProjectsData>>;
/** Generated Node Admin SDK operation action function for the 'ClearTeamFromProjects' Mutation. Allow users to pass in custom DataConnect instances. */
export function clearTeamFromProjects(vars: ClearTeamFromProjectsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClearTeamFromProjectsData>>;

/** Generated Node Admin SDK operation action function for the 'IncrementProjectTaskCounter' Mutation. Allow users to execute without passing in DataConnect. */
export function incrementProjectTaskCounter(dc: DataConnect, vars: IncrementProjectTaskCounterVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<IncrementProjectTaskCounterData>>;
/** Generated Node Admin SDK operation action function for the 'IncrementProjectTaskCounter' Mutation. Allow users to pass in custom DataConnect instances. */
export function incrementProjectTaskCounter(vars: IncrementProjectTaskCounterVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<IncrementProjectTaskCounterData>>;

/** Generated Node Admin SDK operation action function for the 'CreateProjectMember' Mutation. Allow users to execute without passing in DataConnect. */
export function createProjectMember(dc: DataConnect, vars: CreateProjectMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectMemberData>>;
/** Generated Node Admin SDK operation action function for the 'CreateProjectMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function createProjectMember(vars: CreateProjectMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateProjectMemberData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateProjectMember' Mutation. Allow users to execute without passing in DataConnect. */
export function updateProjectMember(dc: DataConnect, vars: UpdateProjectMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectMemberData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateProjectMember' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateProjectMember(vars: UpdateProjectMemberVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateProjectMemberData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteProjectMemberByProjectAndUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteProjectMemberByProjectAndUser(dc: DataConnect, vars: DeleteProjectMemberByProjectAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectMemberByProjectAndUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteProjectMemberByProjectAndUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteProjectMemberByProjectAndUser(vars: DeleteProjectMemberByProjectAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectMemberByProjectAndUserData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteProjectMembersByOrgAndUser' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteProjectMembersByOrgAndUser(dc: DataConnect, vars: DeleteProjectMembersByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectMembersByOrgAndUserData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteProjectMembersByOrgAndUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteProjectMembersByOrgAndUser(vars: DeleteProjectMembersByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteProjectMembersByOrgAndUserData>>;

/** Generated Node Admin SDK operation action function for the 'CreateLabel' Mutation. Allow users to execute without passing in DataConnect. */
export function createLabel(dc: DataConnect, vars: CreateLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLabelData>>;
/** Generated Node Admin SDK operation action function for the 'CreateLabel' Mutation. Allow users to pass in custom DataConnect instances. */
export function createLabel(vars: CreateLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateLabelData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateLabel' Mutation. Allow users to execute without passing in DataConnect. */
export function updateLabel(dc: DataConnect, vars: UpdateLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateLabelData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateLabel' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateLabel(vars: UpdateLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateLabelData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteLabel' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteLabel(dc: DataConnect, vars: DeleteLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteLabelData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteLabel' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteLabel(vars: DeleteLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteLabelData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTask' Mutation. Allow users to execute without passing in DataConnect. */
export function createTask(dc: DataConnect, vars: CreateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTask' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTask(vars: CreateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTask' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTask(dc: DataConnect, vars: UpdateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTask' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTask(vars: UpdateTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskData>>;

/** Generated Node Admin SDK operation action function for the 'SoftDeleteTasksByProject' Mutation. Allow users to execute without passing in DataConnect. */
export function softDeleteTasksByProject(dc: DataConnect, vars: SoftDeleteTasksByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SoftDeleteTasksByProjectData>>;
/** Generated Node Admin SDK operation action function for the 'SoftDeleteTasksByProject' Mutation. Allow users to pass in custom DataConnect instances. */
export function softDeleteTasksByProject(vars: SoftDeleteTasksByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SoftDeleteTasksByProjectData>>;

/** Generated Node Admin SDK operation action function for the 'ClaimTaskDeadlineReminder' Mutation. Allow users to execute without passing in DataConnect. */
export function claimTaskDeadlineReminder(dc: DataConnect, vars: ClaimTaskDeadlineReminderVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClaimTaskDeadlineReminderData>>;
/** Generated Node Admin SDK operation action function for the 'ClaimTaskDeadlineReminder' Mutation. Allow users to pass in custom DataConnect instances. */
export function claimTaskDeadlineReminder(vars: ClaimTaskDeadlineReminderVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ClaimTaskDeadlineReminderData>>;

/** Generated Node Admin SDK operation action function for the 'AddTaskLabel' Mutation. Allow users to execute without passing in DataConnect. */
export function addTaskLabel(dc: DataConnect, vars: AddTaskLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddTaskLabelData>>;
/** Generated Node Admin SDK operation action function for the 'AddTaskLabel' Mutation. Allow users to pass in custom DataConnect instances. */
export function addTaskLabel(vars: AddTaskLabelVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<AddTaskLabelData>>;

/** Generated Node Admin SDK operation action function for the 'RemoveTaskLabelsByTask' Mutation. Allow users to execute without passing in DataConnect. */
export function removeTaskLabelsByTask(dc: DataConnect, vars: RemoveTaskLabelsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RemoveTaskLabelsByTaskData>>;
/** Generated Node Admin SDK operation action function for the 'RemoveTaskLabelsByTask' Mutation. Allow users to pass in custom DataConnect instances. */
export function removeTaskLabelsByTask(vars: RemoveTaskLabelsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<RemoveTaskLabelsByTaskData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTaskChecklist' Mutation. Allow users to execute without passing in DataConnect. */
export function createTaskChecklist(dc: DataConnect, vars: CreateTaskChecklistVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskChecklistData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTaskChecklist' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTaskChecklist(vars: CreateTaskChecklistVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskChecklistData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTaskChecklistItem' Mutation. Allow users to execute without passing in DataConnect. */
export function createTaskChecklistItem(dc: DataConnect, vars: CreateTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskChecklistItemData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTaskChecklistItem' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTaskChecklistItem(vars: CreateTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskChecklistItemData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTaskChecklistItem' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTaskChecklistItem(dc: DataConnect, vars: UpdateTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskChecklistItemData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTaskChecklistItem' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTaskChecklistItem(vars: UpdateTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskChecklistItemData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteTaskChecklistItem' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteTaskChecklistItem(dc: DataConnect, vars: DeleteTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTaskChecklistItemData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteTaskChecklistItem' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteTaskChecklistItem(vars: DeleteTaskChecklistItemVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteTaskChecklistItemData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTaskComment' Mutation. Allow users to execute without passing in DataConnect. */
export function createTaskComment(dc: DataConnect, vars: CreateTaskCommentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskCommentData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTaskComment' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTaskComment(vars: CreateTaskCommentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTaskCommentData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTaskComment' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTaskComment(dc: DataConnect, vars: UpdateTaskCommentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskCommentData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTaskComment' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTaskComment(vars: UpdateTaskCommentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTaskCommentData>>;

/** Generated Node Admin SDK operation action function for the 'CreateAttachment' Mutation. Allow users to execute without passing in DataConnect. */
export function createAttachment(dc: DataConnect, vars: CreateAttachmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAttachmentData>>;
/** Generated Node Admin SDK operation action function for the 'CreateAttachment' Mutation. Allow users to pass in custom DataConnect instances. */
export function createAttachment(vars: CreateAttachmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAttachmentData>>;

/** Generated Node Admin SDK operation action function for the 'SoftDeleteAttachment' Mutation. Allow users to execute without passing in DataConnect. */
export function softDeleteAttachment(dc: DataConnect, vars: SoftDeleteAttachmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SoftDeleteAttachmentData>>;
/** Generated Node Admin SDK operation action function for the 'SoftDeleteAttachment' Mutation. Allow users to pass in custom DataConnect instances. */
export function softDeleteAttachment(vars: SoftDeleteAttachmentVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<SoftDeleteAttachmentData>>;

/** Generated Node Admin SDK operation action function for the 'CreateNotification' Mutation. Allow users to execute without passing in DataConnect. */
export function createNotification(dc: DataConnect, vars: CreateNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNotificationData>>;
/** Generated Node Admin SDK operation action function for the 'CreateNotification' Mutation. Allow users to pass in custom DataConnect instances. */
export function createNotification(vars: CreateNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateNotificationData>>;

/** Generated Node Admin SDK operation action function for the 'MarkNotificationRead' Mutation. Allow users to execute without passing in DataConnect. */
export function markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkNotificationReadData>>;
/** Generated Node Admin SDK operation action function for the 'MarkNotificationRead' Mutation. Allow users to pass in custom DataConnect instances. */
export function markNotificationRead(vars: MarkNotificationReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkNotificationReadData>>;

/** Generated Node Admin SDK operation action function for the 'MarkAllNotificationsRead' Mutation. Allow users to execute without passing in DataConnect. */
export function markAllNotificationsRead(dc: DataConnect, vars: MarkAllNotificationsReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkAllNotificationsReadData>>;
/** Generated Node Admin SDK operation action function for the 'MarkAllNotificationsRead' Mutation. Allow users to pass in custom DataConnect instances. */
export function markAllNotificationsRead(vars: MarkAllNotificationsReadVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<MarkAllNotificationsReadData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteNotification' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteNotification(dc: DataConnect, vars: DeleteNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteNotificationData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteNotification' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteNotification(vars: DeleteNotificationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteNotificationData>>;

/** Generated Node Admin SDK operation action function for the 'CreateActivityLog' Mutation. Allow users to execute without passing in DataConnect. */
export function createActivityLog(dc: DataConnect, vars: CreateActivityLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateActivityLogData>>;
/** Generated Node Admin SDK operation action function for the 'CreateActivityLog' Mutation. Allow users to pass in custom DataConnect instances. */
export function createActivityLog(vars: CreateActivityLogVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateActivityLogData>>;

/** Generated Node Admin SDK operation action function for the 'GetUserById' Query. Allow users to execute without passing in DataConnect. */
export function getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetUserById' Query. Allow users to pass in custom DataConnect instances. */
export function getUserById(vars: GetUserByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByIdData>>;

/** Generated Node Admin SDK operation action function for the 'GetUserByEmail' Query. Allow users to execute without passing in DataConnect. */
export function getUserByEmail(dc: DataConnect, vars: GetUserByEmailVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByEmailData>>;
/** Generated Node Admin SDK operation action function for the 'GetUserByEmail' Query. Allow users to pass in custom DataConnect instances. */
export function getUserByEmail(vars: GetUserByEmailVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByEmailData>>;

/** Generated Node Admin SDK operation action function for the 'ListUsersByIds' Query. Allow users to execute without passing in DataConnect. */
export function listUsersByIds(dc: DataConnect, vars: ListUsersByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersByIdsData>>;
/** Generated Node Admin SDK operation action function for the 'ListUsersByIds' Query. Allow users to pass in custom DataConnect instances. */
export function listUsersByIds(vars: ListUsersByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUsersByIdsData>>;

/** Generated Node Admin SDK operation action function for the 'GetUserByVerificationToken' Query. Allow users to execute without passing in DataConnect. */
export function getUserByVerificationToken(dc: DataConnect, vars: GetUserByVerificationTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByVerificationTokenData>>;
/** Generated Node Admin SDK operation action function for the 'GetUserByVerificationToken' Query. Allow users to pass in custom DataConnect instances. */
export function getUserByVerificationToken(vars: GetUserByVerificationTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByVerificationTokenData>>;

/** Generated Node Admin SDK operation action function for the 'GetUserByResetToken' Query. Allow users to execute without passing in DataConnect. */
export function getUserByResetToken(dc: DataConnect, vars: GetUserByResetTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByResetTokenData>>;
/** Generated Node Admin SDK operation action function for the 'GetUserByResetToken' Query. Allow users to pass in custom DataConnect instances. */
export function getUserByResetToken(vars: GetUserByResetTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserByResetTokenData>>;

/** Generated Node Admin SDK operation action function for the 'CountActiveUsers' Query. Allow users to execute without passing in DataConnect. */
export function countActiveUsers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<CountActiveUsersData>>;
/** Generated Node Admin SDK operation action function for the 'CountActiveUsers' Query. Allow users to pass in custom DataConnect instances. */
export function countActiveUsers(options?: OperationOptions): Promise<ExecuteOperationResponse<CountActiveUsersData>>;

/** Generated Node Admin SDK operation action function for the 'GetRefreshTokenByHash' Query. Allow users to execute without passing in DataConnect. */
export function getRefreshTokenByHash(dc: DataConnect, vars: GetRefreshTokenByHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetRefreshTokenByHashData>>;
/** Generated Node Admin SDK operation action function for the 'GetRefreshTokenByHash' Query. Allow users to pass in custom DataConnect instances. */
export function getRefreshTokenByHash(vars: GetRefreshTokenByHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetRefreshTokenByHashData>>;

/** Generated Node Admin SDK operation action function for the 'ListActiveRefreshTokensByUser' Query. Allow users to execute without passing in DataConnect. */
export function listActiveRefreshTokensByUser(dc: DataConnect, vars: ListActiveRefreshTokensByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListActiveRefreshTokensByUserData>>;
/** Generated Node Admin SDK operation action function for the 'ListActiveRefreshTokensByUser' Query. Allow users to pass in custom DataConnect instances. */
export function listActiveRefreshTokensByUser(vars: ListActiveRefreshTokensByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListActiveRefreshTokensByUserData>>;

/** Generated Node Admin SDK operation action function for the 'GetOrganizationById' Query. Allow users to execute without passing in DataConnect. */
export function getOrganizationById(dc: DataConnect, vars: GetOrganizationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetOrganizationById' Query. Allow users to pass in custom DataConnect instances. */
export function getOrganizationById(vars: GetOrganizationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationByIdData>>;

/** Generated Node Admin SDK operation action function for the 'GetOrganizationBySlug' Query. Allow users to execute without passing in DataConnect. */
export function getOrganizationBySlug(dc: DataConnect, vars: GetOrganizationBySlugVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationBySlugData>>;
/** Generated Node Admin SDK operation action function for the 'GetOrganizationBySlug' Query. Allow users to pass in custom DataConnect instances. */
export function getOrganizationBySlug(vars: GetOrganizationBySlugVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationBySlugData>>;

/** Generated Node Admin SDK operation action function for the 'ListActiveOrganizations' Query. Allow users to execute without passing in DataConnect. */
export function listActiveOrganizations(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListActiveOrganizationsData>>;
/** Generated Node Admin SDK operation action function for the 'ListActiveOrganizations' Query. Allow users to pass in custom DataConnect instances. */
export function listActiveOrganizations(options?: OperationOptions): Promise<ExecuteOperationResponse<ListActiveOrganizationsData>>;

/** Generated Node Admin SDK operation action function for the 'ListOrganizationMembersByUser' Query. Allow users to execute without passing in DataConnect. */
export function listOrganizationMembersByUser(dc: DataConnect, vars: ListOrganizationMembersByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListOrganizationMembersByUserData>>;
/** Generated Node Admin SDK operation action function for the 'ListOrganizationMembersByUser' Query. Allow users to pass in custom DataConnect instances. */
export function listOrganizationMembersByUser(vars: ListOrganizationMembersByUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListOrganizationMembersByUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListOrganizationMembersByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listOrganizationMembersByOrg(dc: DataConnect, vars: ListOrganizationMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListOrganizationMembersByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListOrganizationMembersByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listOrganizationMembersByOrg(vars: ListOrganizationMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListOrganizationMembersByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetOrganizationMemberById' Query. Allow users to execute without passing in DataConnect. */
export function getOrganizationMemberById(dc: DataConnect, vars: GetOrganizationMemberByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationMemberByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetOrganizationMemberById' Query. Allow users to pass in custom DataConnect instances. */
export function getOrganizationMemberById(vars: GetOrganizationMemberByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationMemberByIdData>>;

/** Generated Node Admin SDK operation action function for the 'GetOrganizationMemberByOrgAndUser' Query. Allow users to execute without passing in DataConnect. */
export function getOrganizationMemberByOrgAndUser(dc: DataConnect, vars: GetOrganizationMemberByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationMemberByOrgAndUserData>>;
/** Generated Node Admin SDK operation action function for the 'GetOrganizationMemberByOrgAndUser' Query. Allow users to pass in custom DataConnect instances. */
export function getOrganizationMemberByOrgAndUser(vars: GetOrganizationMemberByOrgAndUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetOrganizationMemberByOrgAndUserData>>;

/** Generated Node Admin SDK operation action function for the 'ListInvitationsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listInvitationsByOrg(dc: DataConnect, vars: ListInvitationsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListInvitationsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListInvitationsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listInvitationsByOrg(vars: ListInvitationsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListInvitationsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetInvitationById' Query. Allow users to execute without passing in DataConnect. */
export function getInvitationById(dc: DataConnect, vars: GetInvitationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetInvitationById' Query. Allow users to pass in custom DataConnect instances. */
export function getInvitationById(vars: GetInvitationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByIdData>>;

/** Generated Node Admin SDK operation action function for the 'GetInvitationByTokenHash' Query. Allow users to execute without passing in DataConnect. */
export function getInvitationByTokenHash(dc: DataConnect, vars: GetInvitationByTokenHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByTokenHashData>>;
/** Generated Node Admin SDK operation action function for the 'GetInvitationByTokenHash' Query. Allow users to pass in custom DataConnect instances. */
export function getInvitationByTokenHash(vars: GetInvitationByTokenHashVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByTokenHashData>>;

/** Generated Node Admin SDK operation action function for the 'GetPendingInvitation' Query. Allow users to execute without passing in DataConnect. */
export function getPendingInvitation(dc: DataConnect, vars: GetPendingInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetPendingInvitationData>>;
/** Generated Node Admin SDK operation action function for the 'GetPendingInvitation' Query. Allow users to pass in custom DataConnect instances. */
export function getPendingInvitation(vars: GetPendingInvitationVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetPendingInvitationData>>;

/** Generated Node Admin SDK operation action function for the 'ListTeamsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listTeamsByOrg(dc: DataConnect, vars: ListTeamsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListTeamsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listTeamsByOrg(vars: ListTeamsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetTeamByOrgAndName' Query. Allow users to execute without passing in DataConnect. */
export function getTeamByOrgAndName(dc: DataConnect, vars: GetTeamByOrgAndNameVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTeamByOrgAndNameData>>;
/** Generated Node Admin SDK operation action function for the 'GetTeamByOrgAndName' Query. Allow users to pass in custom DataConnect instances. */
export function getTeamByOrgAndName(vars: GetTeamByOrgAndNameVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTeamByOrgAndNameData>>;

/** Generated Node Admin SDK operation action function for the 'ListTeamsByIds' Query. Allow users to execute without passing in DataConnect. */
export function listTeamsByIds(dc: DataConnect, vars: ListTeamsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamsByIdsData>>;
/** Generated Node Admin SDK operation action function for the 'ListTeamsByIds' Query. Allow users to pass in custom DataConnect instances. */
export function listTeamsByIds(vars: ListTeamsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamsByIdsData>>;

/** Generated Node Admin SDK operation action function for the 'GetTeamById' Query. Allow users to execute without passing in DataConnect. */
export function getTeamById(dc: DataConnect, vars: GetTeamByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTeamByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetTeamById' Query. Allow users to pass in custom DataConnect instances. */
export function getTeamById(vars: GetTeamByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTeamByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListTeamMembersByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listTeamMembersByOrg(dc: DataConnect, vars: ListTeamMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamMembersByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListTeamMembersByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listTeamMembersByOrg(vars: ListTeamMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamMembersByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'ListTeamMembersByTeam' Query. Allow users to execute without passing in DataConnect. */
export function listTeamMembersByTeam(dc: DataConnect, vars: ListTeamMembersByTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamMembersByTeamData>>;
/** Generated Node Admin SDK operation action function for the 'ListTeamMembersByTeam' Query. Allow users to pass in custom DataConnect instances. */
export function listTeamMembersByTeam(vars: ListTeamMembersByTeamVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTeamMembersByTeamData>>;

/** Generated Node Admin SDK operation action function for the 'ListProjectsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listProjectsByOrg(dc: DataConnect, vars: ListProjectsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListProjectsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listProjectsByOrg(vars: ListProjectsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetProjectById' Query. Allow users to execute without passing in DataConnect. */
export function getProjectById(dc: DataConnect, vars: GetProjectByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetProjectById' Query. Allow users to pass in custom DataConnect instances. */
export function getProjectById(vars: GetProjectByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectByIdData>>;

/** Generated Node Admin SDK operation action function for the 'GetProjectByKey' Query. Allow users to execute without passing in DataConnect. */
export function getProjectByKey(dc: DataConnect, vars: GetProjectByKeyVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectByKeyData>>;
/** Generated Node Admin SDK operation action function for the 'GetProjectByKey' Query. Allow users to pass in custom DataConnect instances. */
export function getProjectByKey(vars: GetProjectByKeyVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetProjectByKeyData>>;

/** Generated Node Admin SDK operation action function for the 'ListProjectsByIds' Query. Allow users to execute without passing in DataConnect. */
export function listProjectsByIds(dc: DataConnect, vars: ListProjectsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsByIdsData>>;
/** Generated Node Admin SDK operation action function for the 'ListProjectsByIds' Query. Allow users to pass in custom DataConnect instances. */
export function listProjectsByIds(vars: ListProjectsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectsByIdsData>>;

/** Generated Node Admin SDK operation action function for the 'ListProjectMembersByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listProjectMembersByOrg(dc: DataConnect, vars: ListProjectMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectMembersByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListProjectMembersByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listProjectMembersByOrg(vars: ListProjectMembersByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectMembersByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'ListProjectMembersByProject' Query. Allow users to execute without passing in DataConnect. */
export function listProjectMembersByProject(dc: DataConnect, vars: ListProjectMembersByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectMembersByProjectData>>;
/** Generated Node Admin SDK operation action function for the 'ListProjectMembersByProject' Query. Allow users to pass in custom DataConnect instances. */
export function listProjectMembersByProject(vars: ListProjectMembersByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListProjectMembersByProjectData>>;

/** Generated Node Admin SDK operation action function for the 'ListLabelsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listLabelsByOrg(dc: DataConnect, vars: ListLabelsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListLabelsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListLabelsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listLabelsByOrg(vars: ListLabelsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListLabelsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'ListLabelsByIds' Query. Allow users to execute without passing in DataConnect. */
export function listLabelsByIds(dc: DataConnect, vars: ListLabelsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListLabelsByIdsData>>;
/** Generated Node Admin SDK operation action function for the 'ListLabelsByIds' Query. Allow users to pass in custom DataConnect instances. */
export function listLabelsByIds(vars: ListLabelsByIdsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListLabelsByIdsData>>;

/** Generated Node Admin SDK operation action function for the 'GetLabelById' Query. Allow users to execute without passing in DataConnect. */
export function getLabelById(dc: DataConnect, vars: GetLabelByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLabelByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetLabelById' Query. Allow users to pass in custom DataConnect instances. */
export function getLabelById(vars: GetLabelByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetLabelByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListTasksByProject' Query. Allow users to execute without passing in DataConnect. */
export function listTasksByProject(dc: DataConnect, vars: ListTasksByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByProjectData>>;
/** Generated Node Admin SDK operation action function for the 'ListTasksByProject' Query. Allow users to pass in custom DataConnect instances. */
export function listTasksByProject(vars: ListTasksByProjectVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByProjectData>>;

/** Generated Node Admin SDK operation action function for the 'ListTasksByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listTasksByOrg(dc: DataConnect, vars: ListTasksByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListTasksByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listTasksByOrg(vars: ListTasksByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTasksByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'ListUpcomingTasks' Query. Allow users to execute without passing in DataConnect. */
export function listUpcomingTasks(dc: DataConnect, vars: ListUpcomingTasksVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUpcomingTasksData>>;
/** Generated Node Admin SDK operation action function for the 'ListUpcomingTasks' Query. Allow users to pass in custom DataConnect instances. */
export function listUpcomingTasks(vars: ListUpcomingTasksVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListUpcomingTasksData>>;

/** Generated Node Admin SDK operation action function for the 'GetTaskById' Query. Allow users to execute without passing in DataConnect. */
export function getTaskById(dc: DataConnect, vars: GetTaskByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetTaskById' Query. Allow users to pass in custom DataConnect instances. */
export function getTaskById(vars: GetTaskByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListTaskChecklistsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listTaskChecklistsByOrg(dc: DataConnect, vars: ListTaskChecklistsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskChecklistsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListTaskChecklistsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listTaskChecklistsByOrg(vars: ListTaskChecklistsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskChecklistsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'ListTaskChecklistsByTask' Query. Allow users to execute without passing in DataConnect. */
export function listTaskChecklistsByTask(dc: DataConnect, vars: ListTaskChecklistsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskChecklistsByTaskData>>;
/** Generated Node Admin SDK operation action function for the 'ListTaskChecklistsByTask' Query. Allow users to pass in custom DataConnect instances. */
export function listTaskChecklistsByTask(vars: ListTaskChecklistsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskChecklistsByTaskData>>;

/** Generated Node Admin SDK operation action function for the 'GetTaskChecklistById' Query. Allow users to execute without passing in DataConnect. */
export function getTaskChecklistById(dc: DataConnect, vars: GetTaskChecklistByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskChecklistByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetTaskChecklistById' Query. Allow users to pass in custom DataConnect instances. */
export function getTaskChecklistById(vars: GetTaskChecklistByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskChecklistByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListTaskCommentsByTask' Query. Allow users to execute without passing in DataConnect. */
export function listTaskCommentsByTask(dc: DataConnect, vars: ListTaskCommentsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskCommentsByTaskData>>;
/** Generated Node Admin SDK operation action function for the 'ListTaskCommentsByTask' Query. Allow users to pass in custom DataConnect instances. */
export function listTaskCommentsByTask(vars: ListTaskCommentsByTaskVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskCommentsByTaskData>>;

/** Generated Node Admin SDK operation action function for the 'ListTaskCommentsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listTaskCommentsByOrg(dc: DataConnect, vars: ListTaskCommentsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskCommentsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListTaskCommentsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listTaskCommentsByOrg(vars: ListTaskCommentsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTaskCommentsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetTaskCommentById' Query. Allow users to execute without passing in DataConnect. */
export function getTaskCommentById(dc: DataConnect, vars: GetTaskCommentByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskCommentByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetTaskCommentById' Query. Allow users to pass in custom DataConnect instances. */
export function getTaskCommentById(vars: GetTaskCommentByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetTaskCommentByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListAttachmentsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listAttachmentsByOrg(dc: DataConnect, vars: ListAttachmentsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAttachmentsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListAttachmentsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listAttachmentsByOrg(vars: ListAttachmentsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAttachmentsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'GetAttachmentById' Query. Allow users to execute without passing in DataConnect. */
export function getAttachmentById(dc: DataConnect, vars: GetAttachmentByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAttachmentByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetAttachmentById' Query. Allow users to pass in custom DataConnect instances. */
export function getAttachmentById(vars: GetAttachmentByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetAttachmentByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListNotifications' Query. Allow users to execute without passing in DataConnect. */
export function listNotifications(dc: DataConnect, vars: ListNotificationsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListNotificationsData>>;
/** Generated Node Admin SDK operation action function for the 'ListNotifications' Query. Allow users to pass in custom DataConnect instances. */
export function listNotifications(vars: ListNotificationsVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListNotificationsData>>;

/** Generated Node Admin SDK operation action function for the 'GetNotificationById' Query. Allow users to execute without passing in DataConnect. */
export function getNotificationById(dc: DataConnect, vars: GetNotificationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetNotificationByIdData>>;
/** Generated Node Admin SDK operation action function for the 'GetNotificationById' Query. Allow users to pass in custom DataConnect instances. */
export function getNotificationById(vars: GetNotificationByIdVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetNotificationByIdData>>;

/** Generated Node Admin SDK operation action function for the 'ListActivityLogsByOrg' Query. Allow users to execute without passing in DataConnect. */
export function listActivityLogsByOrg(dc: DataConnect, vars: ListActivityLogsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListActivityLogsByOrgData>>;
/** Generated Node Admin SDK operation action function for the 'ListActivityLogsByOrg' Query. Allow users to pass in custom DataConnect instances. */
export function listActivityLogsByOrg(vars: ListActivityLogsByOrgVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListActivityLogsByOrgData>>;

/** Generated Node Admin SDK operation action function for the 'CountAllProjects' Query. Allow users to execute without passing in DataConnect. */
export function countAllProjects(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<CountAllProjectsData>>;
/** Generated Node Admin SDK operation action function for the 'CountAllProjects' Query. Allow users to pass in custom DataConnect instances. */
export function countAllProjects(options?: OperationOptions): Promise<ExecuteOperationResponse<CountAllProjectsData>>;

/** Generated Node Admin SDK operation action function for the 'CountAllTasks' Query. Allow users to execute without passing in DataConnect. */
export function countAllTasks(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<CountAllTasksData>>;
/** Generated Node Admin SDK operation action function for the 'CountAllTasks' Query. Allow users to pass in custom DataConnect instances. */
export function countAllTasks(options?: OperationOptions): Promise<ExecuteOperationResponse<CountAllTasksData>>;

