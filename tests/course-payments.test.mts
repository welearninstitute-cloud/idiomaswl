import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOrderInput, parseManualContact, parseProviderPayment, safeCourseReturnPath, isCourseRequestOrigin } from '../src/lib/course-pricing/payment.ts';
import { TERMS_VERSION,PRIVACY_VERSION,COURSE_LEGAL_READY } from '../src/lib/course-pricing/terms.ts';
import { COURSE_SALES_RELEASED, courseSalesEnabled } from '../src/lib/course-pricing/release.ts';
import { normalizeWhatsAppPhone } from '../src/lib/course-pricing/phone.ts';
import { catalogVersionAt, CATALOG_VERSION_2026, CATALOG_VERSION_2027, plansFor } from '../src/lib/course-pricing/catalog.ts';
const input={offerVersion:catalogVersionAt(),idempotencyKey:'12345678-1234-4234-8234-123456789012',selection:{language:'ingles',objective:'general',plan:'constancia',level:'No sé mi nivel'},contact:{studentName:'Estudiante Prueba',studentEmail:'Estudiante@Example.com',payerName:'Pagador Prueba',phone:'+573001234567',address:'Calle 10 # 20-30',city:'Bucaramanga, Colombia',purpose:'Mejorar mi inglés para estudiar en el exterior.',signerName:'Pagador Prueba'},acceptedTerms:TERMS_VERSION,reviewedTerms:TERMS_VERSION,acceptedPrivacy:PRIVACY_VERSION,acceptedAdult:true};

test('only a reviewed server price is eligible for a new order across the Bogotá cutover', () => {
  const before = new Date('2027-01-01T04:59:59.999Z');
  const after = new Date('2027-01-01T05:00:00.000Z');
  const legacy = { ...input, offerVersion: undefined };
  assert.equal(parseOrderInput(legacy, before)?.amountInCents, 54000000);
  assert.equal(parseOrderInput(legacy, after), null);
  assert.equal(parseOrderInput({ ...input, offerVersion: CATALOG_VERSION_2026 }, after), null);
  assert.equal(parseOrderInput({ ...input, offerVersion: CATALOG_VERSION_2027 }, before), null);
  assert.equal(parseOrderInput({ ...input, offerVersion: 'forged' }, after), null);
  for (const paymentMethod of ['bre_b', 'wompi']) {
    for (const instant of [before, after]) {
      const offerVersion = catalogVersionAt(instant);
      for (const plan of plansFor(offerVersion)) {
        const selection = { ...input.selection, plan: plan.id, price: 1 };
        const order = parseOrderInput({
          ...input, paymentMethod, selection, offerVersion,
          amountInCents: 1, classes: 1, instant: before.toISOString(),
        }, instant);
        assert.ok(order);
        assert.equal(order.offerVersion, offerVersion);
        assert.equal(order.amountInCents, plan.price * 100);
        assert.equal(order.classes, plan.weekly * 4);
        assert.equal(order.paymentMethod, paymentMethod);
        assert.ok(!('price' in order.selection));
      }
    }
  }
});
test('server calculates price and requires current explicit legal acceptance',()=>{
 const order=parseOrderInput({...input,amountInCents:1});assert.ok(order);assert.ok(order.amountInCents>1);assert.equal(order.acceptance.privacyVersion,PRIVACY_VERSION);
 assert.equal(order.contact.studentEmail,'estudiante@example.com');
 assert.equal(order.contact.phone,'+573001234567');
 assert.equal(order.acceptance.signedBy,'Pagador Prueba');
 for(const field of ['acceptedTerms','reviewedTerms','acceptedPrivacy','acceptedAdult'])assert.equal(parseOrderInput({...input,[field]:null}),null);
 assert.equal(parseOrderInput({...input,acceptedTerms:'old'}),null);
 assert.equal(parseOrderInput({...input,contact:{...input.contact,phone:'123'}}),null);
 assert.equal(parseOrderInput({...input,contact:{...input.contact,phone:'300 123 45 67'}})?.contact.phone,'+573001234567');
 assert.equal(parseOrderInput({...input,contact:{...input.contact,phone:'57 (300) 123-4567'}})?.contact.phone,'+573001234567');
 assert.equal(parseOrderInput({...input,contact:{...input.contact,phone:'+1 (415) 555-2671'}})?.contact.phone,'+14155552671');
 assert.equal(parseOrderInput({...input,contact:{...input.contact,address:'x'}}),null);
 assert.equal(parseOrderInput({...input,contact:{...input.contact,purpose:''}})?.contact.purpose,'');
 const thirdPartySignature=parseOrderInput({...input,contact:{...input.contact,signerName:'Representante Autorizada'}});
 assert.equal(thirdPartySignature?.contact.studentName,'Estudiante Prueba');
 assert.equal(thirdPartySignature?.contact.payerName,'Pagador Prueba');
 assert.equal(thirdPartySignature?.acceptance.signedBy,'Representante Autorizada');
 assert.equal(parseOrderInput({...input,contact:{...input.contact,signerName:''}}),null);
 assert.equal(parseOrderInput({...input,acceptedAdult:false}),null);
 assert.equal(COURSE_LEGAL_READY,true,'Approved terms can proceed when the operational sales flag is enabled');
});
test('manual enrollment records student, payer and signer as separate people',()=>{
 const contact={studentName:'Estudiante Prueba',payerName:'Pagador Prueba',signerName:'Representante Autorizada',phone:'3001234567',city:'Bucaramanga, Colombia',address:'Calle 10 # 20-30',purpose:''};
 assert.deepEqual(parseManualContact(contact,'estudiante@example.com'),{
  ...contact,studentEmail:'estudiante@example.com',phone:'+573001234567'
 });
 assert.equal(parseManualContact({...contact,signerName:''},'estudiante@example.com'),null);
 assert.equal(parseManualContact({...contact,phone:'123'},'estudiante@example.com'),null);
});
test('WhatsApp number accepts Colombian local entry and international E.164',()=>{
 assert.equal(normalizeWhatsAppPhone('3001234567'),'+573001234567');
 assert.equal(normalizeWhatsAppPhone('+57 300 123 4567'),'+573001234567');
 assert.equal(normalizeWhatsAppPhone('573001234567'),'+573001234567');
 assert.equal(normalizeWhatsAppPhone('+1 (415) 555-2671'),'+14155552671');
 for(const value of ['123','300-12','+000 300 123 4567','abc3001234567'])assert.equal(normalizeWhatsAppPhone(value),null);
});
test('released course sales retain an emergency stop',()=>{
 const previous=process.env.COURSE_SALES_EMERGENCY_DISABLED;
 delete process.env.COURSE_SALES_EMERGENCY_DISABLED;
 assert.equal(COURSE_SALES_RELEASED,true);
 assert.equal(courseSalesEnabled(),true);
 process.env.COURSE_SALES_EMERGENCY_DISABLED='true';
 assert.equal(courseSalesEnabled(),false);
 if(previous===undefined)delete process.env.COURSE_SALES_EMERGENCY_DISABLED;else process.env.COURSE_SALES_EMERGENCY_DISABLED=previous;
});
test('provider must identify transaction, currency and amount',()=>{
 const payment={id:'12345-abc',reference:'WC-12345678-1234-4234-8234-123456789012',currency:'COP',amount_in_cents:32000000,status:'APPROVED'};
 assert.ok(parseProviderPayment(payment));
 for(const patch of [{currency:'USD'},{amount_in_cents:1.5},{reference:'invented'},{status:'PAID'},{id:''}])assert.equal(parseProviderPayment({...payment,...patch}),null);
});
test('login return cannot leave the site or enter other app routes',()=>{
 assert.equal(safeCourseReturnPath('/inscripcion?orden=123'),'/inscripcion?orden=123');
 for(const path of ['//evil.example','/precios/../admin','/inscripcion-evil','https://evil.example','/precios\\@evil.example'])assert.equal(safeCourseReturnPath(path),'/dashboard');
});

test('same-origin validation respects Next proxy host without trusting arbitrary redirects',()=>{
 assert.equal(isCourseRequestOrigin('http://127.0.0.1:3106','127.0.0.1:3106','preview'),true);
 assert.equal(isCourseRequestOrigin('https://www.idiomaswl.com','www.idiomaswl.com','production'),true);
 assert.equal(isCourseRequestOrigin('https://evil.example','www.idiomaswl.com','production'),false);
 assert.equal(isCourseRequestOrigin('https://evil.example','evil.example','production'),false);
 assert.equal(isCourseRequestOrigin(null,'www.idiomaswl.com','production'),false);
 assert.equal(isCourseRequestOrigin('http://www.idiomaswl.com','www.idiomaswl.com','production'),false);
});
