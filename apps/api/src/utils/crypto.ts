import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PlatformRole } from '@strata/shared';
import { env } from '../config/env';

export interface AccessTokenPayload {
  sub: string;
  platformRole: PlatformRole;
  sid: string;
  iat?: number;
  exp?: number;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, env.BCRYPT_ROUNDS);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function generateRandomToken(byteLength = 48): string {
  return crypto.randomBytes(byteLength).toString('hex');
}

export function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function signAccessToken(payload: Omit<AccessTokenPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
}

export function signFileDownloadToken(fileId: string, userId: string, expiresAtMs: number): string {
  const data = `${fileId}:${userId}:${expiresAtMs}`;
  return crypto.createHmac('sha256', env.FILE_SIGNING_SECRET).update(data).digest('hex');
}

export function verifyFileDownloadToken(
  fileId: string,
  userId: string,
  expiresAtMs: number,
  signature: string
): boolean {
  if (!Number.isFinite(expiresAtMs) || Date.now() > expiresAtMs) {
    return false;
  }
  const expected = signFileDownloadToken(fileId, userId, expiresAtMs);
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Strips MongoDB operator keys ($gt, $ne, etc.) and dotted prototype keys recursively
 * from untrusted request payloads to protect against NoSQL injection.
 */
export function sanitizeNoSqlPayload<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => sanitizeNoSqlPayload(item)) as unknown as T;
  }
  if (input && typeof input === 'object' && !(input instanceof Date)) {
    const clean: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(input as Record<string, unknown>)) {
      if (key.startsWith('$') || key === '__proto__' || key === 'constructor' || key === 'prototype') {
        continue;
      }
      clean[key] = sanitizeNoSqlPayload(val);
    }
    return clean as T;
  }
  return input;
}
