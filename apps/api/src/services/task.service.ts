import {
  AddChecklistItemInput,
  CreateChecklistInput,
  CreateTaskInput,
  OrgRole,
  ReorderTaskInput,
  TaskDto,
  UpdateChecklistItemInput,
  UpdateTaskInput,
} from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { LabelRecord, ProjectRecord, TaskRecord, UserRecord } from '../repositories/types';
import { emitToOrganization, emitToProject } from '../sockets';
import { BadRequestError, ForbiddenError, NotFoundError } from '../utils/errors';
import { toTaskChecklistDto, toTaskDto } from '../utils/serializers';
import { assertProjectAccess, getAccessibleProjectIds } from './access.service';
import { hydrateActivityLogs, recordActivity } from './activity.service';
import { createNotification } from './notification.service';

export async function hydrateTasks(tasks: TaskRecord[]): Promise<TaskDto[]> {
  if (tasks.length === 0) return [];

  const store = getStore();
  const taskIdSet = new Set(tasks.map((t) => t.id));
  const projectIds = Array.from(new Set(tasks.map((t) => t.projectId)));
  const orgIds = Array.from(new Set(tasks.map((t) => t.organizationId)));
  const userIds = Array.from(
    new Set(
      tasks
        .flatMap((t) => [t.assigneeId, t.reporterId])
        .filter((v): v is string => Boolean(v))
    )
  );
  const labelIds = Array.from(new Set(tasks.flatMap((t) => t.labelIds)));

  const [projects, users, labels, checklistsPerOrg, commentsPerOrg, attachmentsPerOrg] =
    await Promise.all([
      store.projects.findByIds(projectIds),
      userIds.length ? store.users.findByIds(userIds) : [],
      labelIds.length ? store.labels.findByIds(labelIds) : [],
      Promise.all(orgIds.map((oid) => store.checklists.findByOrg(oid))),
      Promise.all(orgIds.map((oid) => store.comments.findByOrg(oid))),
      Promise.all(orgIds.map((oid) => store.attachments.findByOrg(oid))),
    ]);

  const projectMap = new Map<string, ProjectRecord>(projects.map((p) => [p.id, p]));
  const userMap = new Map<string, UserRecord>(users.map((u) => [u.id, u]));
  const labelMap = new Map<string, LabelRecord>(labels.map((l) => [l.id, l]));

  const commentMap = new Map<string, number>();
  for (const list of commentsPerOrg) {
    for (const c of list) {
      if (taskIdSet.has(c.taskId)) {
        commentMap.set(c.taskId, (commentMap.get(c.taskId) ?? 0) + 1);
      }
    }
  }

  const attachMap = new Map<string, number>();
  for (const list of attachmentsPerOrg) {
    for (const a of list) {
      if (a.taskId && taskIdSet.has(a.taskId)) {
        attachMap.set(a.taskId, (attachMap.get(a.taskId) ?? 0) + 1);
      }
    }
  }

  const checklistStats = new Map<string, { total: number; completed: number }>();
  for (const list of checklistsPerOrg) {
    for (const cl of list) {
      if (!taskIdSet.has(cl.taskId)) continue;
      const cur = checklistStats.get(cl.taskId) ?? { total: 0, completed: 0 };
      cur.total += cl.items.length;
      cur.completed += cl.items.filter((i) => i.completed).length;
      checklistStats.set(cl.taskId, cur);
    }
  }

  return tasks.map((task) => {
    const proj = projectMap.get(task.projectId);
    const clStat = checklistStats.get(task.id) ?? { total: 0, completed: 0 };

    return toTaskDto(task, {
      project: proj
        ? { id: proj.id, name: proj.name, key: proj.key, color: proj.color }
        : null,
      assignee: task.assigneeId ? userMap.get(task.assigneeId) ?? null : null,
      reporter: task.reporterId ? userMap.get(task.reporterId) ?? null : null,
      labels: task.labelIds
        .map((id) => labelMap.get(id))
        .filter((l): l is LabelRecord => Boolean(l)),
      checklistTotal: clStat.total,
      checklistCompleted: clStat.completed,
      commentCount: commentMap.get(task.id) ?? 0,
      attachmentCount: attachMap.get(task.id) ?? 0,
    });
  });
}

async function isDoneStatus(orgId: string, statusKey: string): Promise<boolean> {
  const org = await getStore().organizations.findById(orgId);
  const def = org?.settings?.customTaskStatuses?.find((s) => s.key === statusKey);
  return def ? def.category === 'done' : statusKey === 'done';
}

export async function listTasks(
  orgId: string,
  userId: string,
  orgRole: OrgRole,
  filters: {
    projectId?: string;
    assigneeId?: string;
    status?: string;
    priority?: string;
    teamId?: string;
    labelId?: string;
    dueBefore?: string;
    dueAfter?: string;
    search?: string;
    mine?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }
) {
  const store = getStore();
  let projectFilterIds: string[];
  if (filters.projectId) {
    await assertProjectAccess({
      organizationId: orgId,
      projectId: filters.projectId,
      userId,
      orgRole,
      mode: 'read',
    });
    projectFilterIds = [filters.projectId];
  } else {
    projectFilterIds = await getAccessibleProjectIds(orgId, userId, orgRole);
  }

  if (filters.teamId && isValidEntityId(filters.teamId) && projectFilterIds.length > 0) {
    const teamProjects = await store.projects.findByIds(projectFilterIds);
    projectFilterIds = teamProjects
      .filter((p) => p.teamId === filters.teamId)
      .map((p) => p.id);
  }

  if (projectFilterIds.length === 0) {
    return { items: [], meta: { page: 1, limit: filters.limit ?? 50, total: 0, totalPages: 0 } };
  }

  const projectSet = new Set(projectFilterIds);
  let tasks = filters.projectId
    ? await store.tasks.findByProject(filters.projectId, orgId)
    : await store.tasks.findByOrg(orgId);

  tasks = tasks.filter((t) => projectSet.has(t.projectId));

  if (filters.mine) {
    tasks = tasks.filter((t) => t.assigneeId === userId);
  } else if (filters.assigneeId) {
    if (filters.assigneeId === 'unassigned') {
      tasks = tasks.filter((t) => t.assigneeId === null);
    } else if (isValidEntityId(filters.assigneeId)) {
      tasks = tasks.filter((t) => t.assigneeId === filters.assigneeId);
    }
  }

  if (filters.status && filters.status !== 'all') {
    tasks = tasks.filter((t) => t.status === filters.status);
  }
  if (filters.priority && filters.priority !== 'all') {
    tasks = tasks.filter((t) => t.priority === filters.priority);
  }
  if (filters.labelId && isValidEntityId(filters.labelId)) {
    tasks = tasks.filter((t) => t.labelIds.includes(filters.labelId!));
  }
  if (filters.dueBefore) {
    const beforeMs = new Date(filters.dueBefore).getTime();
    tasks = tasks.filter((t) => t.dueDate !== null && t.dueDate.getTime() <= beforeMs);
  }
  if (filters.dueAfter) {
    const afterMs = new Date(filters.dueAfter).getTime();
    tasks = tasks.filter((t) => t.dueDate !== null && t.dueDate.getTime() >= afterMs);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    tasks = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.identifier.toLowerCase().includes(q) ||
        (t.description ?? '').toLowerCase().includes(q)
    );
  }

  const page = Math.max(1, filters.page ?? 1);
  const limit = Math.min(200, Math.max(1, filters.limit ?? 100));
  const skip = (page - 1) * limit;

  const allowedSortFields = new Set(['order', 'dueDate', 'priority', 'createdAt', 'updatedAt']);
  const sortField = filters.sortBy && allowedSortFields.has(filters.sortBy) ? filters.sortBy : 'order';
  const dir = filters.sortOrder === 'desc' ? -1 : 1;

  tasks.sort((a, b) => {
    let cmp = 0;
    if (sortField === 'order') {
      cmp = a.order - b.order;
    } else if (sortField === 'dueDate') {
      const aTime = a.dueDate ? a.dueDate.getTime() : Number.MAX_SAFE_INTEGER;
      const bTime = b.dueDate ? b.dueDate.getTime() : Number.MAX_SAFE_INTEGER;
      cmp = aTime - bTime;
    } else if (sortField === 'priority') {
      cmp = a.priority.localeCompare(b.priority);
    } else if (sortField === 'createdAt') {
      cmp = a.createdAt.getTime() - b.createdAt.getTime();
    } else if (sortField === 'updatedAt') {
      cmp = a.updatedAt.getTime() - b.updatedAt.getTime();
    }
    if (cmp !== 0) return cmp * dir;
    return a.createdAt.getTime() - b.createdAt.getTime();
  });

  const total = tasks.length;
  const pagedTasks = tasks.slice(skip, skip + limit);
  const items = await hydrateTasks(pagedTasks);

  return {
    items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function createTask(
  orgId: string,
  actorId: string,
  actorName: string,
  orgRole: OrgRole,
  input: CreateTaskInput
) {
  await assertProjectAccess({
    organizationId: orgId,
    projectId: input.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const store = getStore();
  if (input.assigneeId) {
    const member = await store.organizationMembers.findByOrgAndUser(orgId, input.assigneeId);
    if (!member || member.status !== 'active') {
      throw new BadRequestError('Assignee must be an active member of this organization');
    }
  }

  const done = await isDoneStatus(orgId, input.status);
  const updatedProject = await store.projects.incrementTaskCounter(input.projectId, orgId);
  if (!updatedProject) throw new NotFoundError('Project not found');

  const existingProjectTasks = await store.tasks.findByProject(updatedProject.id, orgId);
  const columnOrders = existingProjectTasks
    .filter((t) => t.status === input.status)
    .map((t) => t.order);
  const maxOrder = columnOrders.length > 0 ? Math.max(...columnOrders) : 0;
  const nextOrder = maxOrder + 1000;
  const identifier = `${updatedProject.key}-${updatedProject.taskCounter}`;

  const task = await store.tasks.create({
    organizationId: orgId,
    projectId: updatedProject.id,
    identifier,
    title: input.title,
    description: input.description ?? null,
    status: input.status,
    priority: input.priority,
    order: nextOrder,
    assigneeId: input.assigneeId ?? null,
    reporterId: actorId,
    startDate: input.startDate ? new Date(input.startDate) : null,
    dueDate: input.dueDate ? new Date(input.dueDate) : null,
    estimatedHours: input.estimatedHours ?? null,
    labelIds: input.labelIds ?? [],
    completedAt: done ? new Date() : null,
  });

  await recordActivity({
    organizationId: orgId,
    projectId: updatedProject.id,
    taskId: task.id,
    actorId,
    actionType: 'task.created',
    entityType: 'task',
    entityId: task.id,
    newValue: { identifier: task.identifier, title: task.title, status: task.status },
  });

  if (task.assigneeId) {
    await recordActivity({
      organizationId: orgId,
      projectId: updatedProject.id,
      taskId: task.id,
      actorId,
      actionType: 'task.assigned',
      entityType: 'task',
      entityId: task.id,
      newValue: { assigneeId: task.assigneeId },
    });

    await createNotification({
      organizationId: orgId,
      recipientId: task.assigneeId,
      actorId,
      type: 'task_assigned',
      title: `Task assigned: ${task.identifier}`,
      description: `${actorName} assigned "${task.title}" to you.`,
      entityType: 'task',
      entityId: task.id,
      actionUrl: `/projects/${task.projectId}?task=${task.id}`,
    });
  }

  const [dto] = await hydrateTasks([task]);
  emitToProject(task.projectId, 'task:created', { task: dto! });
  emitToOrganization(orgId, 'task:created', { task: dto! });
  return dto!;
}

export async function getTaskDetail(
  orgId: string,
  taskId: string,
  userId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId,
    orgRole,
    mode: 'read',
  });

  const [hydrated, checklists, orgLogs] = await Promise.all([
    hydrateTasks([task]),
    store.checklists.findByTask(task.id),
    store.activityLogs.findByOrg(orgId, 200),
  ]);

  checklists.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const activityLogs = orgLogs
    .filter((l) => l.taskId === task.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 40);

  return {
    task: hydrated[0]!,
    checklists: checklists.map(toTaskChecklistDto),
    activity: await hydrateActivityLogs(activityLogs),
  };
}

export async function updateTask(
  orgId: string,
  taskId: string,
  actorId: string,
  actorName: string,
  orgRole: OrgRole,
  input: UpdateTaskInput
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const existing = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!existing) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: existing.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const prevStatus = existing.status;
  const prevPriority = existing.priority;
  const prevAssignee = existing.assigneeId ?? null;
  const prevDueDate = existing.dueDate ? existing.dueDate.toISOString() : null;

  const patch: Parameters<typeof store.tasks.updateById>[1] = {};

  if (input.assigneeId !== undefined) {
    if (input.assigneeId) {
      const m = await store.organizationMembers.findByOrgAndUser(orgId, input.assigneeId);
      if (!m || m.status !== 'active') {
        throw new BadRequestError('Assignee is not an active organization member');
      }
      patch.assigneeId = input.assigneeId;
    } else {
      patch.assigneeId = null;
    }
  }

  if (input.title !== undefined) patch.title = input.title;
  if (input.description !== undefined) patch.description = input.description;
  if (input.priority !== undefined) patch.priority = input.priority;
  if (input.startDate !== undefined) {
    patch.startDate = input.startDate ? new Date(input.startDate) : null;
  }
  if (input.dueDate !== undefined) {
    patch.dueDate = input.dueDate ? new Date(input.dueDate) : null;
    patch.deadlineReminderSentAt = null;
  }
  if (input.estimatedHours !== undefined) patch.estimatedHours = input.estimatedHours;
  if (input.labelIds !== undefined) {
    patch.labelIds = input.labelIds;
  }
  if (input.order !== undefined) patch.order = input.order;

  if (input.status !== undefined && input.status !== prevStatus) {
    patch.status = input.status;
    const done = await isDoneStatus(orgId, input.status);
    patch.completedAt = done ? new Date() : null;
  }

  const task = (await store.tasks.updateById(existing.id, patch)) ?? existing;

  const activityEntries: Array<Parameters<typeof recordActivity>[0]> = [];
  if (input.status && input.status !== prevStatus) {
    activityEntries.push({
      organizationId: orgId,
      projectId: task.projectId,
      taskId: task.id,
      actorId,
      actionType: 'task.status_changed',
      entityType: 'task',
      entityId: task.id,
      previousValue: { status: prevStatus },
      newValue: { status: task.status },
    });
  }
  if (input.priority && input.priority !== prevPriority) {
    activityEntries.push({
      organizationId: orgId,
      projectId: task.projectId,
      taskId: task.id,
      actorId,
      actionType: 'task.priority_changed',
      entityType: 'task',
      entityId: task.id,
      previousValue: { priority: prevPriority },
      newValue: { priority: task.priority },
    });
  }
  const nextAssignee = task.assigneeId ?? null;
  if (input.assigneeId !== undefined && nextAssignee !== prevAssignee) {
    activityEntries.push({
      organizationId: orgId,
      projectId: task.projectId,
      taskId: task.id,
      actorId,
      actionType: 'task.assigned',
      entityType: 'task',
      entityId: task.id,
      previousValue: { assigneeId: prevAssignee },
      newValue: { assigneeId: nextAssignee },
    });
  }
  const nextDueDate = task.dueDate ? task.dueDate.toISOString() : null;
  if (input.dueDate !== undefined && nextDueDate !== prevDueDate) {
    activityEntries.push({
      organizationId: orgId,
      projectId: task.projectId,
      taskId: task.id,
      actorId,
      actionType: 'task.deadline_updated',
      entityType: 'task',
      entityId: task.id,
      previousValue: { dueDate: prevDueDate },
      newValue: { dueDate: nextDueDate },
    });
  }
  if (activityEntries.length === 0) {
    activityEntries.push({
      organizationId: orgId,
      projectId: task.projectId,
      taskId: task.id,
      actorId,
      actionType: 'task.updated',
      entityType: 'task',
      entityId: task.id,
      newValue: { title: task.title },
    });
  }
  await Promise.all(activityEntries.map((entry) => recordActivity(entry)));

  const actionUrl = `/projects/${task.projectId}?task=${task.id}`;
  if (nextAssignee && nextAssignee !== prevAssignee) {
    await createNotification({
      organizationId: orgId,
      recipientId: nextAssignee,
      actorId,
      type: 'task_assigned',
      title: `Assigned to ${task.identifier}`,
      description: `${actorName} assigned "${task.title}" to you.`,
      entityType: 'task',
      entityId: task.id,
      actionUrl,
    });
  }
  if (input.dueDate !== undefined && nextDueDate !== prevDueDate && task.assigneeId) {
    await createNotification({
      organizationId: orgId,
      recipientId: task.assigneeId,
      actorId,
      type: 'deadline_changed',
      title: `Deadline updated on ${task.identifier}`,
      description: `${actorName} updated the due date for "${task.title}".`,
      entityType: 'task',
      entityId: task.id,
      actionUrl,
    });
  }
  if (input.status && input.status !== prevStatus) {
    const notifyTargets = new Set<string>();
    if (task.assigneeId) notifyTargets.add(task.assigneeId);
    if (task.reporterId) notifyTargets.add(task.reporterId);
    await Promise.all(
      Array.from(notifyTargets).map((recipientId) =>
        createNotification({
          organizationId: orgId,
          recipientId,
          actorId,
          type: 'task_status_changed',
          title: `${task.identifier} moved to ${task.status}`,
          description: `${actorName} changed status of "${task.title}" from ${prevStatus} to ${task.status}.`,
          entityType: 'task',
          entityId: task.id,
          actionUrl,
        })
      )
    );
  }

  const [dto] = await hydrateTasks([task]);
  emitToProject(task.projectId, 'task:updated', { task: dto! });
  emitToOrganization(orgId, 'task:updated', { task: dto! });

  if (input.status && input.status !== prevStatus) {
    emitToProject(task.projectId, 'task:statusChanged', {
      task: dto!,
      previousStatus: prevStatus,
      newStatus: task.status,
    });
  }

  return dto!;
}

export async function reorderTask(
  orgId: string,
  taskId: string,
  actorId: string,
  actorName: string,
  orgRole: OrgRole,
  input: ReorderTaskInput
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const prevStatus = task.status;
  const targetStatus = input.status;
  const done = await isDoneStatus(orgId, targetStatus);

  const projectTasks = await store.tasks.findByProject(task.projectId, orgId);
  const columnTasks = projectTasks
    .filter((t) => t.status === targetStatus && t.id !== task.id)
    .sort((a, b) =>
      a.order !== b.order ? a.order - b.order : a.createdAt.getTime() - b.createdAt.getTime()
    );

  const clampedIdx = Math.max(0, Math.min(input.targetIndex, columnTasks.length));
  columnTasks.splice(clampedIdx, 0, task);

  let updatedTask = task;
  await Promise.all(
    columnTasks.map(async (t, index) => {
      const newOrder = (index + 1) * 1000;
      if (t.id === task.id) {
        const res = await store.tasks.updateById(task.id, {
          status: targetStatus,
          order: newOrder,
          ...(targetStatus !== prevStatus ? { completedAt: done ? new Date() : null } : {}),
        });
        if (res) updatedTask = res;
      } else if (t.order !== newOrder) {
        await store.tasks.updateById(t.id, { order: newOrder });
      }
    })
  );

  if (targetStatus !== prevStatus) {
    await recordActivity({
      organizationId: orgId,
      projectId: updatedTask.projectId,
      taskId: updatedTask.id,
      actorId,
      actionType: 'task.status_changed',
      entityType: 'task',
      entityId: updatedTask.id,
      previousValue: { status: prevStatus },
      newValue: { status: targetStatus },
    });

    const targets = new Set<string>();
    if (updatedTask.assigneeId) targets.add(updatedTask.assigneeId);
    if (updatedTask.reporterId) targets.add(updatedTask.reporterId);
    await Promise.all(
      Array.from(targets).map((recipientId) =>
        createNotification({
          organizationId: orgId,
          recipientId,
          actorId,
          type: 'task_status_changed',
          title: `${updatedTask.identifier} moved to ${targetStatus}`,
          description: `${actorName} moved "${updatedTask.title}" from ${prevStatus} to ${targetStatus}.`,
          entityType: 'task',
          entityId: updatedTask.id,
          actionUrl: `/projects/${updatedTask.projectId}?task=${updatedTask.id}`,
        })
      )
    );
  }

  const [dto] = await hydrateTasks([updatedTask]);
  emitToProject(updatedTask.projectId, 'task:updated', { task: dto! });
  emitToOrganization(orgId, 'task:updated', { task: dto! });
  if (targetStatus !== prevStatus) {
    emitToProject(updatedTask.projectId, 'task:statusChanged', {
      task: dto!,
      previousStatus: prevStatus,
      newStatus: targetStatus,
    });
  }

  return dto!;
}

export async function deleteTask(
  orgId: string,
  taskId: string,
  actorId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  if (
    orgRole === 'team_member' &&
    task.reporterId !== actorId &&
    task.assigneeId !== actorId
  ) {
    throw new ForbiddenError('Team members can only delete tasks they created or are assigned to');
  }

  await store.tasks.updateById(task.id, { deletedAt: new Date() });

  await recordActivity({
    organizationId: orgId,
    projectId: task.projectId,
    taskId: task.id,
    actorId,
    actionType: 'task.deleted',
    entityType: 'task',
    entityId: task.id,
    previousValue: { identifier: task.identifier, title: task.title },
  });

  emitToProject(task.projectId, 'task:deleted', {
    taskId: task.id,
    projectId: task.projectId,
    organizationId: orgId,
  });
}

export async function createChecklist(
  orgId: string,
  taskId: string,
  actorId: string,
  orgRole: OrgRole,
  input: CreateChecklistInput
) {
  if (!isValidEntityId(taskId)) throw new NotFoundError('Task not found');
  const store = getStore();
  const task = await store.tasks.findByIdAndOrg(taskId, orgId);
  if (!task) throw new NotFoundError('Task not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: task.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const checklist = await store.checklists.create({
    organizationId: orgId,
    projectId: task.projectId,
    taskId: task.id,
    title: input.title,
    items: (input.items ?? []).map((item, idx) => ({
      text: item.text,
      completed: item.completed,
      completedAt: item.completed ? new Date() : null,
      completedBy: item.completed ? actorId : null,
      order: idx,
    })),
  });

  return toTaskChecklistDto(checklist);
}

export async function addChecklistItem(
  orgId: string,
  taskId: string,
  checklistId: string,
  actorId: string,
  orgRole: OrgRole,
  input: AddChecklistItemInput
) {
  if (!isValidEntityId(taskId) || !isValidEntityId(checklistId)) {
    throw new NotFoundError('Checklist not found');
  }
  const store = getStore();
  const checklist = await store.checklists.findByIdAndTask(checklistId, taskId, orgId);
  if (!checklist) throw new NotFoundError('Checklist not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: checklist.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const updated =
    (await store.checklists.addItem(checklist.id, {
      text: input.text,
      order: checklist.items.length,
    })) ?? checklist;

  return toTaskChecklistDto(updated);
}

export async function updateChecklistItem(
  orgId: string,
  taskId: string,
  checklistId: string,
  itemId: string,
  actorId: string,
  orgRole: OrgRole,
  input: UpdateChecklistItemInput
) {
  if (!isValidEntityId(taskId) || !isValidEntityId(checklistId)) {
    throw new NotFoundError('Checklist not found');
  }
  const store = getStore();
  const checklist = await store.checklists.findByIdAndTask(checklistId, taskId, orgId);
  if (!checklist) throw new NotFoundError('Checklist not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: checklist.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const item = checklist.items.find((i) => i.id === itemId);
  if (!item) throw new NotFoundError('Checklist item not found');

  const patch: Parameters<typeof store.checklists.updateItem>[2] = {};
  if (input.text !== undefined) patch.text = input.text;
  if (input.completed !== undefined) {
    patch.completed = input.completed;
    patch.completedAt = input.completed ? new Date() : null;
    patch.completedBy = input.completed ? actorId : null;
  }

  const updated = (await store.checklists.updateItem(checklist.id, itemId, patch)) ?? checklist;
  return toTaskChecklistDto(updated);
}

export async function deleteChecklistItem(
  orgId: string,
  taskId: string,
  checklistId: string,
  itemId: string,
  actorId: string,
  orgRole: OrgRole
) {
  if (!isValidEntityId(taskId) || !isValidEntityId(checklistId)) {
    throw new NotFoundError('Checklist not found');
  }
  const store = getStore();
  const checklist = await store.checklists.findByIdAndTask(checklistId, taskId, orgId);
  if (!checklist) throw new NotFoundError('Checklist not found');

  await assertProjectAccess({
    organizationId: orgId,
    projectId: checklist.projectId,
    userId: actorId,
    orgRole,
    mode: 'contribute',
  });

  const updated = (await store.checklists.deleteItem(checklist.id, itemId)) ?? checklist;
  return toTaskChecklistDto(updated);
}
