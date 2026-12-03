import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from 'firebase/app';
import {
  DataConnect,
  connectDataConnectEmulator,
  getDataConnect,
} from 'firebase/data-connect';
import { FirebaseStorage, connectStorageEmulator, getStorage } from 'firebase/storage';
import { connectorConfig } from '@strata/dataconnect-web';

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || undefined,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || undefined,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'team-management-5c1d7',
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'team-management-5c1d7.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || undefined,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || undefined,
};

let cachedApp: FirebaseApp | null = null;
let cachedDataConnect: DataConnect | null = null;
let cachedStorage: FirebaseStorage | null = null;
let emulatorsConnected = false;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.projectId && (firebaseConfig.apiKey || isUsingFirebaseEmulator()));
}

export function isUsingFirebaseEmulator(): boolean {
  return process.env.NEXT_PUBLIC_FIREBASE_USE_EMULATOR === 'true';
}

export function getFirebaseClientApp(): FirebaseApp | null {
  if (typeof window === 'undefined' && !firebaseConfig.projectId) {
    return null;
  }
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return cachedApp;
}

export function getFirebaseDataConnectClient(): DataConnect | null {
  const app = getFirebaseClientApp();
  if (!app) return null;

  if (!cachedDataConnect) {
    cachedDataConnect = getDataConnect(app, {
      ...connectorConfig,
      location: process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_LOCATION || connectorConfig.location,
      service: process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_SERVICE_ID || connectorConfig.service,
      connector:
        process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_CONNECTOR_ID || connectorConfig.connector,
    });
  }

  if (isUsingFirebaseEmulator() && !emulatorsConnected && typeof window !== 'undefined') {
    const dcHost = process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_EMULATOR_HOST || '127.0.0.1';
    const dcPort = Number(process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_EMULATOR_PORT || 9399);
    connectDataConnectEmulator(cachedDataConnect, dcHost, dcPort);
  }

  return cachedDataConnect;
}

export function getFirebaseStorageClient(): FirebaseStorage | null {
  const app = getFirebaseClientApp();
  if (!app) return null;

  if (!cachedStorage) {
    cachedStorage = getStorage(app);
  }

  if (isUsingFirebaseEmulator() && !emulatorsConnected && typeof window !== 'undefined') {
    const storageHost = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_EMULATOR_HOST || '127.0.0.1';
    const storagePort = Number(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_EMULATOR_PORT || 9199);
    connectStorageEmulator(cachedStorage, storageHost, storagePort);
    emulatorsConnected = true;
  }

  return cachedStorage;
}
