import { Router } from 'express';
import { requireAuth, requirePlatformAdmin } from '../middleware/auth';
import { getStore } from '../repositories';
import { toOrganizationDto } from '../utils/serializers';

const router = Router();
router.use(requireAuth, requirePlatformAdmin);

router.get('/overview', async (_req, res, next) => {
  try {
    const store = getStore();
    const [totalUsers, totalOrganizations, totalProjects, totalTasks, recentOrgs] =
      await Promise.all([
        store.users.countActive(),
        store.organizations.countActive(),
        store.projects.countActiveAll(),
        store.tasks.countActiveAll(),
        store.organizations.listRecent(25),
      ]);

    res.json({
      success: true,
      data: {
        totals: { totalUsers, totalOrganizations, totalProjects, totalTasks },
        organizations: recentOrgs.map((org) => toOrganizationDto(org)),
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
