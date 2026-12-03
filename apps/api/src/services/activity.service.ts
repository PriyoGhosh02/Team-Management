import { ActivityActionType } from '@strata/shared';
import { getStore } from '../repositories';
import { ActivityLogRecord, UserRecord } from '../repositories/types';
import { toActivityLogDto } from '../utils/serializers';

export interface RecordActivityParams {
  organizationId: string;
  projectId?: string | null;
  taskId?: string | null;
  teamId?: string | null;
  actorId?: string | null;
  actionType: ActivityActionType;
  entityType: string;
  entityId: string;
  previousValue?: unknown;
  newValue?: unknown;
  metadata?: Record<string, unknown> | null;
}

export async function recordActivity(params: RecordActivityParams): Promise<ActivityLogRecord> {
  return getStore().activityLogs.create({
    organizationId: params.organizationId,
    projectId: params.projectId ?? null,
    taskId: params.taskId ?? null,
    teamId: params.teamId ?? null,
    actorId: params.actorId ?? null,
    actionType: params.actionType,
    entityType: params.entityType,
    entityId: params.entityId,
    previousValue: params.previousValue ?? null,
    newValue: params.newValue ?? null,
    metadata: params.metadata ?? null,
  });
}

export async function hydrateActivityLogs(logs: ActivityLogRecord[]) {
  const actorIds = Array.from(
    new Set(logs.map((l) => l.actorId).filter((v): v is string => Boolean(v)))
  );
  const users = actorIds.length ? await getStore().users.findByIds(actorIds) : [];
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));

  return logs.map((log) =>
    toActivityLogDto(log, log.actorId ? userMap.get(log.actorId) ?? null : null)
  );
}
