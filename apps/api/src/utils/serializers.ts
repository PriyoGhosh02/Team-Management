import {
  ActivityLogDto,
  InvitationDto,
  LabelDto,
  NotificationDto,
  OrganizationDto,
  OrganizationMemberDto,
  OrgRole,
  ProjectDto,
  ProjectMemberDto,
  TaskChecklistDto,
  TaskCommentDto,
  TaskDto,
  TeamDto,
  TeamMemberDto,
  UserDto,
  UserSummaryDto,
} from '@strata/shared';
import {
  ActivityLogRecord,
  InvitationRecord,
  LabelRecord,
  NotificationRecord,
  OrganizationMemberRecord,
  OrganizationRecord,
  ProjectMemberRecord,
  ProjectRecord,
  TaskChecklistRecord,
  TaskCommentRecord,
  TaskRecord,
  TeamMemberRecord,
  TeamRecord,
  UserRecord,
} from '../repositories/types';

export function idToString(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    if ('id' in val && (val as { id?: unknown }).id) {
      return String((val as { id: unknown }).id);
    }
    if ('_id' in val && (val as { _id?: unknown })._id) {
      return String((val as { _id: unknown })._id);
    }
    if ('toHexString' in val && typeof (val as { toHexString?: unknown }).toHexString === 'function') {
      return (val as { toHexString: () => string }).toHexString();
    }
  }
  return String(val);
}

export function toUserSummary(user: Partial<UserRecord> & { _id?: unknown }): UserSummaryDto {
  return {
    id: idToString(user.id ?? user._id),
    name: user.name ?? 'Unknown User',
    email: user.email ?? '',
    avatarUrl: user.avatarUrl ?? null,
    jobTitle: user.jobTitle ?? null,
  };
}

export function toUserDto(user: UserRecord): UserDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? null,
    jobTitle: user.jobTitle ?? null,
    bio: user.bio ?? null,
    platformRole: user.platformRole,
    isEmailVerified: user.isEmailVerified,
    notificationPreferences: user.notificationPreferences,
    lastLoginAt: user.lastLoginAt ? user.lastLoginAt.toISOString() : null,
    createdAt: user.createdAt.toISOString(),
  };
}

export function toOrganizationDto(
  org: OrganizationRecord,
  extras?: { myRole?: OrgRole; memberCount?: number; projectCount?: number }
): OrganizationDto {
  return {
    id: org.id,
    name: org.name,
    slug: org.slug,
    description: org.description ?? null,
    logoUrl: org.logoUrl ?? null,
    ownerId: org.ownerId,
    myRole: extras?.myRole,
    memberCount: extras?.memberCount,
    projectCount: extras?.projectCount,
    settings: org.settings,
    createdAt: org.createdAt.toISOString(),
    updatedAt: org.updatedAt.toISOString(),
  };
}

export function toOrganizationMemberDto(
  member: OrganizationMemberRecord,
  user: UserRecord
): OrganizationMemberDto {
  return {
    id: member.id,
    organizationId: member.organizationId,
    user: toUserSummary(user),
    role: member.role,
    status: member.status,
    joinedAt: member.joinedAt.toISOString(),
  };
}

export function toInvitationDto(
  inv: InvitationRecord,
  extras?: { organizationName?: string; invitedBy?: UserRecord | null }
): InvitationDto {
  return {
    id: inv.id,
    organizationId: inv.organizationId,
    organizationName: extras?.organizationName,
    email: inv.email,
    role: inv.role,
    projectIds: inv.projectIds ?? [],
    status: inv.status,
    invitedBy: extras?.invitedBy ? toUserSummary(extras.invitedBy) : null,
    expiresAt: inv.expiresAt.toISOString(),
    createdAt: inv.createdAt.toISOString(),
  };
}

export function toTeamDto(
  team: TeamRecord,
  extras?: { leader?: UserRecord | null; memberCount?: number; projectCount?: number }
): TeamDto {
  return {
    id: team.id,
    organizationId: team.organizationId,
    name: team.name,
    description: team.description ?? null,
    color: team.color,
    leader: extras?.leader ? toUserSummary(extras.leader) : null,
    memberCount: extras?.memberCount ?? 0,
    projectCount: extras?.projectCount ?? 0,
    createdAt: team.createdAt.toISOString(),
    updatedAt: team.updatedAt.toISOString(),
  };
}

export function toTeamMemberDto(member: TeamMemberRecord, user: UserRecord): TeamMemberDto {
  return {
    id: member.id,
    teamId: member.teamId,
    user: toUserSummary(user),
    role: member.role,
    joinedAt: member.joinedAt.toISOString(),
  };
}

export function toLabelDto(label: LabelRecord): LabelDto {
  return {
    id: label.id,
    organizationId: label.organizationId,
    projectId: label.projectId ?? null,
    name: label.name,
    color: label.color,
  };
}

export function toProjectDto(
  project: ProjectRecord,
  extras?: {
    manager?: UserRecord | null;
    team?: { id: string; name: string; color: string } | null;
    taskCount?: number;
    completedTaskCount?: number;
    memberCount?: number;
  }
): ProjectDto {
  const taskCount = extras?.taskCount ?? 0;
  const completedTaskCount = extras?.completedTaskCount ?? 0;
  const progress =
    taskCount > 0
      ? Math.round((completedTaskCount / taskCount) * 100)
      : project.status === 'completed'
        ? 100
        : 0;

  return {
    id: project.id,
    organizationId: project.organizationId,
    name: project.name,
    key: project.key,
    description: project.description ?? null,
    status: project.status,
    priority: project.priority,
    startDate: project.startDate ? project.startDate.toISOString() : null,
    deadline: project.deadline ? project.deadline.toISOString() : null,
    manager: extras?.manager ? toUserSummary(extras.manager) : null,
    team: extras?.team ?? null,
    color: project.color,
    isPrivate: project.isPrivate,
    progress,
    taskCount,
    completedTaskCount,
    memberCount: extras?.memberCount ?? 0,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  };
}

export function toProjectMemberDto(member: ProjectMemberRecord, user: UserRecord): ProjectMemberDto {
  return {
    id: member.id,
    projectId: member.projectId,
    user: toUserSummary(user),
    role: member.role,
    createdAt: member.createdAt.toISOString(),
  };
}

export function toTaskChecklistDto(cl: TaskChecklistRecord): TaskChecklistDto {
  return {
    id: cl.id,
    taskId: cl.taskId,
    title: cl.title,
    items: (cl.items ?? [])
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((item) => ({
        id: item.id,
        text: item.text,
        completed: item.completed,
        completedAt: item.completedAt ? item.completedAt.toISOString() : null,
        order: item.order,
      })),
  };
}

export function toTaskDto(
  task: TaskRecord,
  extras?: {
    project?: { id: string; name: string; key: string; color: string } | null;
    assignee?: UserRecord | null;
    reporter?: UserRecord | null;
    labels?: LabelRecord[];
    checklistTotal?: number;
    checklistCompleted?: number;
    commentCount?: number;
    attachmentCount?: number;
  }
): TaskDto {
  return {
    id: task.id,
    organizationId: task.organizationId,
    projectId: task.projectId,
    project: extras?.project ?? null,
    identifier: task.identifier,
    title: task.title,
    description: task.description ?? null,
    status: task.status,
    priority: task.priority,
    order: task.order,
    assignee: extras?.assignee ? toUserSummary(extras.assignee) : null,
    reporter: extras?.reporter ? toUserSummary(extras.reporter) : null,
    startDate: task.startDate ? task.startDate.toISOString() : null,
    dueDate: task.dueDate ? task.dueDate.toISOString() : null,
    estimatedHours: task.estimatedHours ?? null,
    labels: (extras?.labels ?? []).map(toLabelDto),
    checklistTotal: extras?.checklistTotal ?? 0,
    checklistCompleted: extras?.checklistCompleted ?? 0,
    commentCount: extras?.commentCount ?? 0,
    attachmentCount: extras?.attachmentCount ?? 0,
    completedAt: task.completedAt ? task.completedAt.toISOString() : null,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export function toTaskCommentDto(
  comment: TaskCommentRecord,
  author: UserRecord,
  mentions: UserRecord[] = []
): TaskCommentDto {
  return {
    id: comment.id,
    taskId: comment.taskId,
    projectId: comment.projectId,
    author: toUserSummary(author),
    parentId: comment.parentId ?? null,
    body: comment.body,
    mentions: mentions.map(toUserSummary),
    editedAt: comment.editedAt ? comment.editedAt.toISOString() : null,
    createdAt: comment.createdAt.toISOString(),
  };
}

export function toNotificationDto(
  notification: NotificationRecord,
  actor?: UserRecord | null
): NotificationDto {
  return {
    id: notification.id,
    organizationId: notification.organizationId,
    recipientId: notification.recipientId,
    actor: actor ? toUserSummary(actor) : null,
    type: notification.type,
    title: notification.title,
    description: notification.description,
    entityType: notification.entityType,
    entityId: notification.entityId,
    actionUrl: notification.actionUrl ?? null,
    isRead: notification.isRead,
    readAt: notification.readAt ? notification.readAt.toISOString() : null,
    createdAt: notification.createdAt.toISOString(),
  };
}

export function toActivityLogDto(
  log: ActivityLogRecord,
  actor?: UserRecord | null
): ActivityLogDto {
  return {
    id: log.id,
    organizationId: log.organizationId,
    projectId: log.projectId ?? null,
    taskId: log.taskId ?? null,
    teamId: log.teamId ?? null,
    actor: actor ? toUserSummary(actor) : null,
    actionType: log.actionType,
    entityType: log.entityType,
    entityId: log.entityId,
    previousValue: log.previousValue ?? null,
    newValue: log.newValue ?? null,
    metadata: log.metadata ?? null,
    createdAt: log.createdAt.toISOString(),
  };
}
