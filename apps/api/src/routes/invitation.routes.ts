import { Router } from 'express';
import { acceptInvitationSchema } from '@strata/shared';
import * as orgController from '../controllers/organization.controller';
import { validateBody } from '../middleware/validate';

const router = Router();

router.get('/preview', orgController.previewInvitation);
router.post('/accept', validateBody(acceptInvitationSchema), orgController.acceptInvitation);

export default router;
