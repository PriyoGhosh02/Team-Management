import http from 'node:http';
import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/database';
import { env } from './config/env';
import { logger } from './config/logger';
import { closeRedisClients } from './config/redis';
import { startDeadlineReminderJob, stopDeadlineReminderJob } from './jobs/deadline-reminder.job';
import { seedDemoWorkspace } from './scripts/seed';
import { initializeSocketServer } from './sockets';

async function bootstrap() {
  await connectDatabase();

  if (env.SEED_DEMO && env.NODE_ENV !== 'production') {
    await seedDemoWorkspace();
  }

  const app = createApp();
  const httpServer = http.createServer(app);
  await initializeSocketServer(httpServer);

  startDeadlineReminderJob();

  httpServer.listen(env.PORT, () => {
    logger.info({ port: env.PORT, env: env.NODE_ENV }, `Strata API listening on port ${env.PORT}`);
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Shutting down Strata API gracefully');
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
  logger.error({ err }, 'Failed to start Strata API');
  process.exit(1);
});
