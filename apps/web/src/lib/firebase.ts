import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from 'firebase/app';
import {
  Auth,
  GoogleAuthProvider,
  connectAuthEmulator,
  getAuth,
  signInWithPopup,
} from 'firebase/auth';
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
let cachedAuth: Auth | null = null;
let cachedDataConnect: DataConnect | null = null;
let cachedStorage: FirebaseStorage | null = null;
let authEmulatorConnected = false;
let dcEmulatorConnected = false;
let storageEmulatorConnected = false;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.projectId && (firebaseConfig.apiKey || isUsingFirebaseEmulator()));
}

export function isFirebaseAuthConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.projectId);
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

export function getFirebaseAuthClient(): Auth | null {
  if (!isFirebaseAuthConfigured()) return null;
  const app = getFirebaseClientApp();
  if (!app) return null;

  if (!cachedAuth) {
    cachedAuth = getAuth(app);
  }

  const authEmulatorHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST;
  if (authEmulatorHost && !authEmulatorConnected && typeof window !== 'undefined') {
    const url = authEmulatorHost.startsWith('http')
      ? authEmulatorHost
      : `http://${authEmulatorHost}`;
    connectAuthEmulator(cachedAuth, url, { disableWarnings: true });
    authEmulatorConnected = true;
  }

  return cachedAuth;
}

export async function signInWithGooglePopup(): Promise<string> {
  const auth = getFirebaseAuthClient();
  if (!auth) {
    throw new Error(
      'Google Sign-In is not configured yet. Enable Google provider in Firebase Authentication and set NEXT_PUBLIC_FIREBASE_API_KEY and NEXT_PUBLIC_FIREBASE_APP_ID.'
    );
  }

  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    const credential = await signInWithPopup(auth, provider);
    return await credential.user.getIdToken();
  } catch (err) {
    const code = (err as { code?: string })?.code ?? '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      throw new Error('Google sign-in popup was closed before completing');
    }
    if (code === 'auth/unauthorized-domain') {
      throw new Error(
        'This domain is not authorized in Firebase Authentication. Add localhost under Authentication > Settings > Authorized domains.'
      );
    }
    if (code === 'auth/operation-not-allowed') {
      throw new Error(
        'Google provider is not enabled yet in Firebase Console (Authentication > Sign-in method > Google).'
      );
    }
    throw err instanceof Error ? err : new Error('Google sign-in failed');
  }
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

  if (isUsingFirebaseEmulator() && !dcEmulatorConnected && typeof window !== 'undefined') {
    const dcHost = process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_EMULATOR_HOST || '127.0.0.1';
    const dcPort = Number(process.env.NEXT_PUBLIC_FIREBASE_DATA_CONNECT_EMULATOR_PORT || 9399);
    connectDataConnectEmulator(cachedDataConnect, dcHost, dcPort);
    dcEmulatorConnected = true;
  }

  return cachedDataConnect;
}

export function getFirebaseStorageClient(): FirebaseStorage | null {
  const app = getFirebaseClientApp();
  if (!app) return null;

  if (!cachedStorage) {
    cachedStorage = getStorage(app);
  }

  if (isUsingFirebaseEmulator() && !storageEmulatorConnected && typeof window !== 'undefined') {
    const storageHost = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_EMULATOR_HOST || '127.0.0.1';
    const storagePort = Number(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_EMULATOR_PORT || 9199);
    connectStorageEmulator(cachedStorage, storageHost, storagePort);
    storageEmulatorConnected = true;
  }

  return cachedStorage;
}
