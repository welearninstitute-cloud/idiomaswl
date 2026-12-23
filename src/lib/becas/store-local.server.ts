import 'server-only';
import { randomUUID } from 'node:crypto';
import { chmod, lstat, mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Application, ReviewChange } from './types.ts';
import {
  isId, openFile, readRecord, reviewed, sealInboxReceipt, sealRecord, verifyInboxReceipt,
} from './store-envelope.server.ts';

const code = (error: unknown) => (error as NodeJS.ErrnoException)?.code;
const save = (path: string, text: string) => writeFile(path, text, { flag: 'wx', mode: 0o600 });

export async function localStore(key: Buffer) {
  const root = join(process.cwd(), '.becas-local');
  await mkdir(root, { recursive: true, mode: 0o700 });
  if (!(await lstat(root)).isDirectory()) throw new Error('beca_directory');
  await chmod(root, 0o700);

  async function remove(id: string) {
    try {
      await rm(join(root, id), { recursive: true });
      return true;
    } catch (error) {
      if (code(error) === 'ENOENT') return false;
      throw error;
    }
  }

  async function get(id: string) {
    const folder = join(root, id);
    try {
      if (!(await lstat(folder)).isDirectory()) return null;
      const application = readRecord(key, id, await readFile(join(folder, 'record'), 'utf8'));
      if (Date.parse(application.expiresAt) > Date.now()) return application;
      await remove(id);
      return null;
    } catch (error) {
      if (code(error) === 'ENOENT') return null;
      throw error;
    }
  }

  async function list() {
    const records: Application[] = [];
    for (const entry of await readdir(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (/^\.writing-[A-Za-z0-9]{6}$/.test(entry.name)) {
        // Discard interrupted, never-registered local submissions after one hour.
        const info = await lstat(join(root, entry.name)).catch(() => null);
        if (info && info.mtimeMs < Date.now() - 3_600_000) await remove(entry.name);
      } else if (isId(entry.name)) {
        const record = await get(entry.name);
        if (record) records.push(record);
      }
    }
    return records.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }

  return {
    async create(record: Application, files: Record<string, string>) {
      // Rename a complete directory. An existing, nonempty one cannot be replaced.
      const folder = await mkdtemp(join(root, '.writing-'));
      try {
        for (const [slot, value] of Object.entries(files)) await save(join(folder, slot), value);
        await save(join(folder, 'record'), sealRecord(key, { ...record, notification: 'local' }));
        await save(join(folder, 'inbox.receipt'), sealInboxReceipt(key, record));
        await rename(folder, join(root, record.id));
      } catch (error) {
        await rm(folder, { recursive: true, force: true });
        if (['ENOTEMPTY', 'EEXIST'].includes(code(error) || '')) throw new Error('beca_duplicate');
        throw error;
      }
    },
    list,
    // Server-side diagnostics only. Never create retroactive receipts for
    // local test submissions made before this log existed.
    async receipt(id: string) {
      if (!isId(id)) return null;
      const record = await get(id);
      if (!record) return null;
      try {
        return verifyInboxReceipt(key, record, await readFile(join(root, id, 'inbox.receipt'), 'utf8'));
      } catch (error) {
        if (code(error) === 'ENOENT') return null;
        throw error;
      }
    },
    async read(id: string, slot: string) {
      const record = await get(id);
      if (!record?.documents.some(doc => doc.key === slot)) return null;
      const value = await readFile(join(root, id, slot), 'utf8');
      return openFile(key, record, slot, value);
    },
    async update(id: string, change: ReviewChange) {
      const record = await get(id);
      if (!record) return false;
      const temp = join(root, id, '.editing-' + randomUUID());
      try {
        await save(temp, sealRecord(key, reviewed(record, change)));
        await rename(temp, join(root, id, 'record'));
        return true;
      } finally {
        await rm(temp, { force: true });
      }
    },
    remove,
    async maintain() { await list(); },
  };
}
