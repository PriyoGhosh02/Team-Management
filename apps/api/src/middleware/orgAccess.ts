import { NextFunction, Request, Response } from 'express';
import { OrgPermission, OrgRole, hasOrgPermission } from '@strata/shared';
import { getStore, isValidEntityId } from '../repositories';
import { OrganizationMemberRecord, OrganizationRecord } from '../repositories/types';
import { BadRequestError, ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/errors';

export interface OrgContext {
  organizationId: string;
  organization: OrganizationRecord;
  membership: OrganizationMemberRecord;
  role: OrgRole;
}

declare global {
  namespace Express {
    interface Request {
      orgContext?: OrgContext;
    }
  }
}

export function extractOrganizationId(req: Request): string | null {
  const fromParams = req.params.organizationId;
  const fromHeader = req.headers['x-organization-id'];
  const fromQuery = req.query.organizationId;

  const raw =
    (typeof fromParams === 'string' && fromParams) ||
    (typeof fromHeader === 'string' && fromHeader) ||
    (typeof fromQuery === 'string' && fromQuery) ||
    null;

  return raw ? raw.trim() : null;
}

export function requireOrgMember(requiredPermission?: OrgPermission) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new UnauthorizedError();
      }

      const organizationId = extractOrganizationId(req);
      if (!organizationId || !isValidEntityId(organizationId)) {
        throw new BadRequestError('Valid organizationId is required', 'INVALID_ORGANIZATION_ID');
      }

      const store = getStore();
      const [organization, membership] = await Promise.all([
        store.organizations.findById(organizationId),
        store.organizationMembers.findByOrgAndUser(organizationId, req.auth.userId),
      ]);

      if (!organization) {
        throw new NotFoundError('Organization not found');
      }

      if (!membership || membership.status !== 'active') {
        throw new ForbiddenError('You do not have access to this organization');
      }

      if (requiredPermission && !hasOrgPermission(membership.role, requiredPermission)) {
        throw new ForbiddenError(
          `Missing permission "${requiredPermission}" for this action`
        );
      }

      req.orgContext = {
        organizationId: organization.id,
        organization,
        membership,
        role: membership.role,
      };

      next();
    } catch (err) {
      next(err);
    }
  };
}
