import { Router } from 'express';
import { updateCommentSchema } from '@strata/shared';
import * as commentController from '../controllers/comment.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.patch(
  '/:commentId',
  requireOrgMember('comment:edit_own'),
  validateBody(updateCommentSchema),
  commentController.updateComment
);
router.delete(
  '/:commentId',
  requireOrgMember('comment:delete_own'),
  commentController.deleteComment
);

export default router;
