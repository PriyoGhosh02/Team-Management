import { DashboardOverviewDto, OrgRole } from '@strata/shared';
import { getStore } from '../repositories';
import { getAccessibleProjectIds } from './access.service';
import { hydrateActivityLogs } from './activity.service';
import { hydrateProjects } from './project.service';
import { hydrateTasks } from './task.service';

export async function getDashboardOverview(
  orgId: string,
  userId: string,
  orgRole: OrgRole
): Promise<DashboardOverviewDto> {
  const store = getStore();
  const [org, accessibleProjectIds] = await Promise.all([
    store.organizations.findById(orgId),
    getAccessibleProjectIds(orgId, userId, orgRole),
  ]);

  const statuses = (org?.settings?.customTaskStatuses ?? [])
    .slice()
    .sort((a, b) => a.order - b.order);
  const doneKeys = new Set(
    statuses.filter((s) => s.category === 'done').map((s) => s.key)
  );
  if (doneKeys.size === 0) doneKeys.add('done');

  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fourteenDaysAhead = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

  if (accessibleProjectIds.length === 0) {
    return {
      summary: {
        totalProjects: 0,
        activeProjects: 0,
        completedProjects: 0,
        totalTasks: 0,
        pendingTasks: 0,
        overdueTasks: 0,
        tasksCompletedThisWeek: 0,
      },
      taskStatusDistribution: statuses.map((s) => ({
        status: s.key,
        label: s.label,
        count: 0,
        color: s.color,
      })),
      projectCompletionRates: [],
      weeklyCompletionTrend: [],
      teamWorkload: [],
      recentActivity: [],
      upcomingDeadlines: [],
      myTasks: [],
      recentProjects: [],
    };
  }

  const accessibleSet = new Set(accessibleProjectIds);

  const [allOrgProjects, allOrgTasks, allOrgLogs, allOrgMembers] = await Promise.all([
    store.projects.findByOrg(orgId),
    store.tasks.findByOrg(orgId),
    store.activityLogs.findByOrg(orgId, 100),
    orgRole === 'guest' ? Promise.resolve([]) : store.organizationMembers.findByOrg(orgId),
  ]);

  const projects = allOrgProjects.filter((p) => accessibleSet.has(p.id));
  const allTasks = allOrgTasks.filter((t) => accessibleSet.has(t.projectId));

  const recentActivityDocs = allOrgLogs
    .filter((l) =>
      orgRole === 'guest'
        ? Boolean(l.projectId && accessibleSet.has(l.projectId))
        : !l.projectId || accessibleSet.has(l.projectId)
    )
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 15);

  const upcomingTaskDocs = allTasks
    .filter(
      (t) =>
        !doneKeys.has(t.status) &&
        t.dueDate !== null &&
        t.dueDate.getTime() >= now.getTime() &&
        t.dueDate.getTime() <= fourteenDaysAhead.getTime()
    )
    .sort((a, b) => a.dueDate!.getTime() - b.dueDate!.getTime())
    .slice(0, 10);

  const myTaskDocs = allTasks
    .filter((t) => t.assigneeId === userId && !doneKeys.has(t.status))
    .sort((a, b) => {
      const aDue = a.dueDate ? a.dueDate.getTime() : Number.MAX_SAFE_INTEGER;
      const bDue = b.dueDate ? b.dueDate.getTime() : Number.MAX_SAFE_INTEGER;
      if (aDue !== bDue) return aDue - bDue;
      return b.createdAt.getTime() - a.createdAt.getTime();
    })
    .slice(0, 8);

  const recentProjectDocs = projects
    .filter((p) => p.status !== 'archived')
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 6);

  const orgMembers = allOrgMembers.filter((m) => m.status === 'active' && m.role !== 'guest');

  const totalProjects = projects.filter((p) => p.status !== 'archived').length;
  const activeProjects = projects.filter(
    (p) => p.status === 'in_progress' || p.status === 'planning'
  ).length;
  const completedProjects = projects.filter((p) => p.status === 'completed').length;

  const totalTasks = allTasks.length;
  const pendingTasksList = allTasks.filter((t) => !doneKeys.has(t.status));
  const pendingTasks = pendingTasksList.length;
  const overdueTasks = pendingTasksList.filter(
    (t) => t.dueDate && t.dueDate.getTime() < now.getTime()
  ).length;
  const tasksCompletedThisWeek = allTasks.filter(
    (t) => doneKeys.has(t.status) && t.completedAt && t.completedAt >= sevenDaysAgo
  ).length;

  const countByStatus = new Map<string, number>();
  for (const t of allTasks) {
    countByStatus.set(t.status, (countByStatus.get(t.status) ?? 0) + 1);
  }
  const taskStatusDistribution = statuses.map((s) => ({
    status: s.key,
    label: s.label,
    count: countByStatus.get(s.key) ?? 0,
    color: s.color,
  }));

  const projectCompletionRates = projects
    .filter((p) => p.status !== 'archived')
    .slice(0, 8)
    .map((p) => {
      const pTasks = allTasks.filter((t) => t.projectId === p.id);
      const completed = pTasks.filter((t) => doneKeys.has(t.status)).length;
      const rate = pTasks.length > 0 ? Math.round((completed / pTasks.length) * 100) : 0;
      return {
        projectId: p.id,
        name: p.name,
        key: p.key,
        totalTasks: pTasks.length,
        completedTasks: completed,
        completionRate: rate,
      };
    });

  const weeklyCompletionTrend: DashboardOverviewDto['weeklyCompletionTrend'] = [];
  for (let i = 5; i >= 0; i -= 1) {
    const bucketEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
    const bucketStart = new Date(bucketEnd.getTime() - 7 * 24 * 60 * 60 * 1000);
    const label = bucketStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const created = allTasks.filter(
      (t) => t.createdAt >= bucketStart && t.createdAt < bucketEnd
    ).length;
    const completed = allTasks.filter(
      (t) =>
        t.completedAt &&
        t.completedAt >= bucketStart &&
        t.completedAt < bucketEnd
    ).length;
    weeklyCompletionTrend.push({ week: label, created, completed });
  }

  const memberUserIds = Array.from(new Set(orgMembers.map((m) => m.userId)));
  const memberUsers = memberUserIds.length ? await store.users.findByIds(memberUserIds) : [];
  const teamWorkload = memberUsers.map((u) => {
    const userTasks = allTasks.filter((t) => t.assigneeId === u.id);
    const completedCount = userTasks.filter((t) => doneKeys.has(t.status)).length;
    const overdueCount = userTasks.filter(
      (t) => !doneKeys.has(t.status) && t.dueDate && t.dueDate < now
    ).length;
    return {
      userId: u.id,
      name: u.name,
      avatarUrl: u.avatarUrl ?? null,
      assignedCount: userTasks.length,
      completedCount,
      overdueCount,
    };
  });

  const [recentActivity, upcomingDeadlines, myTasks, recentProjects] = await Promise.all([
    hydrateActivityLogs(recentActivityDocs),
    hydrateTasks(upcomingTaskDocs),
    hydrateTasks(myTaskDocs),
    hydrateProjects(recentProjectDocs),
  ]);

  return {
    summary: {
      totalProjects,
      activeProjects,
      completedProjects,
      totalTasks,
      pendingTasks,
      overdueTasks,
      tasksCompletedThisWeek,
    },
    taskStatusDistribution,
    projectCompletionRates,
    weeklyCompletionTrend,
    teamWorkload,
    recentActivity,
    upcomingDeadlines,
    myTasks,
    recentProjects,
  };
}
