import { Router } from 'express';
import adminRoutes from './admin.routes';
import authRoutes from './auth.routes';
import calendarRoutes from './calendar.routes';
import commentRoutes from './comment.routes';
import dashboardRoutes from './dashboard.routes';
import fileRoutes from './file.routes';
import invitationRoutes from './invitation.routes';
import labelRoutes from './label.routes';
import mediaRoutes from './media.routes';
import notificationRoutes from './notification.routes';
import organizationRoutes from './organization.routes';
import projectRoutes from './project.routes';
import searchRoutes from './search.routes';
import taskRoutes from './task.routes';
import teamRoutes from './team.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
    },
  });
});

router.use('/auth', authRoutes);
router.use('/organizations', organizationRoutes);
router.use('/invitations', invitationRoutes);
router.use('/teams', teamRoutes);
router.use('/projects', projectRoutes);
router.use('/labels', labelRoutes);
router.use('/tasks', taskRoutes);
router.use('/comments', commentRoutes);
router.use('/files', fileRoutes);
router.use('/media', mediaRoutes);
router.use('/notifications', notificationRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/calendar', calendarRoutes);
router.use('/search', searchRoutes);
router.use('/admin', adminRoutes);

export default router;
