import 'server-only';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { RETENTION_MS } from './legal.ts';
import { changesIdentity, validatePrivacyClaim } from './review.ts';
import { InvalidApplication } from './validate.ts';
import { MAX_FILE_BYTES, type Application, type ReviewChange, type Upload } from './types.ts';

export const isId = (id: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id);
export const isDocument = (name: string): name is 'residencia' | 'boletin1' | 'boletin2' =>
  name === 'residencia' || name === 'boletin1' || name === 'boletin2';

export function encryptionKey() {
  const raw = process.env.BECA_ENCRYPTION_KEY ?? '';
  const key = Buffer.from(raw, 'base64');
  if (key.length !== 32 || key.toString('base64') !== raw) throw new Error('beca_key');
  return key;
}

// A separate random IV per encryption. Binding identity and purpose to each
// envelope prevents a stored document being swapped between records or slots.
function seal(key: Buffer, id: string, purpose: string, bytes: Buffer) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from('becas:v1:' + id + ':' + purpose));
  const encrypted = Buffer.concat([cipher.update(bytes), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64');
}

function unseal(key: Buffer, id: string, purpose: string, value: string) {
  const bytes = Buffer.from(value, 'base64');
  if (bytes.length < 29 || bytes.toString('base64') !== value) throw new Error('beca_integrity');
  const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0, 12));
  decipher.setAAD(Buffer.from('becas:v1:' + id + ':' + purpose));
  decipher.setAuthTag(bytes.subarray(12, 28));
  return Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]);
}

export function sealRecord(key: Buffer, record: Application) {
  return seal(key, record.id, 'record', Buffer.from(JSON.stringify(record)));
}

export function readRecord(key: Buffer, id: string, data: string): Application {
  const application = JSON.parse(unseal(key, id, 'record', data).toString('utf8')) as Application;
  if (application.id !== id || !Number.isFinite(Date.parse(application.expiresAt))) throw new Error('beca_integrity');
  return application;
}

// Append-once, per-record entry. It contains no family data and disappears
// with the application, unlike a global log. Bind it to this registration
// (including its timestamp) so it cannot be replayed for a reused UUID.
export function sealInboxReceipt(key: Buffer, record: Application) {
  const entry = { event: 'local.inbox_received', receivedAt: new Date().toISOString() };
  return seal(key, record.id, 'inbox:' + record.createdAt, Buffer.from(JSON.stringify(entry)));
}

export function verifyInboxReceipt(key: Buffer, record: Application, value: string) {
  const entry = JSON.parse(unseal(key, record.id, 'inbox:' + record.createdAt, value).toString('utf8'));
  const ms = Date.parse(entry?.receivedAt);
  if (entry?.event !== 'local.inbox_received' || !(ms >= Date.parse(record.createdAt) && ms < Date.parse(record.expiresAt))) {
    throw new Error('beca_receipt_invalid');
  }
  return { event: 'local.inbox_received', receivedAt: new Date(ms).toISOString() };
}

export function prepareFiles(key: Buffer, record: Application, files: Upload[]) {
  const from = Date.parse(record.createdAt);
  const until = Date.parse(record.expiresAt);
  if (!isId(record.id) || !(from <= Date.now() && until > Date.now() && until - from <= RETENTION_MS)
    || files.length !== record.documents.length || files.length < 2 || files.length > 3
    || files.reduce((sum, doc) => sum + doc.bytes.length, 0) > MAX_FILE_BYTES) throw new Error('beca_invalid');

  const docs: Record<string, string> = {};
  for (const file of files) {
    const meta = record.documents.find(doc => doc.key === file.key);
    if (!isDocument(file.key) || docs[file.key] || !meta || meta.size !== file.bytes.length
      || !meta.size || file.size !== meta.size || meta.mime !== file.mime) throw new Error('beca_document');
    docs[file.key] = seal(key, record.id, file.key, file.bytes);
  }
  if (!docs.residencia || !docs.boletin1) throw new Error('beca_document');
  return docs;
}

export function openFile(key: Buffer, record: Application, slot: string, value: string): Upload {
  const meta = record.documents.find(doc => doc.key === slot);
  if (!meta) throw new Error('beca_document');
  const bytes = unseal(key, record.id, slot, value);
  if (bytes.length !== meta.size) throw new Error('beca_integrity');
  return { ...meta, bytes };
}

export function reviewed(record: Application, change: ReviewChange): Application {
  const { status, notes, fields, privacyClaim } = change;
  const next = { ...record, status, notes, fields: fields ?? record.fields };
  // Compare against the stored identity on both backends, never against a client snapshot.
  if (fields && changesIdentity(record.fields, fields)) {
    if (change.sameIdentityConfirmed !== true) {
      throw new InvalidApplication('Verifica que siguen siendo el mismo estudiante y el mismo representante legal con facultades vigentes.');
    }
    next.identityVerifiedAt = new Date().toISOString();
  }
  if (privacyClaim === null) delete next.privacyClaim;
  else if (privacyClaim !== undefined) next.privacyClaim = validatePrivacyClaim(privacyClaim, record.createdAt);
  return next;
}
