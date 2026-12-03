import http from 'node:http';
import { createApp } from './app';
import { connectDatabase, disconnectDatabase, usedInMemoryFallback } from './config/database';
import { env } from './config/env';
import { logger } from './config/logger';
import { closeRedisClients } from './config/redis';
import { startDeadlineReminderJob, stopDeadlineReminderJob } from './jobs/deadline-reminder.job';
import { seedDemoWorkspace } from './scripts/seed';
import { initializeSocketServer } from './sockets';

function warnCrossOriginCookieConfig() {
  if (env.NODE_ENV !== 'production') return;
  try {
    const appHost = new URL(env.APP_URL).hostname;
    const apiHost = new URL(env.API_URL).hostname;
    if (appHost !== apiHost && env.COOKIE_SAME_SITE !== 'none') {
      logger.warn(
        { appHost, apiHost, cookieSameSite: env.COOKIE_SAME_SITE },
        'APP_URL and API_URL use different hosts in production; set COOKIE_SAME_SITE=none and COOKIE_SECURE=true so refresh/CSRF cookies work across Vercel and API domains'
      );
    }
  } catch {
    // Ignore URL parse warning
  }
}

async function bootstrap() {
  warnCrossOriginCookieConfig();
  await connectDatabase();

  if ((env.SEED_DEMO || usedInMemoryFallback) && env.NODE_ENV !== 'production') {
    await seedDemoWorkspace();
  }

  const app = createApp();
  const httpServer = http.createServer(app);
  await initializeSocketServer(httpServer);

  startDeadlineReminderJob();

  httpServer.listen(env.PORT, () => {
    logger.info({ port: env.PORT, env: env.NODE_ENV }, `WorkSphere API listening on port ${env.PORT}`);
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Shutting down WorkSphere API gracefully');
    stopDeadlineReminderJob();
    httpServer.close(async () => {
      await closeRedisClients();
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
  logger.error({ err }, 'Failed to start WorkSphere API');
  process.exit(1);
});
