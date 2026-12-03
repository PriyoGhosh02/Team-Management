import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { getDashboardOverview } from '../services/dashboard.service';

const router = Router();
router.use(requireAuth);

router.get('/overview', requireOrgMember(), async (req, res, next) => {
  try {
    const overview = await getDashboardOverview(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: overview });
  } catch (err) {
    next(err);
  }
});

router.get('/project-stats', requireOrgMember(), async (req, res, next) => {
  try {
    const overview = await getDashboardOverview(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({
      success: true,
      data: {
        summary: {
          totalProjects: overview.summary.totalProjects,
          activeProjects: overview.summary.activeProjects,
          completedProjects: overview.summary.completedProjects,
        },
        projectCompletionRates: overview.projectCompletionRates,
        recentProjects: overview.recentProjects,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/task-stats', requireOrgMember(), async (req, res, next) => {
  try {
    const overview = await getDashboardOverview(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({
      success: true,
      data: {
        summary: {
          totalTasks: overview.summary.totalTasks,
          pendingTasks: overview.summary.pendingTasks,
          overdueTasks: overview.summary.overdueTasks,
          tasksCompletedThisWeek: overview.summary.tasksCompletedThisWeek,
        },
        taskStatusDistribution: overview.taskStatusDistribution,
        weeklyCompletionTrend: overview.weeklyCompletionTrend,
        teamWorkload: overview.teamWorkload,
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
