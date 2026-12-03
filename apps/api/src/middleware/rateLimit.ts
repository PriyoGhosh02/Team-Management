import rateLimit, { Options } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { env } from '../config/env';
import { getRedisClient } from '../config/redis';

function createStore(prefix: string): Options['store'] | undefined {
  const redis = getRedisClient();
  if (!redis) return undefined;

  return new RedisStore({
    prefix,
    sendCommand: (...args: string[]) =>
      redis.call(args[0]!, ...args.slice(1)) as Promise<never>,
  });
}

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.NODE_ENV === 'test' ? 200 : 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  store: createStore('rl:auth:'),
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many authentication attempts. Please try again later.',
    },
  },
});

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.NODE_ENV === 'test' ? 2000 : 600,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  store: createStore('rl:api:'),
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Rate limit exceeded. Please slow down.',
    },
  },
});
