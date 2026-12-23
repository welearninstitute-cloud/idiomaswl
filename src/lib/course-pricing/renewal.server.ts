import 'server-only';

import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import { getWompiServerConfig } from '@/lib/wompi/server';
import { catalogVersionAt, type CatalogVersion, type Selection } from './catalog';
import { bankCancellationCookie, checkoutForOrder, courseOrderAccessHash, courseOrderCookie, hasCourseOrderProof } from './payments.server';
import { bankTransferDetails } from './bank-transfer.server';
import { type RenewalPaymentMethod, type parseRenewalLookup, type RenewalOffer, renewalCheckoutQuote, renewalQuote, RENEWAL_LEGAL_SNAPSHOT, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION } from './renewal';

function renewalEnvironment() {
  const { environment } = getWompiServerConfig();
  if (process.env.VERCEL_ENV !== 'production' && environment === 'production') {
    throw new Error('production_disabled_outside_production');
  }
  return environment;
}

function digest(scope: string, value: string) {
  const secret = process.env.COURSE_ORDER_ACCESS_SECRET;
  if (!secret || secret.length < 32) throw new Error('course_access_not_configured');
  return createHmac('sha256', secret).update(`renewal:${scope}:${value}`).digest('hex');
}

function storedQuote(value: unknown, version: CatalogVersion) {
  if (!value || typeof value !== 'object' || !('selection' in value) || !('amountInCents' in value)) return null;
  const amountInCents = Number(value.amountInCents);
  if (!Number.isSafeInteger(amountInCents) || amountInCents <= 0) return null;
  try {
    const selection = value.selection as Selection;
    const { planId, plan, classes } = renewalQuote(selection, amountInCents, version);
    const offer: RenewalOffer = { planId, plan, classes, amountInCents };
    return { selection, offer };
  } catch { return null; }
}

export async function lookupRenewal(input: NonNullable<ReturnType<typeof parseRenewalLookup>>, request: Request) {
  const id = randomUUID();
  const requester = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const { data, error } = await createAdminClient().rpc('lookup_course_renewal', {
    p_id: id, p_environment: renewalEnvironment(), p_hash: digest('lookup', id), p_requester: digest('requester', requester),
    p_email: input.email, p_phone: input.phone, p_name: input.name,
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error(error.message.includes('renewal_rate_limit') ? 'renewal_rate_limit' : 'renewal_lookup_failed');
  const catalogVersion = catalogVersionAt();
  const quote = storedQuote(data, catalogVersion);
  return quote ? { id, offer: quote.offer, catalogVersion, transferAvailable: !!await bankTransferDetails() } : null;
}

export function renewalProofCookie(id: string) {
  const secure = process.env.VERCEL_ENV === 'production' ? '; Secure' : '';
  return `wl_course_renewal=${digest('contact-proof', id)}; Path=/api/course-renewals; HttpOnly; SameSite=Strict; Max-Age=1200${secure}`;
}

export function hasRenewalProof(id: string, request: Request) {
  const proof = request.headers.get('cookie')?.match(/(?:^|;\s*)wl_course_renewal=([a-f0-9]{64})(?:;|$)/)?.[1];
  return !!proof && timingSafeEqual(Buffer.from(proof, 'hex'), Buffer.from(digest('contact-proof', id), 'hex'));
}

export async function prepareRenewal(input: { id: string; planId?: string; amountInCents: number; signer: string; method: RenewalPaymentMethod; request: Request }) {
  if (input.method === 'bre_b' && !await bankTransferDetails()) throw new Error('bank_transfer_unavailable');
  const db = createAdminClient();
  const environment = renewalEnvironment();
  const { data: quoteData, error: quoteError } = await db.rpc('get_course_renewal_quote', {
    p_id: input.id, p_environment: environment,
  }).abortSignal(AbortSignal.timeout(8000));
  if (quoteError) throw new Error('renewal_lookup_failed');
  // Recheck at checkout in case the price changed after the lookup.
  const catalogVersion = catalogVersionAt();
  const previous = storedQuote(quoteData, catalogVersion);
  if (!previous) throw new Error('renewal_verification_required');

  const { selection, quote } = renewalCheckoutQuote(previous, input.planId, catalogVersion);
  if (quote.amountInCents !== input.amountInCents) throw new Error('renewal_quote_changed');

  const snapshot = RENEWAL_LEGAL_SNAPSHOT;
  const attemptId = randomUUID();
  const { data, error } = await db.rpc('prepare_course_renewal', {
    p_id: input.id, p_environment: environment, p_access_hash: courseOrderAccessHash(attemptId),
    p_offer: catalogVersion, p_selection: selection, p_amount: quote.amountInCents, p_classes: quote.classes,
    p_terms: RENEWAL_TERMS_VERSION, p_acceptance: {
      termsVersion: RENEWAL_TERMS_VERSION, privacyVersion: RENEWAL_PRIVACY_VERSION,
      adultConfirmed: true, termsReviewed: true, signedBy: input.signer, signatureMethod: 'typed-full-name',
      paymentMethod: input.method, attemptId, lookupId: input.id,
      snapshot, sha256: createHash('sha256').update(snapshot).digest('hex'),
    },
  }).abortSignal(AbortSignal.timeout(10000));
  if (error) {
    const known = ['renewal_verification_required', 'renewal_source_changed', 'renewal_quote_changed', 'open_order_exists', 'renewal_payment_review']
      .find(code => error.message.includes(code));
    throw new Error(known ?? 'renewal_storage_unavailable');
  }
  if (!data || Number(data.amount_in_cents) !== quote.amountInCents ||
      data.renewal_payment_method !== input.method || Number(data.enrollment_fee_in_cents) !== 0 || Number(data.platform_fee_in_cents) !== 0 ||
      data.access_token_hash !== courseOrderAccessHash(data.idempotency_key)) {
    throw new Error('renewal_quote_changed');
  }

  const sameLookup = data.idempotency_key === attemptId || data.contact?.acceptance?.lookupId === input.id;
  if (!sameLookup && !hasCourseOrderProof(data, input.request)) {
    throw new Error('open_order_exists');
  }

  const checkout = input.method === 'wompi' ? await checkoutForOrder(data, input.request.headers.get('origin')!) : null;
  return {
    checkoutUrl: checkout?.checkoutUrl,
    orderId: data.id as string,
    cookie: courseOrderCookie(data.id, data.idempotency_key),
    cancellationCookie: input.method === 'bre_b' && sameLookup
      ? bankCancellationCookie(data.id, data.idempotency_key) : null,
  };
}
