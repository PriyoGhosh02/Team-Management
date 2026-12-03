export const PROJECT_STATUSES = [
  'planning',
  'in_progress',
  'on_hold',
  'completed',
  'archived',
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: 'Planning',
  in_progress: 'In Progress',
  on_hold: 'On Hold',
  completed: 'Completed',
  archived: 'Archived',
};

export const PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export const TASK_STATUS_CATEGORIES = ['todo', 'in_progress', 'done'] as const;
export type TaskStatusCategory = (typeof TASK_STATUS_CATEGORIES)[number];

export interface TaskStatusDefinition {
  key: string;
  label: string;
  color: string;
  category: TaskStatusCategory;
  order: number;
}

export const DEFAULT_TASK_STATUSES: TaskStatusDefinition[] = [
  { key: 'backlog', label: 'Backlog', color: '#64748b', category: 'todo', order: 0 },
  { key: 'todo', label: 'To Do', color: '#3b82f6', category: 'todo', order: 1 },
  { key: 'in_progress', label: 'In Progress', color: '#6366f1', category: 'in_progress', order: 2 },
  { key: 'in_review', label: 'In Review', color: '#f59e0b', category: 'in_progress', order: 3 },
  { key: 'done', label: 'Done', color: '#10b981', category: 'done', order: 4 },
];

export const INVITATION_STATUSES = ['pending', 'accepted', 'revoked', 'expired'] as const;
export type InvitationStatus = (typeof INVITATION_STATUSES)[number];

export const NOTIFICATION_TYPES = [
  'task_assigned',
  'deadline_changed',
  'comment_mentioned',
  'project_invitation',
  'task_status_changed',
  'project_assigned_to_team',
  'deadline_approaching',
] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export const ACTIVITY_ACTION_TYPES = [
  'project.created',
  'project.updated',
  'project.archived',
  'project.restored',
  'project.deleted',
  'task.created',
  'task.updated',
  'task.assigned',
  'task.status_changed',
  'task.priority_changed',
  'task.deadline_updated',
  'task.deleted',
  'comment.added',
  'comment.updated',
  'comment.deleted',
  'member.invited',
  'member.joined',
  'member.role_updated',
  'member.removed',
  'team.created',
  'team.updated',
  'team.deleted',
  'file.uploaded',
  'file.deleted',
  'auth.refresh_reuse_detected',
] as const;
export type ActivityActionType = (typeof ACTIVITY_ACTION_TYPES)[number];

export const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_AVATAR_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
] as const;

export const ALLOWED_ATTACHMENT_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/zip',
  'application/x-zip-compressed',
] as const;

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.docx',
  '.xlsx',
  '.zip',
] as const;

export const ORG_PLAN_TIERS = ['free', 'pro', 'business', 'enterprise'] as const;
export type OrgPlanTier = (typeof ORG_PLAN_TIERS)[number];
