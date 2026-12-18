'use server';

import { randomInt, randomUUID } from 'node:crypto';
import { cookies, headers } from 'next/headers';
import { sendCourseEmail } from '@/lib/course-pricing/email.server';
import { consumeExamReviewRateLimit } from '@/lib/exam-review/rate-limit.server';
import { examVerificationKey } from '../signing.server.ts';
import { isSupabaseAdminConfigured } from '@/lib/supabase/admin';
import { normalizeEmail } from '@/lib/leads/contact';
import {
  examCookieOptions,
  examVerificationDigest,
  grantVerifiedExamEmail,
  openPracticeSet,
  sameExamDigest,
} from '@/lib/exams/open-practice.server';

const CHALLENGE_SECONDS = 10 * 60;
const VERIFICATION_UNAVAILABLE = 'No pudimos verificar tu correo. Inténtalo más tarde.';
type VerificationInput = { exam: string; mockId: string; email: string };

function challengeCookie(exam: string) {
  return `wl_exam_challenge_${exam}`;
}

export async function sendExamEmailCode(input: VerificationInput): Promise<{ ok: boolean; error?: string }> {
  const email = normalizeEmail(input.email);
  if (!email || !openPracticeSet(input.exam, input.mockId)) {
    return { ok: false, error: 'Escribe un correo válido para esta práctica.' };
  }

  if (!examVerificationKey() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: VERIFICATION_UNAVAILABLE };
  }

  try {
    const requestHeaders = await headers();
    const ip = requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const ipAllowed = await consumeExamReviewRateLimit({
      namespace: 'exam-email-send-ip', identifier: ip, limit: 12, windowSeconds: 3600,
    });
    const emailAllowed = ipAllowed && await consumeExamReviewRateLimit({
      namespace: 'exam-email-send-address', identifier: email, limit: 3, windowSeconds: 900,
    });
    if (!emailAllowed) return { ok: false, error: 'Alcanzaste el límite de envíos. Espera unos minutos y vuelve a intentarlo.' };

    const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
    const id = randomUUID();
    const expiry = Date.now() + CHALLENGE_SECONDS * 1000;
    const signature = examVerificationDigest('email-challenge', input.exam, input.mockId, email, id, expiry, code);
    await sendCourseEmail({
      to: email,
      subject: 'Tu código para ver el resultado de WeLearn',
      html: `<p>Tu código de confirmación es <strong>${code}</strong>.</p><p>Vence en 10 minutos. Escríbelo en la página del simulacro para continuar.</p>`,
      idempotencyKey: `exam-email:${id}`,
    });
    (await cookies()).set(challengeCookie(input.exam), `${id}.${expiry}.${signature}`, examCookieOptions(CHALLENGE_SECONDS));
    return { ok: true };
  } catch (error) {
    console.error('[exam-email] delivery failed', error instanceof Error ? error.message : 'unknown');
    return { ok: false, error: 'No pudimos enviar el código. Revisa tu correo e inténtalo de nuevo.' };
  }
}

export async function confirmExamEmailCode(input: VerificationInput & { code: string }): Promise<{ ok: boolean; error?: string }> {
  const email = normalizeEmail(input.email);
  if (!email || !openPracticeSet(input.exam, input.mockId) || !/^\d{6}$/.test(input.code)) {
    return { ok: false, error: 'Ingresa los seis dígitos que enviamos a tu correo.' };
  }

  if (!examVerificationKey() || !isSupabaseAdminConfigured()) {
    return { ok: false, error: VERIFICATION_UNAVAILABLE };
  }

  const jar = await cookies();
  const match = jar.get(challengeCookie(input.exam))?.value.match(/^([a-f0-9-]{36})\.(\d+)\.([a-f0-9]{64})$/);
  if (!match || Number(match[2]) <= Date.now()) {
    return { ok: false, error: 'El código venció. Solicita uno nuevo.' };
  }
  const [, id, expiry, signature] = match;
  const allowed = await consumeExamReviewRateLimit({
    namespace: 'exam-email-confirm-challenge', identifier: id, limit: 6, windowSeconds: CHALLENGE_SECONDS,
  });
  if (!allowed) return { ok: false, error: 'Demasiados intentos. Solicita un código nuevo.' };
  const expected = examVerificationDigest('email-challenge', input.exam, input.mockId, email, id, Number(expiry), input.code);
  if (!sameExamDigest(signature, expected)) return { ok: false, error: 'El código no coincide. Revísalo e inténtalo otra vez.' };

  const firstUse = await consumeExamReviewRateLimit({
    namespace: 'exam-email-confirm-used', identifier: id, limit: 1, windowSeconds: CHALLENGE_SECONDS,
  });
  if (!firstUse) return { ok: false, error: 'Este código ya fue usado. Solicita uno nuevo.' };
  await grantVerifiedExamEmail(input.exam, input.mockId, email);
  jar.delete(challengeCookie(input.exam));
  return { ok: true };
}
