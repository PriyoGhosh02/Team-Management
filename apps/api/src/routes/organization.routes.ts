import { Router } from 'express';
import {
  createInvitationSchema,
  createOrganizationSchema,
  updateOrganizationMemberSchema,
  updateOrganizationSchema,
} from '@strata/shared';
import * as orgController from '../controllers/organization.controller';
import { requireAuth } from '../middleware/auth';
import { requireOrgMember } from '../middleware/orgAccess';
import { imageUploadMiddleware } from '../middleware/upload';
import { validateBody } from '../middleware/validate';

const router = Router();

router.use(requireAuth);

router.get('/', orgController.listOrganizations);
router.post('/', validateBody(createOrganizationSchema), orgController.createOrganization);

router.get('/:organizationId', requireOrgMember(), orgController.getOrganization);
router.patch(
  '/:organizationId',
  requireOrgMember('org:update'),
  validateBody(updateOrganizationSchema),
  orgController.updateOrganization
);
router.post(
  '/:organizationId/logo',
  requireOrgMember('org:update'),
  imageUploadMiddleware.single('logo'),
  orgController.uploadLogo
);
router.delete(
  '/:organizationId',
  requireOrgMember('org:delete'),
  orgController.deleteOrganization
);

router.get(
  '/:organizationId/members',
  requireOrgMember('member:view'),
  orgController.listMembers
);
router.patch(
  '/:organizationId/members/:memberId',
  requireOrgMember('member:update_role'),
  validateBody(updateOrganizationMemberSchema),
  orgController.updateMember
);
router.delete(
  '/:organizationId/members/:memberId',
  requireOrgMember('member:remove'),
  orgController.removeMember
);

router.get(
  '/:organizationId/invitations',
  requireOrgMember('member:invite'),
  orgController.listInvitations
);
router.post(
  '/:organizationId/invitations',
  requireOrgMember('member:invite'),
  validateBody(createInvitationSchema),
  orgController.createInvitation
);
router.post(
  '/:organizationId/invitations/:invitationId/resend',
  requireOrgMember('member:invite'),
  orgController.resendInvitation
);
router.delete(
  '/:organizationId/invitations/:invitationId',
  requireOrgMember('member:invite'),
  orgController.revokeInvitation
);

router.get(
  '/:organizationId/audit-logs',
  requireOrgMember('org:view_audit'),
  orgController.getAuditLogs
);

export default router;
