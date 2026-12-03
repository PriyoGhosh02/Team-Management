import { NextFunction, Request, Response } from 'express';
import * as authService from '../services/auth.service';
import { REFRESH_COOKIE_NAME } from '../middleware/auth';
import { getStore } from '../repositories';
import { toOrganizationDto, toUserDto } from '../utils/serializers';
import { BadRequestError } from '../utils/errors';

function getSessionMeta(req: Request) {
  return {
    userAgent: req.headers['user-agent'],
    ipAddress: req.ip,
  };
}

export function getCsrf(req: Request, res: Response): void {
  const csrfToken = authService.issueCsrfCookie(res);
  res.json({ success: true, data: { csrfToken } });
}

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.registerUser(req.body, getSessionMeta(req), res);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.loginUser(req.body, getSessionMeta(req), res);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function googleAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.loginWithGoogle(req.body, getSessionMeta(req), res);
    res.status(result.isNewUser ? 201 : 200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const rawToken = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    const result = await authService.rotateRefreshToken(rawToken, getSessionMeta(req), res);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const rawToken = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    await authService.logoutSession(rawToken, res);
    res.json({ success: true, data: { loggedOut: true } });
  } catch (err) {
    next(err);
  }
}

export async function logoutAll(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.logoutAllSessions(req.auth!.userId, res);
    res.json({ success: true, data: { loggedOutAll: true } });
  } catch (err) {
    next(err);
  }
}

export async function getSessions(req: Request, res: Response, next: NextFunction) {
  try {
    const sessions = await authService.listUserSessions(
      req.auth!.userId,
      req.auth!.sessionId
    );
    res.json({ success: true, data: sessions });
  } catch (err) {
    next(err);
  }
}

export async function deleteSession(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.revokeUserSession(req.auth!.userId, String(req.params.sessionId));
    res.json({ success: true, data: { revoked: true } });
  } catch (err) {
    next(err);
  }
}

export async function verifyEmail(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.verifyEmailToken(req.body.token);
    res.json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
}

export async function resendVerification(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.resendVerificationEmail(req.auth!.userId);
    res.json({ success: true, data: { sent: true } });
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.initiatePasswordReset(req.body.email);
    res.json({
      success: true,
      data: {
        message: 'If an account with that email exists, a password reset link has been sent.',
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.completePasswordReset(req.body);
    res.json({ success: true, data: { reset: true } });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction) {
  try {
    const store = getStore();
    const memberships = await store.organizationMembers.findActiveByUser(req.auth!.userId);
    const orgIds = memberships.map((m) => m.organizationId);
    const orgs = await store.organizations.listByIds(orgIds);
    const roleMap = new Map(memberships.map((m) => [m.organizationId, m.role]));

    res.json({
      success: true,
      data: {
        user: toUserDto(req.auth!.user),
        organizations: orgs.map((org) =>
          toOrganizationDto(org, { myRole: roleMap.get(org.id) })
        ),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.updateUserProfile(req.auth!.userId, req.body);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req: Request, res: Response, next: NextFunction) {
  try {
    await authService.changeUserPassword(
      req.auth!.userId,
      req.body,
      req.auth!.sessionId
    );
    res.json({ success: true, data: { updated: true } });
  } catch (err) {
    next(err);
  }
}

export async function uploadAvatar(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      throw new BadRequestError('Avatar image file is required');
    }
    const user = await authService.updateUserAvatar(req.auth!.userId, req.file);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}
