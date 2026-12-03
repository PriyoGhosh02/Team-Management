import crypto from 'node:crypto';
import { CookieOptions, Response } from 'express';
import {
  ChangePasswordInput,
  GoogleAuthInput,
  LoginInput,
  RegisterInput,
  ResetPasswordInput,
  UpdateProfileInput,
} from '@strata/shared';
import { env } from '../config/env';
import { getFirebaseAuth } from '../config/firebase';
import { logger } from '../config/logger';
import { CSRF_COOKIE_NAME, REFRESH_COOKIE_NAME } from '../middleware/auth';
import { getStore } from '../repositories';
import { UserRecord } from '../repositories/types';
import {
  generateRandomToken,
  hashPassword,
  sha256,
  signAccessToken,
  verifyPassword,
} from '../utils/crypto';
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../utils/errors';
import { toOrganizationDto, toUserDto } from '../utils/serializers';
import { emailService } from './email.service';
import { getProviderInstance, storageService } from './storage/storage.service';

export interface SessionMeta {
  userAgent?: string;
  ipAddress?: string;
}

function getRefreshCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: env.COOKIE_SECURE || env.NODE_ENV === 'production',
    sameSite: env.COOKIE_SAME_SITE,
    path: '/api/auth',
    maxAge: env.REFRESH_TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

function getCsrfCookieOptions(): CookieOptions {
  return {
    httpOnly: false,
    secure: env.COOKIE_SECURE || env.NODE_ENV === 'production',
    sameSite: env.COOKIE_SAME_SITE,
    path: '/',
    maxAge: env.REFRESH_TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  };
}

export function issueCsrfCookie(res: Response): string {
  const csrfToken = generateRandomToken(24);
  res.cookie(CSRF_COOKIE_NAME, csrfToken, getCsrfCookieOptions());
  return csrfToken;
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie(REFRESH_COOKIE_NAME, {
    path: '/api/auth',
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  });
  res.clearCookie(CSRF_COOKIE_NAME, {
    path: '/',
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  });
}

async function createUniqueSlug(baseName: string): Promise<string> {
  const store = getStore();
  const base =
    baseName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'workspace';
  let slug = base;
  let attempt = 0;
  while (await store.organizations.existsBySlug(slug)) {
    attempt += 1;
    slug = `${base}-${crypto.randomBytes(2).toString('hex')}`;
    if (attempt > 10) {
      slug = `${base}-${Date.now()}`;
      break;
    }
  }
  return slug;
}

async function issueSessionTokens(
  user: UserRecord,
  meta: SessionMeta,
  res: Response,
  existingFamilyId?: string
) {
  const store = getStore();
  const familyId = existingFamilyId ?? crypto.randomUUID();
  const rawRefresh = generateRandomToken(48);
  const refreshHash = sha256(rawRefresh);
  const expiresAt = new Date(
    Date.now() + env.REFRESH_TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000
  );

  const tokenDoc = await store.refreshTokens.create({
    userId: user.id,
    familyId,
    tokenHash: refreshHash,
    expiresAt,
    userAgent: meta.userAgent ?? null,
    ipAddress: meta.ipAddress ?? null,
  });

  const accessToken = signAccessToken({
    sub: user.id,
    platformRole: user.platformRole,
    sid: tokenDoc.id,
  });

  res.cookie(REFRESH_COOKIE_NAME, rawRefresh, getRefreshCookieOptions());
  const csrfToken = issueCsrfCookie(res);

  return { accessToken, csrfToken };
}

export async function registerUser(
  input: RegisterInput,
  meta: SessionMeta,
  res: Response
) {
  const store = getStore();
  const existing = await store.users.findByEmail(input.email.toLowerCase());
  if (existing) {
    throw new ConflictError('An account with this email already exists', 'EMAIL_TAKEN');
  }

  const passwordHash = await hashPassword(input.password);
  const rawVerificationToken = generateRandomToken(32);
  const verificationHash = sha256(rawVerificationToken);
  const verificationExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const orgName = input.organizationName?.trim() || `${input.name.split(' ')[0]}'s Workspace`;
  const slug = await createUniqueSlug(orgName);

  const user = await store.users.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    isEmailVerified: false,
    emailVerificationTokenHash: verificationHash,
    emailVerificationExpiresAt: verificationExpiry,
    lastLoginAt: new Date(),
  });

  const { organization } = await store.organizations.createWithOwner({
    name: orgName,
    slug,
    ownerId: user.id,
  });

  await emailService.sendVerificationEmail(user.email, user.name, rawVerificationToken);

  const { accessToken, csrfToken } = await issueSessionTokens(user, meta, res);

  return {
    accessToken,
    csrfToken,
    user: toUserDto(user),
    organization: toOrganizationDto(organization, { myRole: 'org_owner' }),
  };
}

export async function loginUser(
  input: LoginInput,
  meta: SessionMeta,
  res: Response
) {
  const store = getStore();
  const user = await store.users.findByEmail(input.email.toLowerCase(), true);

  if (!user || !user.passwordHash) {
    throw new UnauthorizedError('Invalid email or password', 'INVALID_CREDENTIALS');
  }

  const matches = await verifyPassword(input.password, user.passwordHash);
  if (!matches) {
    throw new UnauthorizedError('Invalid email or password', 'INVALID_CREDENTIALS');
  }

  const updated = (await store.users.updateById(user.id, { lastLoginAt: new Date() })) ?? user;

  const { accessToken, csrfToken } = await issueSessionTokens(updated, meta, res);

  return {
    accessToken,
    csrfToken,
    user: toUserDto(updated),
  };
}

export async function loginWithGoogle(
  input: GoogleAuthInput,
  meta: SessionMeta,
  res: Response
) {
  let decoded;
  try {
    decoded = await getFirebaseAuth().verifyIdToken(input.idToken);
  } catch (err) {
    logger.warn({ err }, 'Failed to verify Firebase Google ID token');
    throw new UnauthorizedError(
      'Google authentication token is invalid or expired',
      'INVALID_GOOGLE_TOKEN'
    );
  }

  if (!decoded.email || decoded.email_verified === false) {
    throw new UnauthorizedError(
      'Google account must include a verified email address',
      'EMAIL_NOT_VERIFIED'
    );
  }

  const store = getStore();
  const email = decoded.email.toLowerCase();
  const pictureUrl = typeof decoded.picture === 'string' && decoded.picture ? decoded.picture : null;

  let user = await store.users.findByEmail(email);
  let isNewUser = false;

  if (user) {
    const patch: Parameters<typeof store.users.updateById>[1] = {
      lastLoginAt: new Date(),
    };
    if (!user.isEmailVerified) {
      patch.isEmailVerified = true;
      patch.emailVerificationTokenHash = null;
      patch.emailVerificationExpiresAt = null;
    }
    if (!user.avatarUrl && pictureUrl) {
      patch.avatarUrl = pictureUrl;
    }
    user = (await store.users.updateById(user.id, patch)) ?? user;
  } else {
    isNewUser = true;
    const rawName = (decoded.name ?? email.split('@')[0] ?? 'WorkSphere User').trim();
    const displayName = rawName.length >= 2 ? rawName.slice(0, 80) : `${rawName} User`;
    const passwordHash = await hashPassword(generateRandomToken(32));
    const orgName =
      input.organizationName?.trim() || `${displayName.split(' ')[0]}'s Workspace`;
    const slug = await createUniqueSlug(orgName);

    user = await store.users.create({
      name: displayName,
      email,
      passwordHash,
      isEmailVerified: true,
      lastLoginAt: new Date(),
    });

    if (pictureUrl) {
      user = (await store.users.updateById(user.id, { avatarUrl: pictureUrl })) ?? user;
    }

    await store.organizations.createWithOwner({
      name: orgName,
      slug,
      ownerId: user.id,
    });
  }

  const { accessToken, csrfToken } = await issueSessionTokens(user, meta, res);

  return {
    accessToken,
    csrfToken,
    user: toUserDto(user),
    isNewUser,
  };
}

export async function rotateRefreshToken(
  rawToken: string | undefined,
  meta: SessionMeta,
  res: Response
) {
  if (!rawToken) {
    throw new UnauthorizedError('Refresh token is missing', 'MISSING_REFRESH_TOKEN');
  }

  const store = getStore();
  const tokenHash = sha256(rawToken);
  const existing = await store.refreshTokens.findByHash(tokenHash);

  if (!existing) {
    clearAuthCookies(res);
    throw new UnauthorizedError('Invalid refresh token', 'INVALID_REFRESH_TOKEN');
  }

  // Reuse detection: if an already-revoked token is replayed, revoke the entire token family
  if (existing.revokedAt) {
    await store.refreshTokens.revokeFamily(existing.familyId);
    clearAuthCookies(res);
    logger.warn(
      { userId: existing.userId, familyId: existing.familyId },
      'Refresh token reuse detected — revoked entire session family'
    );

    const memberships = await store.organizationMembers.findActiveByUser(existing.userId);
    if (memberships[0]) {
      await store.activityLogs.create({
        organizationId: memberships[0].organizationId,
        projectId: null,
        taskId: null,
        teamId: null,
        actorId: existing.userId,
        actionType: 'auth.refresh_reuse_detected',
        entityType: 'session',
        entityId: existing.familyId,
        previousValue: null,
        newValue: null,
        metadata: { ipAddress: meta.ipAddress, userAgent: meta.userAgent },
      });
    }

    throw new UnauthorizedError(
      'Refresh token reuse detected. Session revoked for security.',
      'REFRESH_REUSE_DETECTED'
    );
  }

  if (existing.expiresAt.getTime() < Date.now()) {
    clearAuthCookies(res);
    throw new UnauthorizedError('Refresh token expired', 'REFRESH_EXPIRED');
  }

  const user = await store.users.findById(existing.userId);
  if (!user) {
    clearAuthCookies(res);
    throw new UnauthorizedError('User account no longer exists');
  }

  const newRaw = generateRandomToken(48);
  const newHash = sha256(newRaw);
  const expiresAt = new Date(
    Date.now() + env.REFRESH_TOKEN_EXPIRES_DAYS * 24 * 60 * 60 * 1000
  );

  const rotated = await store.refreshTokens.revokeAndReplace(existing.id, newHash);
  if (!rotated) {
    throw new UnauthorizedError('Refresh token already rotated', 'INVALID_REFRESH_TOKEN');
  }

  const newDoc = await store.refreshTokens.create({
    userId: user.id,
    familyId: existing.familyId,
    tokenHash: newHash,
    expiresAt,
    userAgent: meta.userAgent ?? null,
    ipAddress: meta.ipAddress ?? null,
  });

  const accessToken = signAccessToken({
    sub: user.id,
    platformRole: user.platformRole,
    sid: newDoc.id,
  });

  res.cookie(REFRESH_COOKIE_NAME, newRaw, getRefreshCookieOptions());
  const csrfToken = issueCsrfCookie(res);

  return {
    accessToken,
    csrfToken,
    user: toUserDto(user),
  };
}

export async function logoutSession(rawToken: string | undefined, res: Response) {
  if (rawToken) {
    await getStore().refreshTokens.revokeByHash(sha256(rawToken));
  }
  clearAuthCookies(res);
}

export async function logoutAllSessions(userId: string, res: Response) {
  await getStore().refreshTokens.revokeAllForUser(userId);
  clearAuthCookies(res);
}

export async function listUserSessions(userId: string, currentSessionId: string) {
  const sessions = await getStore().refreshTokens.listActiveForUser(userId);
  const sorted = sessions
    .slice()
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return sorted.map((s) => ({
    id: s.id,
    userAgent: s.userAgent ?? 'Unknown client',
    ipAddress: s.ipAddress ?? 'Unknown IP',
    createdAt: s.createdAt.toISOString(),
    expiresAt: s.expiresAt.toISOString(),
    isCurrent: s.id === currentSessionId,
  }));
}

export async function revokeUserSession(userId: string, sessionId: string) {
  const revoked = await getStore().refreshTokens.revokeSpecificForUser(userId, sessionId);
  if (!revoked) {
    throw new NotFoundError('Session not found');
  }
}

export async function verifyEmailToken(rawToken: string) {
  const store = getStore();
  const tokenHash = sha256(rawToken);
  const user = await store.users.findByVerificationToken(tokenHash);

  if (!user) {
    throw new BadRequestError('Verification link is invalid or expired', 'INVALID_VERIFICATION_TOKEN');
  }

  const updated =
    (await store.users.updateById(user.id, {
      isEmailVerified: true,
      emailVerificationTokenHash: null,
      emailVerificationExpiresAt: null,
    })) ?? user;

  return toUserDto(updated);
}

export async function resendVerificationEmail(userId: string) {
  const store = getStore();
  const user = await store.users.findById(userId);
  if (!user) throw new NotFoundError('User not found');
  if (user.isEmailVerified) {
    throw new BadRequestError('Email is already verified');
  }

  const rawToken = generateRandomToken(32);
  await store.users.updateById(user.id, {
    emailVerificationTokenHash: sha256(rawToken),
    emailVerificationExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });

  await emailService.sendVerificationEmail(user.email, user.name, rawToken);
}

export async function initiatePasswordReset(email: string) {
  const store = getStore();
  const user = await store.users.findByEmail(email.toLowerCase());
  if (!user) {
    return;
  }

  const rawToken = generateRandomToken(32);
  await store.users.updateById(user.id, {
    passwordResetTokenHash: sha256(rawToken),
    passwordResetExpiresAt: new Date(Date.now() + 60 * 60 * 1000),
  });

  await emailService.sendPasswordResetEmail(user.email, user.name, rawToken);
}

export async function completePasswordReset(input: ResetPasswordInput) {
  const store = getStore();
  const tokenHash = sha256(input.token);
  const user = await store.users.findByResetToken(tokenHash);

  if (!user) {
    throw new BadRequestError('Password reset link is invalid or expired', 'INVALID_RESET_TOKEN');
  }

  const passwordHash = await hashPassword(input.password);
  await store.users.updateById(user.id, {
    passwordHash,
    passwordResetTokenHash: null,
    passwordResetExpiresAt: null,
  });
  await store.refreshTokens.revokeAllForUser(user.id);
}

export async function changeUserPassword(
  userId: string,
  input: ChangePasswordInput,
  currentSessionId: string
) {
  const store = getStore();
  const user = await store.users.findById(userId, true);
  if (!user || !user.passwordHash) throw new NotFoundError('User not found');

  const valid = await verifyPassword(input.currentPassword, user.passwordHash);
  if (!valid) {
    throw new BadRequestError('Current password is incorrect', 'INVALID_CURRENT_PASSWORD');
  }

  const passwordHash = await hashPassword(input.newPassword);
  await store.users.updateById(user.id, { passwordHash });
  await store.refreshTokens.revokeOthersForUser(user.id, currentSessionId);
}

export async function updateUserProfile(userId: string, input: UpdateProfileInput) {
  const store = getStore();
  const user = await store.users.findById(userId);
  if (!user) throw new NotFoundError('User not found');

  const patch: Parameters<typeof store.users.updateById>[1] = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.jobTitle !== undefined) patch.jobTitle = input.jobTitle;
  if (input.bio !== undefined) patch.bio = input.bio;
  if (input.notificationPreferences) {
    patch.notificationPreferences = {
      ...user.notificationPreferences,
      ...input.notificationPreferences,
    };
  }

  const updated = (await store.users.updateById(user.id, patch)) ?? user;
  return toUserDto(updated);
}

export async function updateUserAvatar(
  userId: string,
  file: Express.Multer.File
) {
  const store = getStore();
  const user = await store.users.findById(userId, true);
  if (!user) throw new NotFoundError('User not found');

  const oldKey = user.avatarStorageKey;
  const uploaded = await storageService.upload({
    buffer: file.buffer,
    mimeType: file.mimetype,
    originalName: file.originalname,
    folder: `avatars/${userId}`,
  });

  const avatarUrl =
    uploaded.url ?? `${env.API_URL}/api/media/avatars/${user.id}?v=${Date.now()}`;

  const updated =
    (await store.users.updateById(user.id, {
      avatarStorageKey: uploaded.storageKey,
      avatarUrl,
    })) ?? user;

  if (oldKey) {
    await getProviderInstance(storageService.providerName)
      .delete(oldKey)
      .catch(() => undefined);
  }

  return toUserDto(updated);
}
