import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { getStore } from '../repositories';
import { getAccessibleProjectIds } from '../services/access.service';
import { toUserSummary } from '../utils/serializers';

const router = Router();
router.use(requireAuth);

router.get('/', requireOrgMember(), async (req, res, next) => {
  try {
    const q = String(req.query.q ?? '').trim();
    if (q.length < 1) {
      res.json({
        success: true,
        data: { projects: [], tasks: [], teams: [], members: [], comments: [] },
      });
      return;
    }

    const orgId = req.orgContext!.organizationId;
    const userId = req.auth!.userId;
    const role = req.orgContext!.role;
    const qLower = q.toLowerCase();

    const store = getStore();
    const accessibleProjectIds = await getAccessibleProjectIds(orgId, userId, role);
    const accessibleSet = new Set(accessibleProjectIds);

    const [allProjects, allTasks, allTeams, orgMembers, allComments] = await Promise.all([
      accessibleProjectIds.length ? store.projects.findByOrg(orgId) : [],
      accessibleProjectIds.length ? store.tasks.findByOrg(orgId) : [],
      role === 'guest' ? [] : store.teams.findByOrg(orgId),
      role === 'guest' ? [] : store.organizationMembers.findByOrg(orgId),
      accessibleProjectIds.length ? store.comments.findByOrg(orgId) : [],
    ]);

    const projects = allProjects
      .filter(
        (p) =>
          accessibleSet.has(p.id) &&
          (p.name.toLowerCase().includes(qLower) ||
            p.key.toLowerCase().includes(qLower) ||
            (p.description ?? '').toLowerCase().includes(qLower))
      )
      .slice(0, 8);

    const tasks = allTasks
      .filter(
        (t) =>
          accessibleSet.has(t.projectId) &&
          (t.title.toLowerCase().includes(qLower) ||
            t.identifier.toLowerCase().includes(qLower) ||
            (t.description ?? '').toLowerCase().includes(qLower))
      )
      .slice(0, 12);

    const teams = allTeams
      .filter(
        (t) =>
          t.name.toLowerCase().includes(qLower) ||
          (t.description ?? '').toLowerCase().includes(qLower)
      )
      .slice(0, 6);

    const comments = allComments
      .filter((c) => accessibleSet.has(c.projectId) && c.body.toLowerCase().includes(qLower))
      .slice(0, 8);

    const activeOrgMembers = orgMembers.filter((m) => m.status === 'active');
    let members: ReturnType<typeof toUserSummary>[] = [];
    if (activeOrgMembers.length > 0) {
      const userIds = Array.from(new Set(activeOrgMembers.map((m) => m.userId)));
      const orgUsers = await store.users.findByIds(userIds);
      members = orgUsers
        .filter(
          (u) =>
            u.name.toLowerCase().includes(qLower) ||
            u.email.toLowerCase().includes(qLower) ||
            (u.jobTitle ?? '').toLowerCase().includes(qLower)
        )
        .slice(0, 8)
        .map(toUserSummary);
    }

    res.json({
      success: true,
      data: {
        projects: projects.map((p) => ({
          id: p.id,
          name: p.name,
          key: p.key,
          status: p.status,
          color: p.color,
        })),
        tasks: tasks.map((t) => ({
          id: t.id,
          projectId: t.projectId,
          identifier: t.identifier,
          title: t.title,
          status: t.status,
          priority: t.priority,
        })),
        teams: teams.map((t) => ({
          id: t.id,
          name: t.name,
          color: t.color,
        })),
        members,
        comments: comments.map((c) => ({
          id: c.id,
          taskId: c.taskId,
          projectId: c.projectId,
          body: c.body.slice(0, 140),
          createdAt: c.createdAt.toISOString(),
        })),
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
