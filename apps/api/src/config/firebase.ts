import { App, applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app';
import { Auth, getAuth } from 'firebase-admin/auth';
import { DataConnect, getDataConnect } from 'firebase-admin/data-connect';
import { getStorage } from 'firebase-admin/storage';
import { env } from './env';
import { logger } from './logger';

let firebaseApp: App | null = null;
let dataConnectInstance: DataConnect | null = null;

function ensureEmulatorEnv() {
  if (env.FIREBASE_DATA_CONNECT_EMULATOR_HOST && !process.env.DATA_CONNECT_EMULATOR_HOST) {
    process.env.DATA_CONNECT_EMULATOR_HOST = env.FIREBASE_DATA_CONNECT_EMULATOR_HOST;
  }
  if (env.FIREBASE_USE_EMULATOR && !process.env.DATA_CONNECT_EMULATOR_HOST) {
    process.env.DATA_CONNECT_EMULATOR_HOST = '127.0.0.1:9399';
  }
  if (env.FIREBASE_STORAGE_EMULATOR_HOST && !process.env.FIREBASE_STORAGE_EMULATOR_HOST) {
    process.env.FIREBASE_STORAGE_EMULATOR_HOST = env.FIREBASE_STORAGE_EMULATOR_HOST;
  }
  if (env.FIREBASE_USE_EMULATOR && !process.env.FIREBASE_STORAGE_EMULATOR_HOST) {
    process.env.FIREBASE_STORAGE_EMULATOR_HOST = '127.0.0.1:9199';
  }
}

export function getFirebaseAdminApp(): App {
  if (firebaseApp) return firebaseApp;
  const existing = getApps();
  if (existing.length > 0) {
    firebaseApp = existing[0]!;
    return firebaseApp;
  }

  ensureEmulatorEnv();

  const options: Parameters<typeof initializeApp>[0] = {
    projectId: env.FIREBASE_PROJECT_ID,
    storageBucket: env.FIREBASE_STORAGE_BUCKET,
  };

  if (env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    try {
      const parsed = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
      options.credential = cert(parsed);
    } catch (err) {
      logger.error({ err }, 'Invalid FIREBASE_SERVICE_ACCOUNT_JSON payload');
      throw new Error('Invalid FIREBASE_SERVICE_ACCOUNT_JSON');
    }
  } else if (!process.env.DATA_CONNECT_EMULATOR_HOST && !process.env.FIREBASE_STORAGE_EMULATOR_HOST) {
    options.credential = applicationDefault();
  }

  firebaseApp = initializeApp(options);
  logger.info(
    {
      projectId: env.FIREBASE_PROJECT_ID,
      bucket: env.FIREBASE_STORAGE_BUCKET,
      emulator: Boolean(process.env.DATA_CONNECT_EMULATOR_HOST),
    },
    'Initialized Firebase Admin SDK'
  );
  return firebaseApp;
}

export function getFirebaseDataConnect(): DataConnect {
  if (dataConnectInstance) return dataConnectInstance;
  const app = getFirebaseAdminApp();
  dataConnectInstance = getDataConnect(
    {
      location: env.FIREBASE_DATA_CONNECT_LOCATION,
      serviceId: env.FIREBASE_DATA_CONNECT_SERVICE_ID,
      connector: env.FIREBASE_DATA_CONNECT_CONNECTOR_ID,
    },
    app
  );
  return dataConnectInstance;
}

export function getFirebaseStorageBucket() {
  const app = getFirebaseAdminApp();
  return getStorage(app).bucket(env.FIREBASE_STORAGE_BUCKET);
}

export function getFirebaseAuth(): Auth {
  const app = getFirebaseAdminApp();
  return getAuth(app);
}
