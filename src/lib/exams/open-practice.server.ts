import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';
import { examVerificationKey } from '../signing.server.ts';
import { cookies } from 'next/headers';
import { isOpenPracticeSet } from './open-practice';

const PROOF_SECONDS = 15 * 60;
const RESULT_SECONDS = 2 * 60 * 60;

function key(): string | Buffer {
  const secret = examVerificationKey();
  if (!secret) throw new Error('Missing exam verification secret');
  return secret;
}

export function openExamPracticeEnabled(): boolean {
  return process.env.EXAM_PRACTICE_ACCESS === 'open';
}

export function openPracticeSet(exam: string, mockId: string): boolean {
  return openExamPracticeEnabled() && isOpenPracticeSet(exam, mockId);
}

export function examVerificationDigest(...parts: Array<string | number>): string {
  return createHmac('sha256', key()).update(JSON.stringify(parts)).digest('hex');
}

export function sameExamDigest(actual: string, expected: string): boolean {
  if (!/^[a-f0-9]{64}$/.test(actual)) return false;
  return timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

export const examCookieOptions = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge,
});

function emailProofName(exam: string) {
  return `wl_exam_verified_${exam}`;
}

export async function grantVerifiedExamEmail(exam: string, mockId: string, email: string) {
  const expiry = Date.now() + PROOF_SECONDS * 1000;
  const signature = examVerificationDigest('confirmed-email', exam, mockId, email, expiry);
  (await cookies()).set(emailProofName(exam), `${expiry}.${signature}`, examCookieOptions(PROOF_SECONDS));
}

export async function hasVerifiedExamEmail(exam: string, mockId: string, email: string): Promise<boolean> {
  if (!openPracticeSet(exam, mockId) || !examVerificationKey()) return false;
  const proof = (await cookies()).get(emailProofName(exam))?.value;
  const match = proof?.match(/^(\d+)\.([a-f0-9]{64})$/);
  if (!match || Number(match[1]) <= Date.now()) return false;
  return sameExamDigest(match[2], examVerificationDigest('confirmed-email', exam, mockId, email, Number(match[1])));
}

function resultCookieName(exam: string) {
  return `wl_exam_result_${exam}`;
}

export async function grantOpenExamResult(exam: string, mockId: string, email: string, leadId: string) {
  const expiry = Date.now() + RESULT_SECONDS * 1000;
  const identity = examVerificationDigest('lead-email', email);
  const payload = `${mockId}.${leadId}.${identity}.${expiry}`;
  const signature = examVerificationDigest('open-result', exam, payload);
  (await cookies()).set(resultCookieName(exam), `${payload}.${signature}`, examCookieOptions(RESULT_SECONDS));
}

export async function hasOpenExamResult(exam: string, mockId: string, email?: string): Promise<boolean> {
  if (!openPracticeSet(exam, mockId) || !examVerificationKey()) return false;
  const cookie = (await cookies()).get(resultCookieName(exam))?.value;
  const match = cookie?.match(/^([a-z0-9-]+)\.([a-f0-9-]{36})\.([a-f0-9]{64})\.(\d+)\.([a-f0-9]{64})$/);
  if (!match || match[1] !== mockId || Number(match[4]) <= Date.now()) return false;
  if (email && !sameExamDigest(match[3], examVerificationDigest('lead-email', email))) return false;
  return sameExamDigest(match[5], examVerificationDigest('open-result', exam, match.slice(1, 5).join('.')));
}
