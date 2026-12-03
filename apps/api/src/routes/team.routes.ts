import { Router } from 'express';
import { addTeamMemberSchema, createTeamSchema, updateTeamSchema } from '@strata/shared';
import * as teamController from '../controllers/team.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.get('/', requireOrgMember('team:view'), teamController.listTeams);
router.post(
  '/',
  requireOrgMember('team:create'),
  validateBody(createTeamSchema),
  teamController.createTeam
);
router.get('/:teamId', requireOrgMember('team:view'), teamController.getTeam);
router.patch(
  '/:teamId',
  requireOrgMember('team:update'),
  validateBody(updateTeamSchema),
  teamController.updateTeam
);
router.delete('/:teamId', requireOrgMember('team:delete'), teamController.deleteTeam);

router.post(
  '/:teamId/members',
  requireOrgMember('team:manage_members'),
  validateBody(addTeamMemberSchema),
  teamController.addMember
);
router.delete(
  '/:teamId/members/:userId',
  requireOrgMember('team:manage_members'),
  teamController.removeMember
);

export default router;
