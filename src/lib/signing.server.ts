import 'server-only';

import { createHmac } from 'node:crypto';

import { independentSecret } from '../../config/credential-policy.ts';

type SigningPurpose =
  | 'lead-receipt'
  | 'exam-score'
  | 'exam-verification'
  | 'ielts-submission'
  | 'toefl-submission'
  | 'goethe-submission'
  | 'presence-cookie'
  | 'presence-identity'
  | 'lead-rate'
  | 'whatsapp-rate';

// Read on use so builds need no credentials. Each protocol gets its own key.
export function signingKey(purpose: SigningPurpose): Buffer | null {
  const secret = process.env.WELEARN_SIGNING_SECRET?.trim();
  if (!secret || Buffer.byteLength(secret) < 32 || !independentSecret(secret, process.env)) return null;
  return createHmac('sha256', secret).update(`welearn:v1:${purpose}`).digest();
}

export function requireSigningKey(purpose: SigningPurpose): Buffer {
  const key = signingKey(purpose);
  if (!key) throw new Error('Missing or invalid WELEARN_SIGNING_SECRET');
  return key;
}

// Keep existing email digests valid if this dedicated secret was already set.
// An unsafe explicit value is a configuration error, never a reason to fall back.
export function examVerificationKey(): string | Buffer | null {
  const override = process.env.EXAM_VERIFICATION_SECRET;
  if (override) return independentSecret(override, process.env) ? override : null;
  return signingKey('exam-verification');
}
