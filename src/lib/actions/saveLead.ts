'use server';

import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { signingKey } from '../signing.server.ts';
import { createAdminClient, isSupabaseAdminConfigured } from '@/lib/supabase/admin';
import { normalizeEmail, normalizeWhatsapp } from '@/lib/leads/contact';
import { createExamLeadReceipt } from '@/lib/exams/lead-receipt.server';
import { grantExamScoreAccess } from '@/lib/exams/score-access.server';
import { grantOpenExamResult, hasVerifiedExamEmail, openExamPracticeEnabled, openPracticeSet } from '@/lib/exams/open-practice.server';

export interface LeadInput {
  name: string;
  whatsapp: string;
  email?: string;
  examSlug?: string;
  mockId?: string;
  examScore?: string;
  source: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  landingPage?: string;
  referrer?: string;
  contactConsent?: boolean;
  marketingConsent?: boolean;
  consentVersion?: string;
  profileData?: Record<string, unknown>;
  /** Invisible field for bot detection. Human-facing forms leave it empty. */
  company?: string;
}

function sanitize(v: unknown, max = 256): string | null {
  if (typeof v !== 'string' || !v.trim()) return null;
  return v.trim().replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max) || null;
}

function sanitizeReferrer(value: unknown): string | null {
  const raw = sanitize(value, 512);
  if (!raw) return null;
  try {
    return new URL(raw).hostname.slice(0, 253) || null;
  } catch {
    return sanitize(raw, 253);
  }
}

function sanitizeProfile(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  try {
    const serialized = JSON.stringify(value);
    if (serialized.length > 8_000) return {};
    return JSON.parse(serialized) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function saveLead(input: LeadInput): Promise<{ ok: boolean; id?: string; receipt?: string; error?: string }> {
  // Honeypots receive a successful-looking response so bots do not learn how to bypass it.
  if (sanitize(input.company, 120)) return { ok: true };

  const formattedPhone = normalizeWhatsapp(input.whatsapp);
  const digits = formattedPhone?.replace(/\D/g, '');
  const whatsapp = digits
    ? `+${digits.length === 10 && !formattedPhone?.startsWith('+') ? '57' : ''}${digits}`
    : null;
  if (!whatsapp) return { ok: false, error: 'Ingresa un WhatsApp o teléfono válido, con indicativo de país.' };

  const rawEmail = sanitize(input.email, 254);
  const email = rawEmail ? normalizeEmail(rawEmail) : null;
  if (rawEmail && !email) return { ok: false, error: 'Ingresa un correo electrónico válido.' };
  const leadSource = typeof input.source === 'string' ? input.source : '';
  const isRequiredExamLead = leadSource === 'exam-results' || leadSource === 'exam-practice-start' || leadSource.endsWith('-practica');
  if (isRequiredExamLead && (!sanitize(input.name, 100) || input.name.trim().length < 2 || !email)) {
    return { ok: false, error: 'Escribe tu nombre completo y un correo electrónico válido.' };
  }
  if (isRequiredExamLead && input.contactConsent !== true) {
    return { ok: false, error: 'Debes autorizar el contacto relacionado con tu resultado.' };
  }

  const examSlug = sanitize(input.examSlug, 64);
  const mockId = sanitize(input.mockId, 64);
  const openExamLead = openExamPracticeEnabled() && isRequiredExamLead && Boolean(examSlug);
  if (openExamLead && (!email || !examSlug || !mockId || !openPracticeSet(examSlug, mockId)
    || !await hasVerifiedExamEmail(examSlug, mockId, email))) {
    return { ok: false, error: 'Confirma tu correo con el código antes de ver el resultado.' };
  }
  const practiceMode = leadSource.endsWith('-guided-practica') ? 'guided' : 'exam';
  const source = openExamLead
    ? `${examSlug}${practiceMode === 'guided' ? '-guided' : ''}-practica`
    : sanitize(input.source, 64) ?? 'unknown';

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim();
  const clientFingerprint = `${forwardedFor ?? 'unknown'}|${requestHeaders.get('user-agent') ?? 'unknown'}`;
  const hashKey = signingKey('lead-rate');
  if (!hashKey || !isSupabaseAdminConfigured()) {
    console.error('[saveLead] Missing or invalid signing or database configuration');
    return { ok: false, error: 'No pudimos guardar tus datos. Intenta de nuevo.' };
  }
  const rateKey = createHmac('sha256', hashKey).update(clientFingerprint).digest('hex');
  const supabase = createAdminClient();

  const { data, error } = await supabase.rpc('capture_public_lead', {
    p_lead: {
      name: sanitize(input.name, 100),
      whatsapp,
      email,
      exam_slug: examSlug,
      exam_score: sanitize(input.examScore, 128),
      source,
      utm_source: sanitize(input.utmSource, 128),
      utm_medium: sanitize(input.utmMedium, 128),
      utm_campaign: sanitize(input.utmCampaign, 128),
      utm_content: sanitize(input.utmContent, 128),
      utm_term: sanitize(input.utmTerm, 128),
      landing_page: sanitize(input.landingPage, 512),
      referrer_host: sanitizeReferrer(input.referrer),
      contact_consent: input.contactConsent === true,
      marketing_consent: input.marketingConsent === true,
      consent_version: sanitize(input.consentVersion, 64),
      profile_data: openExamLead
        ? { email_verified: true, practice_mode: practiceMode, mock_id: mockId }
        : sanitizeProfile(input.profileData),
    },
    p_rate_key: rateKey,
  });

  if (error) {
    console.error('[saveLead]', error.message);
    if (error.message.includes('lead_rate_limit')) {
      return { ok: false, error: 'Recibimos varios envíos seguidos. Espera unos minutos e inténtalo de nuevo.' };
    }
    return { ok: false, error: 'No pudimos guardar tus datos. Intenta de nuevo.' };
  }

  const id = typeof data === 'string' ? data : undefined;
  const receipt = id && isRequiredExamLead && examSlug && mockId
    ? createExamLeadReceipt(id, examSlug, mockId)
    : undefined;
  if (id && openExamLead && examSlug && mockId && email) {
    await grantOpenExamResult(examSlug, mockId, email, id);
  } else if (id && isRequiredExamLead && examSlug) {
    await grantExamScoreAccess(id, examSlug);
  }
  return { ok: true, id, receipt };
}
