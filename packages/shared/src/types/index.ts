import {
  ActivityActionType,
  InvitationStatus,
  NotificationType,
  OrgPlanTier,
  Priority,
  ProjectStatus,
  TaskStatusDefinition,
} from '../constants/statuses';
import { OrgRole, PlatformRole, ProjectMemberRole, TeamMemberRole } from '../constants/roles';

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  meta?: ApiMeta;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface NotificationPreferencesDto {
  taskAssigned: boolean;
  deadlineChanged: boolean;
  mentioned: boolean;
  invitation: boolean;
  statusChanged: boolean;
  projectAssigned: boolean;
  deadlineApproaching: boolean;
  emailDigest: boolean;
}

export interface UserSummaryDto {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  jobTitle?: string | null;
}

export interface UserDto extends UserSummaryDto {
  platformRole: PlatformRole;
  bio: string | null;
  isEmailVerified: boolean;
  notificationPreferences: NotificationPreferencesDto;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface OrganizationSettingsDto {
  customTaskStatuses: TaskStatusDefinition[];
  allowProjectManagerInvites: boolean;
  timezone: string;
  billingEmail: string | null;
  planTier: OrgPlanTier;
}

export interface OrganizationDto {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  logoUrl: string | null;
  ownerId: string;
  myRole?: OrgRole;
  memberCount?: number;
  projectCount?: number;
  settings: OrganizationSettingsDto;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationMemberDto {
  id: string;
  organizationId: string;
  user: UserSummaryDto;
  role: OrgRole;
  status: 'active' | 'suspended';
  joinedAt: string;
}

export interface InvitationDto {
  id: string;
  organizationId: string;
  organizationName?: string;
  email: string;
  role: OrgRole;
  projectIds: string[];
  status: InvitationStatus;
  invitedBy: UserSummaryDto | null;
  expiresAt: string;
  createdAt: string;
}

export interface TeamDto {
  id: string;
  organizationId: string;
  name: string;
  description: string | null;
  color: string;
  leader: UserSummaryDto | null;
  memberCount: number;
  projectCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMemberDto {
  id: string;
  teamId: string;
  user: UserSummaryDto;
  role: TeamMemberRole;
  joinedAt: string;
}

export interface LabelDto {
  id: string;
  organizationId: string;
  projectId: string | null;
  name: string;
  color: string;
}

export interface ProjectDto {
  id: string;
  organizationId: string;
  name: string;
  key: string;
  description: string | null;
  status: ProjectStatus;
  priority: Priority;
  startDate: string | null;
  deadline: string | null;
  manager: UserSummaryDto | null;
  team: { id: string; name: string; color: string } | null;
  color: string;
  isPrivate: boolean;
  progress: number;
  taskCount: number;
  completedTaskCount: number;
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMemberDto {
  id: string;
  projectId: string;
  user: UserSummaryDto;
  role: ProjectMemberRole;
  createdAt: string;
}

export interface TaskChecklistItemDto {
  id: string;
  text: string;
  completed: boolean;
  completedAt: string | null;
  order: number;
}

export interface TaskChecklistDto {
  id: string;
  taskId: string;
  title: string;
  items: TaskChecklistItemDto[];
}

export interface TaskDto {
  id: string;
  organizationId: string;
  projectId: string;
  project?: { id: string; name: string; key: string; color: string } | null;
  identifier: string;
  title: string;
  description: string | null;
  status: string;
  priority: Priority;
  order: number;
  assignee: UserSummaryDto | null;
  reporter: UserSummaryDto | null;
  startDate: string | null;
  dueDate: string | null;
  estimatedHours: number | null;
  labels: LabelDto[];
  checklistTotal: number;
  checklistCompleted: number;
  commentCount: number;
  attachmentCount: number;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskCommentDto {
  id: string;
  taskId: string;
  projectId: string;
  author: UserSummaryDto;
  parentId: string | null;
  body: string;
  mentions: UserSummaryDto[];
  editedAt: string | null;
  createdAt: string;
}

export interface AttachmentDto {
  id: string;
  organizationId: string;
  projectId: string;
  taskId: string | null;
  commentId: string | null;
  uploadedBy: UserSummaryDto;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageProvider: 'local' | 's3' | 'cloudinary' | 'firebase';
  downloadUrl: string;
  createdAt: string;
}

export interface NotificationDto {
  id: string;
  organizationId: string;
  recipientId: string;
  actor: UserSummaryDto | null;
  type: NotificationType;
  title: string;
  description: string;
  entityType: 'project' | 'task' | 'comment' | 'invitation' | 'team';
  entityId: string;
  actionUrl: string | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface ActivityLogDto {
  id: string;
  organizationId: string;
  projectId: string | null;
  taskId: string | null;
  teamId: string | null;
  actor: UserSummaryDto | null;
  actionType: ActivityActionType;
  entityType: string;
  entityId: string;
  previousValue: unknown;
  newValue: unknown;
  metadata: Record<string, unknown> | null;
  createdAt: string;
}

export interface DashboardOverviewDto {
  summary: {
    totalProjects: number;
    activeProjects: number;
    completedProjects: number;
    totalTasks: number;
    pendingTasks: number;
    overdueTasks: number;
    tasksCompletedThisWeek: number;
  };
  taskStatusDistribution: Array<{ status: string; label: string; count: number; color: string }>;
  projectCompletionRates: Array<{
    projectId: string;
    name: string;
    key: string;
    totalTasks: number;
    completedTasks: number;
    completionRate: number;
  }>;
  weeklyCompletionTrend: Array<{ week: string; completed: number; created: number }>;
  teamWorkload: Array<{
    userId: string;
    name: string;
    avatarUrl: string | null;
    assignedCount: number;
    completedCount: number;
    overdueCount: number;
  }>;
  recentActivity: ActivityLogDto[];
  upcomingDeadlines: TaskDto[];
  myTasks: TaskDto[];
  recentProjects: ProjectDto[];
}

export interface ServerToClientEvents {
  'task:created': (payload: { task: TaskDto }) => void;
  'task:updated': (payload: { task: TaskDto }) => void;
  'task:deleted': (payload: { taskId: string; projectId: string; organizationId: string }) => void;
  'task:statusChanged': (payload: {
    task: TaskDto;
    previousStatus: string;
    newStatus: string;
  }) => void;
  'comment:created': (payload: { comment: TaskCommentDto; taskId: string; projectId: string }) => void;
  'notification:created': (payload: { notification: NotificationDto }) => void;
  'project:updated': (payload: { project: ProjectDto }) => void;
  'member:joined': (payload: { organizationId: string; member: OrganizationMemberDto }) => void;
}

export interface ClientToServerEvents {
  'join:organization': (
    organizationId: string,
    ack?: (res: { ok: boolean; error?: string }) => void
  ) => void;
  'leave:organization': (organizationId: string) => void;
  'join:project': (
    projectId: string,
    ack?: (res: { ok: boolean; error?: string }) => void
  ) => void;
  'leave:project': (projectId: string) => void;
}
