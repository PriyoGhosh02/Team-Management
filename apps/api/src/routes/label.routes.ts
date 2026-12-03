import { Router } from 'express';
import { createLabelSchema, updateLabelSchema } from '@strata/shared';
import * as projectController from '../controllers/project.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.get('/', requireOrgMember(), projectController.listLabels);
router.post(
  '/',
  requireOrgMember('task:create'),
  validateBody(createLabelSchema),
  projectController.createLabel
);
router.patch(
  '/:labelId',
  requireOrgMember('task:update'),
  validateBody(updateLabelSchema),
  projectController.updateLabel
);
router.delete('/:labelId', requireOrgMember('task:update'), projectController.deleteLabel);

export default router;
