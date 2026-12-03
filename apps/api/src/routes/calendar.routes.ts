import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { getStore, isValidEntityId } from '../repositories';
import { assertProjectAccess, getAccessibleProjectIds } from '../services/access.service';

const router = Router();
router.use(requireAuth);

export interface CalendarEventDto {
  id: string;
  title: string;
  date: string;
  kind: 'task_deadline' | 'task_start' | 'project_deadline' | 'project_start';
  projectId: string;
  projectKey: string;
  projectColor: string;
  taskId?: string;
  identifier?: string;
  status: string;
  priority: string;
  assigneeId?: string | null;
}

router.get('/events', requireOrgMember(), async (req, res, next) => {
  try {
    const orgId = req.orgContext!.organizationId;
    const userId = req.auth!.userId;
    const role = req.orgContext!.role;
    const projectIdParam = req.query.projectId as string | undefined;
    const assigneeIdParam = req.query.assigneeId as string | undefined;
    const startParam = req.query.start as string | undefined;
    const endParam = req.query.end as string | undefined;

    let projectIds: string[];
    if (projectIdParam && projectIdParam !== 'all') {
      await assertProjectAccess({
        organizationId: orgId,
        projectId: projectIdParam,
        userId,
        orgRole: role,
        mode: 'read',
      });
      projectIds = [projectIdParam];
    } else {
      projectIds = await getAccessibleProjectIds(orgId, userId, role);
    }

    if (projectIds.length === 0) {
      res.json({ success: true, data: [] });
      return;
    }

    const startDate = startParam ? new Date(startParam) : new Date(Date.now() - 45 * 86400000);
    const endDate = endParam ? new Date(endParam) : new Date(Date.now() + 90 * 86400000);
    const projectSet = new Set(projectIds);
    const store = getStore();

    const [allProjects, allTasks] = await Promise.all([
      store.projects.findByIds(projectIds),
      store.tasks.findByOrg(orgId),
    ]);

    const projectMap = new Map(allProjects.map((p) => [p.id, p]));
    const tasks = allTasks.filter((t) => {
      if (!projectSet.has(t.projectId)) return false;
      if (assigneeIdParam && assigneeIdParam !== 'all' && isValidEntityId(assigneeIdParam)) {
        if (t.assigneeId !== assigneeIdParam) return false;
      }
      return true;
    });

    const events: CalendarEventDto[] = [];

    for (const p of allProjects) {
      if (p.startDate && p.startDate >= startDate && p.startDate <= endDate) {
        events.push({
          id: `ps:${p.id}`,
          title: `${p.name} (Kickoff)`,
          date: p.startDate.toISOString(),
          kind: 'project_start',
          projectId: p.id,
          projectKey: p.key,
          projectColor: p.color,
          status: p.status,
          priority: p.priority,
        });
      }
      if (p.deadline && p.deadline >= startDate && p.deadline <= endDate) {
        events.push({
          id: `pd:${p.id}`,
          title: `${p.name} (Milestone Deadline)`,
          date: p.deadline.toISOString(),
          kind: 'project_deadline',
          projectId: p.id,
          projectKey: p.key,
          projectColor: p.color,
          status: p.status,
          priority: p.priority,
        });
      }
    }

    for (const t of tasks) {
      const proj = projectMap.get(t.projectId);
      if (t.dueDate && t.dueDate >= startDate && t.dueDate <= endDate) {
        events.push({
          id: `td:${t.id}`,
          title: `${t.identifier}: ${t.title}`,
          date: t.dueDate.toISOString(),
          kind: 'task_deadline',
          projectId: t.projectId,
          projectKey: proj?.key ?? 'TASK',
          projectColor: proj?.color ?? '#4f46e5',
          taskId: t.id,
          identifier: t.identifier,
          status: t.status,
          priority: t.priority,
          assigneeId: t.assigneeId ?? null,
        });
      }
    }

    events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
});

export default router;
