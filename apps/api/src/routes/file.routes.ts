import { Router } from 'express';
import * as fileController from '../controllers/file.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { attachmentUploadMiddleware } from '../middleware/upload';

const router = Router();

router.get('/', requireAuth, requireOrgMember(), fileController.listFiles);
router.post(
  '/upload',
  requireAuth,
  requireOrgMember('file:upload'),
  attachmentUploadMiddleware.single('file'),
  fileController.uploadFile
);
router.get('/:fileId/download', fileController.downloadFile);
router.delete(
  '/:fileId',
  requireAuth,
  requireOrgMember('file:delete_own'),
  fileController.deleteFile
);

export default router;
