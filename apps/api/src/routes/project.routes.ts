import { Router } from 'express';
import {
  addProjectMemberSchema,
  createProjectSchema,
  updateProjectSchema,
} from '@strata/shared';
import * as projectController from '../controllers/project.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.get('/', requireOrgMember(), projectController.listProjects);
router.post(
  '/',
  requireOrgMember('project:create'),
  validateBody(createProjectSchema),
  projectController.createProject
);

router.get('/:projectId', requireOrgMember(), projectController.getProject);
router.patch(
  '/:projectId',
  requireOrgMember('project:update'),
  validateBody(updateProjectSchema),
  projectController.updateProject
);
router.post(
  '/:projectId/archive',
  requireOrgMember('project:archive'),
  projectController.archiveProject
);
router.post(
  '/:projectId/restore',
  requireOrgMember('project:archive'),
  projectController.restoreProject
);
router.delete(
  '/:projectId',
  requireOrgMember('project:delete'),
  projectController.deleteProject
);

router.post(
  '/:projectId/members',
  requireOrgMember('project:manage_members'),
  validateBody(addProjectMemberSchema),
  projectController.addMember
);
router.delete(
  '/:projectId/members/:userId',
  requireOrgMember('project:manage_members'),
  projectController.removeMember
);

router.get('/:projectId/activity', requireOrgMember(), projectController.getActivity);

export default router;
