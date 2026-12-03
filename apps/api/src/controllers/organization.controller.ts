import { NextFunction, Request, Response } from 'express';
import { getStore } from '../repositories';
import * as orgService from '../services/organization.service';
import { hydrateActivityLogs } from '../services/activity.service';
import { BadRequestError } from '../utils/errors';
import { verifyAccessToken } from '../utils/crypto';

export async function listOrganizations(req: Request, res: Response, next: NextFunction) {
  try {
    const orgs = await orgService.listUserOrganizations(req.auth!.userId);
    res.json({ success: true, data: orgs });
  } catch (err) {
    next(err);
  }
}

export async function createOrganization(req: Request, res: Response, next: NextFunction) {
  try {
    const org = await orgService.createOrganization(req.auth!.userId, req.body);
    res.status(201).json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function getOrganization(req: Request, res: Response, next: NextFunction) {
  try {
    const org = await orgService.getOrganizationDetails(
      req.orgContext!.organizationId,
      req.orgContext!.role
    );
    res.json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function updateOrganization(req: Request, res: Response, next: NextFunction) {
  try {
    const org = await orgService.updateOrganization(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function uploadLogo(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new BadRequestError('Logo image file is required');
    }
    const org = await orgService.uploadOrganizationLogo(
      req.orgContext!.organizationId,
      req.file
    );
    res.json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function deleteOrganization(req: Request, res: Response, next: NextFunction) {
  try {
    await orgService.deleteOrganization(req.orgContext!.organizationId);
    res.json({ success: true, data: { deleted: true } });
  } catch (err) {
    next(err);
  }
}

export async function listMembers(req: Request, res: Response, next: NextFunction) {
  try {
    const members = await orgService.listOrganizationMembers(req.orgContext!.organizationId);
    res.json({ success: true, data: members });
  } catch (err) {
    next(err);
  }
}

export async function updateMember(req: Request, res: Response, next: NextFunction) {
  try {
    const member = await orgService.updateOrganizationMember(
      req.orgContext!.organizationId,
      String(req.params.memberId),
      req.auth!.userId,
      req.orgContext!.role,
      req.body
    );
    res.json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
}

export async function removeMember(req: Request, res: Response, next: NextFunction) {
  try {
    await orgService.removeOrganizationMember(
      req.orgContext!.organizationId,
      String(req.params.memberId),
      req.auth!.userId,
      req.orgContext!.role
    );
    res.json({ success: true, data: { removed: true } });
  } catch (err) {
    next(err);
  }
}

export async function listInvitations(req: Request, res: Response, next: NextFunction) {
  try {
    const invitations = await orgService.listInvitations(req.orgContext!.organizationId);
    res.json({ success: true, data: invitations });
  } catch (err) {
    next(err);
  }
}

export async function createInvitation(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await orgService.createInvitation(
      req.orgContext!.organizationId,
      req.auth!.userId,
      req.orgContext!.role,
      req.auth!.user,
      req.body
    );
    res.status(201).json({ success: true, data: result.invitation });
  } catch (err) {
    next(err);
  }
}

export async function resendInvitation(req: Request, res: Response, next: NextFunction) {
  try {
    const invitation = await orgService.resendInvitation(
      req.orgContext!.organizationId,
      String(req.params.invitationId),
      req.auth!.user
    );
    res.json({ success: true, data: invitation });
  } catch (err) {
    next(err);
  }
}

export async function revokeInvitation(req: Request, res: Response, next: NextFunction) {
  try {
    const invitation = await orgService.revokeInvitation(
      req.orgContext!.organizationId,
      String(req.params.invitationId)
    );
    res.json({ success: true, data: invitation });
  } catch (err) {
    next(err);
  }
}

export async function previewInvitation(req: Request, res: Response, next: NextFunction) {
  try {
    const token = String(req.query.token || '');
    if (!token) throw new BadRequestError('Invitation token is required');
    const preview = await orgService.getInvitationPreviewByToken(token);
    res.json({ success: true, data: preview });
  } catch (err) {
    next(err);
  }
}

export async function acceptInvitation(req: Request, res: Response, next: NextFunction) {
  try {
    let authenticatedUserId: string | undefined;
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const payload = verifyAccessToken(authHeader.slice(7).trim());
        authenticatedUserId = payload.sub;
      } catch {
        // Ignore invalid optional token and handle as unauthenticated
      }
    }

    const result = await orgService.acceptInvitation(req.body, authenticatedUserId);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function getAuditLogs(req: Request, res: Response, next: NextFunction) {
  try {
    const limit = Math.min(Number(req.query.limit || 50), 100);
    const logs = await getStore().activityLogs.findByOrg(
      req.orgContext!.organizationId,
      limit
    );
    res.json({ success: true, data: await hydrateActivityLogs(logs) });
  } catch (err) {
    next(err);
  }
}
