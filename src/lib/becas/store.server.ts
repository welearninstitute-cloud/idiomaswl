import 'server-only';
import { intake, storageMode } from './config.server.ts';
import { encryptionKey, isDocument, isId, prepareFiles } from './store-envelope.server.ts';
import { localStore } from './store-local.server.ts';
import { supabaseStore } from './store-supabase.server.ts';
import type { Application, ReviewChange, Upload } from './types.ts';

async function store(key = encryptionKey()) {
  const mode = storageMode();
  if (mode === 'local' && !process.env.VERCEL && (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test')) {
    return localStore(key);
  }
  if (mode === 'supabase' && process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV === 'production') {
    return supabaseStore(key);
  }
  throw new Error('beca_disabled');
}

export async function createApplication(record: Application, files: Upload[]): Promise<void> {
  if (!intake().open) throw new Error('beca_closed');
  const key = encryptionKey();
  const encrypted = prepareFiles(key, record, files);
  // Keep uploaded bytes and any client filenames out of review/list responses.
  const documents = record.documents.map(({ key, mime, size, label }) => ({ key, mime, size, label }));
  await (await store(key)).create({ ...record, documents, notification: 'pending' }, encrypted);
}

export async function listApplications(): Promise<Application[]> {
  return (await store()).list();
}

export async function readDocument(id: string, key: string): Promise<Upload | null> {
  if (!isId(id) || !isDocument(key)) return null;
  return (await store()).read(id, key);
}

export async function updateApplication(id: string, change: ReviewChange): Promise<boolean> {
  return isId(id) && (await store()).update(id, change);
}

export async function deleteApplication(id: string): Promise<boolean> {
  return isId(id) && (await store()).remove(id);
}

export async function maintainApplications(): Promise<void> {
  await (await store()).maintain();
}
