import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SELECTION, catalogVersionAt, plansFor } from '../src/lib/course-pricing/catalog.ts';
import { parseRenewalLookup, parseRenewalSigner, renewalCheckoutQuote, renewalQuote, RENEWAL_LEGAL_SNAPSHOT } from '../src/lib/course-pricing/renewal.ts';

test('name, email and Colombian or international phone can each find a paid course', () => {
  assert.deepEqual(parseRenewalLookup({ name: '  María   Lozano ' }), { name: 'María Lozano', email: null, phone: null });
  assert.deepEqual(parseRenewalLookup({ email: ' ESTUDIANTE@EXAMPLE.COM ' }), { name: null, email: 'estudiante@example.com', phone: null });
  assert.deepEqual(parseRenewalLookup({ phone: '300 234 0101' }), { name: null, email: null, phone: '573002340101' });
  assert.deepEqual(parseRenewalLookup({ phone: '+33 123 45 67 89' }), { name: null, email: null, phone: '33123456789' });
  assert.equal(parseRenewalLookup({}), null);
  assert.equal(parseRenewalLookup({ email: 'not an email' }), null);
  assert.equal(parseRenewalLookup({ phone: 573002340101 }), null);
  assert.equal(parseRenewalSigner('<script>'), null);
});

test('renewal quotes use only the current cycle price for the verified plan and exam objective', () => {
  for (const plan of plansFor(catalogVersionAt())) {
    const quote = renewalQuote({ ...DEFAULT_SELECTION, plan: plan.id, objective: 'IELTS Academic' });
    assert.equal(quote.amountInCents, plan.price * 100);
    assert.equal(quote.classes, plan.weekly * 4);
    assert.equal(quote.objective, 'IELTS Academic');
  }
  assert.equal(renewalQuote(DEFAULT_SELECTION, 49500000).amountInCents, 49500000);
  assert.throws(() => renewalQuote({ ...DEFAULT_SELECTION, plan: 'invented' }));
  const orderTerms = JSON.parse(RENEWAL_LEGAL_SNAPSHOT);
  assert.match(orderTerms.sections[1].text, /sin tarifa de inscripción ni un nuevo cobro de plataforma/);
});

test('a verified historical price stays with the same plan across the Bogotá year boundary', () => {
  const selection = { ...DEFAULT_SELECTION, plan: 'constancia', objective: 'IELTS Academic' };
  const previous = { selection, offer: renewalQuote(selection, 49500000) };
  for (const date of ['2027-01-01T04:59:59.999Z', '2027-01-01T05:00:00.000Z']) {
    const version = catalogVersionAt(new Date(date));
    const renewal = renewalCheckoutQuote(previous, undefined, version);
    assert.deepEqual(renewal.selection, selection);
    assert.equal(renewal.quote.amountInCents, 49500000);
    assert.equal(renewal.quote.classes, 8);
    for (const invalid of ['constancia', 'invented', '']) {
      assert.throws(() => renewalCheckoutQuote(previous, invalid, version), /renewal_quote_changed/);
    }
  }
});

test('only a different plan uses the price in effect at checkout, without enrollment or exam fees', () => {
  const before = catalogVersionAt(new Date('2027-01-01T04:59:59.999Z'));
  const after = catalogVersionAt(new Date('2027-01-01T05:00:00.000Z'));
  const cases = [
    ['esencial', 320000, 350000], ['constancia', 540000, 590000], ['impulso', 760000, 830000],
    ['intensivo', 960000, 1060000], ['diario', 1160000, 1290000],
  ] as const;
  for (const [planId, price2026, price2027] of cases) {
    const selection = { ...DEFAULT_SELECTION, plan: planId === 'constancia' ? 'impulso' : 'constancia', objective: 'IELTS Academic' };
    const previous = { selection, offer: renewalQuote(selection, 49500000, before) };
    const oldQuote = renewalCheckoutQuote(previous, planId, before);
    const newQuote = renewalCheckoutQuote(previous, planId, after);
    assert.equal(oldQuote.quote.amountInCents, price2026 * 100);
    assert.equal(newQuote.quote.amountInCents, price2027 * 100);
    assert.deepEqual(newQuote.selection, { ...selection, plan: planId });
    assert.equal(newQuote.quote.objective, selection.objective);
    assert.notEqual(newQuote.quote.amountInCents, oldQuote.quote.amountInCents);
  }
});
