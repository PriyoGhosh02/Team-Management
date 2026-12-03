import mongoose from 'mongoose';
import { env } from '../config/env';
import { DataConnectDatabaseStore } from './dataconnect.store';
import { MongoDatabaseStore } from './mongo.store';
import { DatabaseStore } from './types';

const UUID_REGEX = /^(?:[0-9a-f]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

let mongoStore: MongoDatabaseStore | null = null;
let dataConnectStore: DataConnectDatabaseStore | null = null;

export function getStore(): DatabaseStore {
  if (env.DB_PROVIDER === 'dataconnect') {
    if (!dataConnectStore) dataConnectStore = new DataConnectDatabaseStore();
    return dataConnectStore;
  }
  if (!mongoStore) mongoStore = new MongoDatabaseStore();
  return mongoStore;
}

export function isValidEntityId(id: string): boolean {
  if (!id) return false;
  if (env.DB_PROVIDER === 'dataconnect') {
    return UUID_REGEX.test(id);
  }
  return mongoose.isValidObjectId(id);
}

export * from './types';
