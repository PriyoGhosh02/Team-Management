import { Server as HttpServer } from 'node:http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { ClientToServerEvents, ServerToClientEvents } from '@strata/shared';
import { isOriginAllowed } from '../config/env';
import { logger } from '../config/logger';
import { createRedisPubSubClients } from '../config/redis';
import { getStore } from '../repositories';
import { assertProjectAccess } from '../services/access.service';
import { verifyAccessToken } from '../utils/crypto';

export type TypedIO = SocketIOServer<ClientToServerEvents, ServerToClientEvents>;

let ioInstance: TypedIO | null = null;

interface SocketUserData {
  userId: string;
  name: string;
}

export async function initializeSocketServer(httpServer: HttpServer): Promise<TypedIO> {
  const io: TypedIO = new SocketIOServer(httpServer, {
    cors: {
      origin: (origin, callback) => {
        if (isOriginAllowed(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
      },
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  const redisClients = await createRedisPubSubClients().catch((err) => {
    logger.warn({ err }, 'Redis adapter unavailable; falling back to single-instance Socket.IO');
    return null;
  });

  if (redisClients) {
    io.adapter(createAdapter(redisClients.pubClient, redisClients.subClient));
    logger.info('Socket.IO configured with Redis adapter');
  }

  io.use(async (socket, next) => {
    try {
      const token =
        (socket.handshake.auth?.token as string | undefined) ??
        (socket.handshake.headers.authorization?.startsWith('Bearer ')
          ? socket.handshake.headers.authorization.slice(7)
          : undefined);

      if (!token) {
        return next(new Error('UNAUTHORIZED: Missing access token'));
      }

      const payload = verifyAccessToken(token);
      const user = await getStore().users.findById(payload.sub);
      if (!user) {
        return next(new Error('UNAUTHORIZED: Account not found'));
      }

      (socket.data as SocketUserData) = {
        userId: user.id,
        name: user.name,
      };
      next();
    } catch {
      next(new Error('UNAUTHORIZED: Invalid or expired access token'));
    }
  });

  io.on('connection', (socket: Socket<ClientToServerEvents, ServerToClientEvents>) => {
    const userData = socket.data as SocketUserData;
    socket.join(`user:${userData.userId}`);

    socket.on('join:organization', async (organizationId, ack) => {
      try {
        const membership = await getStore().organizationMembers.findByOrgAndUser(
          organizationId,
          userData.userId
        );

        if (!membership || membership.status !== 'active') {
          ack?.({ ok: false, error: 'Forbidden: Not an active member of this organization' });
          return;
        }

        await socket.join(`org:${organizationId}`);
        ack?.({ ok: true });
      } catch {
        ack?.({ ok: false, error: 'Failed to join organization room' });
      }
    });

    socket.on('leave:organization', (organizationId) => {
      socket.leave(`org:${organizationId}`);
    });

    socket.on('join:project', async (projectId, ack) => {
      try {
        const memberships = await getStore().organizationMembers.findActiveByUser(userData.userId);

        let authorized = false;
        for (const m of memberships) {
          try {
            await assertProjectAccess({
              organizationId: m.organizationId,
              projectId,
              userId: userData.userId,
              orgRole: m.role,
              mode: 'read',
            });
            authorized = true;
            break;
          } catch {
            // Try next membership
          }
        }

        if (!authorized) {
          ack?.({ ok: false, error: 'Forbidden: No access to this project' });
          return;
        }

        await socket.join(`project:${projectId}`);
        ack?.({ ok: true });
      } catch {
        ack?.({ ok: false, error: 'Failed to join project room' });
      }
    });

    socket.on('leave:project', (projectId) => {
      socket.leave(`project:${projectId}`);
    });
  });

  ioInstance = io;
  return io;
}

export function getIO(): TypedIO | null {
  return ioInstance;
}

export function emitToUser<E extends keyof ServerToClientEvents>(
  userId: string,
  event: E,
  ...args: Parameters<ServerToClientEvents[E]>
): void {
  ioInstance?.to(`user:${userId}`).emit(event, ...args);
}

export function emitToOrganization<E extends keyof ServerToClientEvents>(
  organizationId: string,
  event: E,
  ...args: Parameters<ServerToClientEvents[E]>
): void {
  ioInstance?.to(`org:${organizationId}`).emit(event, ...args);
}

export function emitToProject<E extends keyof ServerToClientEvents>(
  projectId: string,
  event: E,
  ...args: Parameters<ServerToClientEvents[E]>
): void {
  ioInstance?.to(`project:${projectId}`).emit(event, ...args);
}
