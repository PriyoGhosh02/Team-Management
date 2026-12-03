import dotenv from 'dotenv';
import path from 'node:path';
import { z } from 'zod';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  API_URL: z.string().url().default('http://localhost:4000'),
  APP_URL: z.string().url().default('http://localhost:3000'),
  CORS_ORIGINS: z.string().default('http://localhost:3000'),

  DB_PROVIDER: z.enum(['mongodb', 'dataconnect']).default('mongodb'),
  MONGODB_URI: z.string().default('mongodb://localhost:27017/strata_saas'),
  USE_IN_MEMORY_DB: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  SEED_DEMO: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),

  // Firebase & SQL Connect
  FIREBASE_PROJECT_ID: z.string().default('team-management-5c1d7'),
  FIREBASE_STORAGE_BUCKET: z.string().default('team-management-5c1d7.firebasestorage.app'),
  FIREBASE_SERVICE_ACCOUNT_JSON: z.string().optional().default(''),
  FIREBASE_DATA_CONNECT_LOCATION: z.string().default('us-east4'),
  FIREBASE_DATA_CONNECT_SERVICE_ID: z.string().default('team-management-5c1d7-service'),
  FIREBASE_DATA_CONNECT_CONNECTOR_ID: z.string().default('strata'),
  FIREBASE_USE_EMULATOR: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  FIREBASE_DATA_CONNECT_EMULATOR_HOST: z.string().optional().default(''),
  FIREBASE_STORAGE_EMULATOR_HOST: z.string().optional().default(''),

  REDIS_URL: z.string().optional().default(''),

  JWT_ACCESS_SECRET: z
    .string()
    .min(16)
    .default('dev-only-jwt-access-secret-change-in-production-32bytes'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  REFRESH_TOKEN_EXPIRES_DAYS: z.coerce.number().int().min(1).max(90).default(30),

  COOKIE_DOMAIN: z.string().optional().default(''),
  COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).default('lax'),
  COOKIE_SECURE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  BCRYPT_ROUNDS: z.coerce.number().int().min(4).max(15).default(10),

  FILE_SIGNING_SECRET: z
    .string()
    .min(16)
    .default('dev-only-file-signing-secret-change-in-production-32b'),

  STORAGE_PROVIDER: z.enum(['local', 's3', 'cloudinary', 'firebase']).default('local'),
  STORAGE_LOCAL_DIR: z.string().default('./uploads'),

  S3_BUCKET: z.string().optional().default(''),
  S3_REGION: z.string().optional().default('us-east-1'),
  S3_ENDPOINT: z.string().optional().default(''),
  S3_ACCESS_KEY_ID: z.string().optional().default(''),
  S3_SECRET_ACCESS_KEY: z.string().optional().default(''),
  S3_FORCE_PATH_STYLE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),

  CLOUDINARY_CLOUD_NAME: z.string().optional().default(''),
  CLOUDINARY_API_KEY: z.string().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().optional().default(''),
  CLOUDINARY_FOLDER: z.string().optional().default('strata'),

  EMAIL_FROM: z.string().default('Strata Workspace <noreply@strata.example.com>'),
  SMTP_HOST: z.string().optional().default(''),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_SECURE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
  SMTP_USER: z.string().optional().default(''),
  SMTP_PASS: z.string().optional().default(''),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;

if (env.NODE_ENV === 'production') {
  if (env.USE_IN_MEMORY_DB) {
    throw new Error('USE_IN_MEMORY_DB cannot be enabled in production');
  }
  if (
    env.JWT_ACCESS_SECRET.includes('dev-only') ||
    env.FILE_SIGNING_SECRET.includes('dev-only')
  ) {
    throw new Error('Production secrets JWT_ACCESS_SECRET and FILE_SIGNING_SECRET must be set');
  }
}

export const corsOriginList = Array.from(
  new Set([
    ...env.CORS_ORIGINS.split(',')
      .map((o) => o.trim().replace(/\/$/, ''))
      .filter(Boolean),
    env.APP_URL.trim().replace(/\/$/, ''),
  ])
);

const wildcardMatchers = corsOriginList
  .filter((entry) => entry.includes('*'))
  .map((pattern) => {
    const escaped = pattern
      .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '[^.]+');
    return new RegExp(`^${escaped}$`);
  });

export function isOriginAllowed(origin: string | undefined): boolean {
  if (!origin) return true;
  const normalized = origin.trim().replace(/\/$/, '');
  if (corsOriginList.includes(normalized)) return true;
  return wildcardMatchers.some((re) => re.test(normalized));
}
