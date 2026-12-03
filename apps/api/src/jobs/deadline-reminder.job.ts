import { logger } from '../config/logger';
import { getStore } from '../repositories';
import { createNotification } from '../services/notification.service';

export async function processUpcomingDeadlineReminders(): Promise<number> {
  const now = new Date();
  const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const store = getStore();

  const upcomingTasks = await store.tasks.findUpcomingForReminders(now, in24Hours);
  if (upcomingTasks.length === 0) return 0;

  const orgIds = Array.from(new Set(upcomingTasks.map((t) => t.organizationId)));
  const orgs = await store.organizations.listByIds(orgIds);
  const doneKeysByOrg = new Map<string, Set<string>>();
  for (const org of orgs) {
    const keys = org.settings.customTaskStatuses
      .filter((s) => s.category === 'done')
      .map((s) => s.key);
    doneKeysByOrg.set(org.id, new Set(keys.length ? keys : ['done']));
  }

  let sentCount = 0;
  for (const task of upcomingTasks) {
    const doneKeys = doneKeysByOrg.get(task.organizationId) ?? new Set(['done']);
    if (doneKeys.has(task.status)) continue;

    const claimed = await store.tasks.claimDeadlineReminder(task.id, now);
    if (!claimed || !task.assigneeId) continue;

    await createNotification({
      organizationId: task.organizationId,
      recipientId: task.assigneeId,
      type: 'deadline_approaching',
      title: `Deadline approaching: ${task.identifier}`,
      description: `"${task.title}" is due within 24 hours.`,
      entityType: 'task',
      entityId: task.id,
      actionUrl: `/projects/${task.projectId}?task=${task.id}`,
    });
    sentCount += 1;
  }

  return sentCount;
}

let timer: NodeJS.Timeout | null = null;

export function startDeadlineReminderJob(intervalMs = 15 * 60 * 1000): void {
  if (timer) return;
  timer = setInterval(() => {
    processUpcomingDeadlineReminders().catch((err) => {
      logger.error({ err }, 'Deadline reminder job failed');
    });
  }, intervalMs);
  timer.unref();
}

export function stopDeadlineReminderJob(): void {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
