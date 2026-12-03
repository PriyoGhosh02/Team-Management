import { NotificationPreferencesDto, NotificationType } from '@strata/shared';
import { getStore } from '../repositories';
import { UserRecord } from '../repositories/types';
import { emitToUser } from '../sockets';
import { toNotificationDto } from '../utils/serializers';

const PREF_BY_TYPE: Record<NotificationType, keyof NotificationPreferencesDto> = {
  task_assigned: 'taskAssigned',
  deadline_changed: 'deadlineChanged',
  comment_mentioned: 'mentioned',
  project_invitation: 'invitation',
  task_status_changed: 'statusChanged',
  project_assigned_to_team: 'projectAssigned',
  deadline_approaching: 'deadlineApproaching',
};

export interface CreateNotificationParams {
  organizationId: string;
  recipientId: string;
  actorId?: string | null;
  type: NotificationType;
  title: string;
  description: string;
  entityType: 'project' | 'task' | 'comment' | 'invitation' | 'team';
  entityId: string;
  actionUrl?: string | null;
}

export async function createNotification(params: CreateNotificationParams) {
  const recipientIdStr = params.recipientId;
  const actorIdStr = params.actorId ?? null;

  if (actorIdStr && recipientIdStr === actorIdStr) {
    return null;
  }

  const store = getStore();
  const recipient = await store.users.findById(recipientIdStr);
  if (!recipient) return null;

  const prefKey = PREF_BY_TYPE[params.type];
  if (prefKey && recipient.notificationPreferences?.[prefKey] === false) {
    return null;
  }

  const notification = await store.notifications.create({
    organizationId: params.organizationId,
    recipientId: recipientIdStr,
    actorId: actorIdStr,
    type: params.type,
    title: params.title,
    description: params.description,
    entityType: params.entityType,
    entityId: params.entityId,
    actionUrl: params.actionUrl ?? null,
  });

  let actor: UserRecord | null = null;
  if (actorIdStr) {
    actor = await store.users.findById(actorIdStr);
  }

  const dto = toNotificationDto(notification, actor);
  emitToUser(recipientIdStr, 'notification:created', { notification: dto });
  return dto;
}
