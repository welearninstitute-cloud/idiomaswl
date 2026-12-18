import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';
import { requireSigningKey, signingKey } from '../signing.server.ts';

const RECEIPT_TTL_SECONDS = 2 * 60 * 60;
export const TOEFL_SUBMISSION_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function createToeflSubmissionToken(submissionId: string): string {
  const expiresAt = Math.floor(Date.now() / 1000) + RECEIPT_TTL_SECONDS;
  const signature = createHmac('sha256', requireSigningKey('toefl-submission'))
    .update(`toefl:${submissionId}:${expiresAt}`)
    .digest('base64url');
  return `${expiresAt}.${signature}`;
}

export function verifyToeflSubmissionToken(submissionId: string, token: unknown): boolean {
  if (typeof token !== 'string' || !/^\d+\.[\w-]{43}$/.test(token)) return false;
  const [expiresRaw, signature] = token.split('.');
  const expiresAt = Number(expiresRaw);
  if (!Number.isInteger(expiresAt) || expiresAt < Math.floor(Date.now() / 1000) || !signature) return false;
  const key = signingKey('toefl-submission');
  if (!key) return false;
  const expected = createHmac('sha256', key)
    .update(`toefl:${submissionId}:${expiresAt}`)
    .digest('base64url');
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer);
}
