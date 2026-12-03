import Redis from 'ioredis';
import { env } from './env';
import { logger } from './logger';

let sharedClient: Redis | null = null;

export function getRedisClient(): Redis | null {
  if (!env.REDIS_URL) {
    return null;
  }
  if (!sharedClient) {
    sharedClient = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 3,
      enableReadyCheck: true,
      lazyConnect: true,
    });
    sharedClient.on('error', (err) => {
      logger.warn({ err: err.message }, 'Redis connection error');
    });
  }
  return sharedClient;
}

export async function createRedisPubSubClients(): Promise<{
  pubClient: Redis;
  subClient: Redis;
} | null> {
  if (!env.REDIS_URL) {
    return null;
  }
  const pubClient = new Redis(env.REDIS_URL, { lazyConnect: true });
  const subClient = pubClient.duplicate();
  await Promise.all([pubClient.connect(), subClient.connect()]);
  return { pubClient, subClient };
}

export async function closeRedisClients(): Promise<void> {
  if (sharedClient) {
    await sharedClient.quit().catch(() => undefined);
    sharedClient = null;
  }
}
