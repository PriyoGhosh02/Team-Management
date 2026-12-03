import { NextFunction, Request, Response } from 'express';
import { PlatformRole } from '@strata/shared';
import { corsOriginList } from '../config/env';
import { getStore } from '../repositories';
import { UserRecord } from '../repositories/types';
import { verifyAccessToken } from '../utils/crypto';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';

export interface AuthContext {
  userId: string;
  platformRole: PlatformRole;
  sessionId: string;
  user: UserRecord;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
    }
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new UnauthorizedError('Missing or invalid authorization header');
    }
    const token = header.slice(7).trim();
    if (!token) {
      throw new UnauthorizedError('Missing access token');
    }

    let payload;
    try {
      payload = verifyAccessToken(token);
    } catch {
      throw new UnauthorizedError('Access token is invalid or expired', 'TOKEN_EXPIRED');
    }

    const user = await getStore().users.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedError('User account no longer exists');
    }

    req.auth = {
      userId: user.id,
      platformRole: user.platformRole,
      sessionId: payload.sid,
      user,
    };
    next();
  } catch (err) {
    next(err);
  }
}

export function requirePlatformAdmin(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (!req.auth || req.auth.platformRole !== 'platform_super_admin') {
    return next(new ForbiddenError('Platform Super Admin privileges required'));
  }
  next();
}

export const CSRF_COOKIE_NAME = 'strata_csrf';
export const REFRESH_COOKIE_NAME = 'strata_refresh';

/**
 * Validates double-submit CSRF token and Origin header on cookie-authenticated endpoints.
 */
export function requireCsrf(req: Request, _res: Response, next: NextFunction): void {
  const origin = req.headers.origin;
  if (origin && !corsOriginList.includes(origin)) {
    return next(new ForbiddenError('Untrusted request origin', 'CSRF_ORIGIN_MISMATCH'));
  }

  const cookieToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
  const headerToken = req.headers['x-csrf-token'];

  if (!cookieToken || typeof headerToken !== 'string' || cookieToken !== headerToken) {
    return next(new ForbiddenError('Invalid or missing CSRF token', 'CSRF_INVALID'));
  }

  next();
}
