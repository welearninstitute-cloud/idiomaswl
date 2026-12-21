// Server-side only. The editorial CLI uses the same format as the admin panel.
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { gzipSync, gunzipSync } from 'node:zlib';

const MAGIC = Buffer.from('WLG1');
const IV_BYTES = 12;
const TAG_BYTES = 16;
const algorithm = 'aes-256-gcm';

function key() {
  const value = process.env.CHATLAB_GUIDES_KEY;
  if (!value || !/^[0-9a-f]{64}$/i.test(value)) throw new Error('Clave de guías no disponible.');
  return Buffer.from(value, 'hex');
}

// Bind the version and logical filename to each document. A swapped locale,
// mission or edition must never result in a valid download.
function context(filename: string) {
  return Buffer.from('WeLearn/ChatLab/WLG1/' + filename);
}

export function sealGuide(filename: string, clear: Buffer) {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv(algorithm, key(), iv, { authTagLength: TAG_BYTES });
  cipher.setAAD(context(filename));
  const encrypted = Buffer.concat([cipher.update(gzipSync(clear)), cipher.final()]);
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), encrypted]);
}

export function openGuide(filename: string, data: Buffer) {
  const ivEnd = MAGIC.length + IV_BYTES;
  const tagEnd = ivEnd + TAG_BYTES;
  if (data.length <= tagEnd || !data.subarray(0, MAGIC.length).equals(MAGIC)) {
    throw new Error('Formato de guía no válido.');
  }
  const decipher = createDecipheriv(algorithm, key(), data.subarray(MAGIC.length, ivEnd), { authTagLength: TAG_BYTES });
  decipher.setAAD(context(filename));
  decipher.setAuthTag(data.subarray(ivEnd, tagEnd));
  const compressed = Buffer.concat([decipher.update(data.subarray(tagEnd)), decipher.final()]);
  return gunzipSync(compressed, { maxOutputLength: 8 * 1024 * 1024 });
}
