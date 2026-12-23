import { objectiveLabel, plansFor, selectionDetails, type CatalogVersion, type Selection } from './catalog.ts';
import { normalizeWhatsAppPhone } from './phone.ts';
import { LEGACY_COURSE_TERMS } from './terms.ts';

export const RENEWAL_PRIVACY_VERSION = 'course-privacy-20261201-v1';
export const RENEWAL_PRIVACY_NOTICE = 'Autorizo a WeLearn a usar los datos de mi pago anterior y de esta solicitud para verificar el pago y gestionar mi renovación y mis clases. Esta autorización excluye el uso publicitario.';
export const LEGACY_RENEWAL_TERMS_VERSION = 'course-20261201-v1';
export const RENEWAL_TERMS_VERSION = 'course-20261201-v2';
export const RENEWAL_TERMS = LEGACY_COURSE_TERMS.map(section =>
  section.title === 'Tu curso y tu pago' ? {
    title: 'Tu curso y tu pago',
    text: 'Puedes conservar el plan y el precio del ciclo de tu último pago confirmado o elegir otro plan al precio vigente. La renovación cobra únicamente el ciclo que aparece en tu orden, sin tarifa de inscripción ni un nuevo cobro de plataforma. Cada clase dura 100 minutos (dos sesiones de 50). El pago corresponde a un ciclo de cuatro semanas y no autoriza cobros automáticos. La preparación para exámenes no incluye la inscripción al examen oficial ni garantiza una calificación.',
  } : { title: section.title, text: section.text }
);
export const RENEWAL_LEGAL_SNAPSHOT = JSON.stringify({
  version: RENEWAL_TERMS_VERSION, privacyVersion: RENEWAL_PRIVACY_VERSION, privacyNotice: RENEWAL_PRIVACY_NOTICE, sections: RENEWAL_TERMS,
});

export function parseRenewalLookup(input: Record<string, unknown>) {
  const { name = '', email = '', phone = '' } = input;
  if (typeof name !== 'string' || typeof email !== 'string' || typeof phone !== 'string') return null;
  const fullName = name.normalize('NFKC').trim().replace(/\s+/g, ' ');
  const address = email.trim().toLowerCase();
  const number = phone.trim() ? normalizeWhatsAppPhone(phone) : null;
  if ((fullName && !parseRenewalSigner(fullName)) ||
      (address && (address.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))) ||
      (phone.trim() && !number) || (!fullName && !address && !number)) return null;
  return { name: fullName || null, email: address || null, phone: number?.slice(1) ?? null };
}

export function parseRenewalSigner(input: unknown) {
  if (typeof input !== 'string') return null;
  const name = input.normalize('NFKC').trim().replace(/\s+/g, ' ');
  return name.length >= 2 && name.length <= 100 && !/[\p{Cc}<>]/u.test(name) ? name : null;
}

export type RenewalPaymentMethod = 'wompi' | 'bre_b';

export type RenewalOffer = {
  planId: string;
  plan: string;
  classes: number;
  amountInCents: number;
};

export function renewalQuote(selection: Selection, previousAmountInCents?: number, version?: CatalogVersion) {
  const { language, plan, classes } = selectionDetails(selection, version);
  return {
    language: language.name, objective: objectiveLabel(selection.objective),
    planId: plan.id, plan: plan.name, classes, amountInCents: previousAmountInCents ?? plan.price * 100,
  };
}

// The prior amount must come from the verified payment, never from the form.
export function renewalCheckoutQuote(
  previous: { selection: Selection; offer: RenewalOffer },
  planId: string | undefined,
  version: CatalogVersion,
) {
  const { selection, offer } = previous;
  if (planId === undefined) {
    return { selection, quote: renewalQuote(selection, offer.amountInCents, version) };
  }
  if (planId === selection.plan || !plansFor(version).some(plan => plan.id === planId)) {
    throw new Error('renewal_quote_changed');
  }
  const nextSelection = { ...selection, plan: planId };
  return { selection: nextSelection, quote: renewalQuote(nextSelection, undefined, version) };
}
