import { Router } from 'express';
import {
  addChecklistItemSchema,
  createChecklistSchema,
  createCommentSchema,
  createTaskSchema,
  reorderTaskSchema,
  updateChecklistItemSchema,
  updateTaskSchema,
} from '@strata/shared';
import * as commentController from '../controllers/comment.controller';
import * as taskController from '../controllers/task.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.get('/', requireOrgMember(), taskController.listTasks);
router.post(
  '/',
  requireOrgMember('task:create'),
  validateBody(createTaskSchema),
  taskController.createTask
);

router.get('/:taskId', requireOrgMember(), taskController.getTask);
router.patch(
  '/:taskId',
  requireOrgMember('task:update'),
  validateBody(updateTaskSchema),
  taskController.updateTask
);
router.patch(
  '/:taskId/reorder',
  requireOrgMember('task:move'),
  validateBody(reorderTaskSchema),
  taskController.reorderTask
);
router.delete('/:taskId', requireOrgMember('task:delete'), taskController.deleteTask);

// Checklists
router.post(
  '/:taskId/checklists',
  requireOrgMember('task:update'),
  validateBody(createChecklistSchema),
  taskController.createChecklist
);
router.post(
  '/:taskId/checklists/:checklistId/items',
  requireOrgMember('task:update'),
  validateBody(addChecklistItemSchema),
  taskController.addChecklistItem
);
router.patch(
  '/:taskId/checklists/:checklistId/items/:itemId',
  requireOrgMember('task:update'),
  validateBody(updateChecklistItemSchema),
  taskController.updateChecklistItem
);
router.delete(
  '/:taskId/checklists/:checklistId/items/:itemId',
  requireOrgMember('task:update'),
  taskController.deleteChecklistItem
);

// Task Comments
router.get('/:taskId/comments', requireOrgMember(), commentController.listTaskComments);
router.post(
  '/:taskId/comments',
  requireOrgMember('comment:create'),
  validateBody(createCommentSchema),
  commentController.createTaskComment
);

export default router;
