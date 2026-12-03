import mongoose, { ClientSession } from 'mongoose';
import { env } from './env';
import { getFirebaseDataConnect } from './firebase';
import { logger } from './logger';

let memoryReplSet: { getUri: () => string; stop: () => Promise<unknown> } | null = null;
let warnedStandaloneTx = false;
export let usedInMemoryFallback = false;

function isLocalMongoConnectionFailure(uri: string, err: unknown): boolean {
  const isLocalHost =
    uri.includes('localhost') || uri.includes('127.0.0.1') || uri.includes('::1');
  if (!isLocalHost || !err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name ?? '';
  const message = (err as { message?: string }).message ?? '';
  return (
    name === 'MongooseServerSelectionError' ||
    message.includes('ECONNREFUSED') ||
    message.includes('Server selection timed out')
  );
}

export async function connectDatabase(customUri?: string): Promise<void> {
  usedInMemoryFallback = false;

  if (!customUri && env.DB_PROVIDER === 'dataconnect') {
    getFirebaseDataConnect();
    logger.info(
      {
        projectId: env.FIREBASE_PROJECT_ID,
        useEmulator: env.FIREBASE_USE_EMULATOR,
      },
      'Connected to Firebase SQL Connect'
    );
    return;
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  let uri = customUri || env.MONGODB_URI;

  if (!customUri && env.USE_IN_MEMORY_DB && env.NODE_ENV !== 'production') {
    const { MongoMemoryReplSet } = await import('mongodb-memory-server');
    const replSet = await MongoMemoryReplSet.create({
      replSet: { count: 1, storageEngine: 'wiredTiger' },
    });
    memoryReplSet = replSet;
    uri = replSet.getUri('strata_saas');
    logger.info({ uri }, 'Started in-memory MongoDB replica set for local development');
  }

  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: env.NODE_ENV === 'development' && !customUri ? 3500 : 10000,
    });
  } catch (err) {
    if (
      env.NODE_ENV === 'development' &&
      !customUri &&
      !env.USE_IN_MEMORY_DB &&
      isLocalMongoConnectionFailure(uri, err)
    ) {
      logger.warn(
        { uri },
        'Local MongoDB is unreachable; falling back to in-memory MongoDB for local development'
      );
      const { MongoMemoryReplSet } = await import('mongodb-memory-server');
      const replSet = await MongoMemoryReplSet.create({
        replSet: { count: 1, storageEngine: 'wiredTiger' },
      });
      memoryReplSet = replSet;
      usedInMemoryFallback = true;
      uri = replSet.getUri('strata_saas');
      await mongoose.connect(uri, {
        autoIndex: true,
        serverSelectionTimeoutMS: 10000,
      });
    } else {
      throw err;
    }
  }

  logger.info('Connected to MongoDB');
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (memoryReplSet) {
    await memoryReplSet.stop();
    memoryReplSet = null;
  }
}

function isStandaloneTxError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: number }).code;
  const message = (err as { message?: string }).message ?? '';
  return (
    code === 20 ||
    message.includes('Transaction numbers are only allowed on a replica set member')
  );
}

/**
 * Executes work inside a MongoDB ACID transaction when connected to a replica set / Atlas.
 * Falls back cleanly in standalone single-node local dev so non-replica local mongod still works.
 */
export async function withTransaction<T>(
  fn: (session: ClientSession | undefined) => Promise<T>
): Promise<T> {
  const session = await mongoose.startSession();
  try {
    let result!: T;
    await session.withTransaction(async () => {
      result = await fn(session);
    });
    return result;
  } catch (err) {
    if (isStandaloneTxError(err)) {
      if (!warnedStandaloneTx) {
        warnedStandaloneTx = true;
        logger.warn('MongoDB standalone instance detected; running multi-step write without replica set transaction');
      }
      return await fn(undefined);
    }
    throw err;
  } finally {
    await session.endSession();
  }
}
