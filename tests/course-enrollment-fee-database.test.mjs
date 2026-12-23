import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PGlite } from '../.local-tools/node_modules/@electric-sql/pglite/dist/index.js';

test('enrollment and one-time exam platform fees are frozen and verified', async () => {
  const db = new PGlite();
  try {
    await db.exec('create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key)');
    await db.exec('create schema storage; create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[])');
    for (const file of [
      '20260907202922_course_orders_wompi.sql', '20260908173000_course_payment_recovery.sql', '20261031172547_course_enrollment_fee.sql',
      '20261031174346_course_exam_platform_fee.sql', '20261105090000_manual_course_enrollment_invites.sql',
      '20261109202857_allow_course_terms_v5.sql', '20261201134202_course_renewals.sql',
      '20261201150616_renewal_by_contact.sql', '20261201154754_renewal_retry_window.sql',
      '20261201163540_first_course_transfer.sql', '20261201163547_course_payment_integrity.sql',
    ]) {
      await db.exec(await readFile(new URL(`../supabase/migrations/${file}`, import.meta.url), 'utf8'));
    }
    await db.exec("create table public.profiles(id uuid primary key,email text); create table public.exam_access_grants(user_id uuid,source text,status text); grant select on public.profiles,public.exam_access_grants to service_role");
    await db.exec('set role service_role');
    let counter = 0;
    const create = async ({key=`12345678-1234-4234-8234-${String(++counter).padStart(12,'0')}`,amount=32000000,objective='general',email='student@example.com',terms='course-20261031-v4',method='wompi',offer='classes-4w-20260906'}={}) =>
      (await db.query('select * from public.prepare_course_order_with_fee($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
        [null,email,'a'.repeat(64),key,'sandbox',offer,{language:'ingles',plan:'esencial',objective},{studentEmail:email,...(method === 'bre_b' ? { acceptance: { paymentMethod: method, attemptId: key } } : {})},amount,4,terms])).rows[0];
    const approve = (order,id,amount=Number(order.amount_in_cents)) => db.query('select public.record_course_payment($1,$2,$3,$4,$5,$6,$7,$8)',
      [order.reference,'sandbox',id,amount,'COP','APPROVED',new Date().toISOString(),`approved-${id}`]);

    // Exercise both catalogs in one ledger. Reissuing the same key cannot reprice an open order.
    const december = { email: 'december@example.test', terms: 'course-20261201-v6' };
    const january = { ...december, offer: 'classes-4w-20270101', amount: 35000000 };
    const issued = await create(december);
    const current = await create({ ...january, email: 'january@example.test', objective: 'IELTS Academic', method: 'bre_b' });
    assert.equal(current.offer_version, january.offer);
    assert.equal(Number(current.amount_in_cents), 49320000);
    await assert.rejects(create({ ...january, key: issued.idempotency_key }), /idempotency_conflict/);
    const retry = await create({ ...december, key: issued.idempotency_key });
    assert.equal(retry.id, issued.id);
    assert.equal(Number(retry.amount_in_cents), 36420000);
    assert.equal(retry.expires_at.getTime(), issued.expires_at.getTime());
    await assert.rejects(approve(issued, 'wrong-new-price', 39420000), /payment_mismatch/);
    await approve(issued, 'approved-old-price');
    const later = await create(january);
    assert.equal(Number(later.amount_in_cents), 35000000);
    assert.equal(Number(later.enrollment_fee_in_cents), 0);

    const first = await create();
    const updatedTerms = await create({email:'v5@example.com',terms:'course-20261109-v5'});
    assert.equal(updatedTerms.terms_version,'course-20261109-v5');
    await assert.rejects(create({email:'unsupported@example.com',terms:'course-20261109-v6'}),/invalid_order_identity/);
    assert.equal(Number(first.enrollment_fee_in_cents),4420000);
    assert.equal(Number(first.platform_fee_in_cents),0);
    assert.equal(Number(first.amount_in_cents),36420000);
    assert.equal(first.enrollment_fee_reason,'first_enrollment');
    assert.equal(first.platform_fee_reason,'not_exam');
    assert.equal((await create({key:first.idempotency_key})).id,first.id);
    await assert.rejects(create(),/open_order_exists/);
    await assert.rejects(approve(first,'wrong-amount',32000000),/payment_mismatch/);
    await approve(first,'payment-one');

    const continuous = await create();
    assert.equal(Number(continuous.enrollment_fee_in_cents),0);
    assert.equal(Number(continuous.platform_fee_in_cents),0);
    assert.equal(continuous.enrollment_fee_reason,'continuous_cycle');
    await approve(continuous,'payment-two');
    await db.query("update public.course_payment_transactions set observed_at=now()-interval '43 days'");

    const exam = await create({objective:'IELTS Academic'});
    assert.equal(Number(exam.enrollment_fee_in_cents),4420000);
    assert.equal(Number(exam.platform_fee_in_cents),9900000);
    assert.equal(exam.platform_fee_reason,'first_exam');
    assert.equal(Number(exam.amount_in_cents),46320000);
    await assert.rejects(approve(exam,'wrong-exam-amount',36420000),/payment_mismatch/);
    await approve(exam,'payment-three');

    const otherExam = await create({objective:'TOEFL iBT'});
    assert.equal(Number(otherExam.enrollment_fee_in_cents),0);
    assert.equal(Number(otherExam.platform_fee_in_cents),0);
    assert.equal(otherExam.platform_fee_reason,'previous_exam_course');
    assert.equal(Number(otherExam.amount_in_cents),32000000);

    const japanese = await create({objective:'JLPT',email:'japanese@example.com'});
    assert.equal(Number(japanese.platform_fee_in_cents),9900000,'every listed exam objective is eligible');

    const legacy=(await db.query('select * from public.prepare_course_order($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
      [null,'legacy@example.com','a'.repeat(64),'52345678-1234-4234-8234-123456789012','sandbox','old-offer',{objective:'TOPIK I'},{studentEmail:'legacy@example.com'},32000000,4,'old-terms'])).rows[0];
    await approve(legacy,'legacy-payment');
    const grandfathered=await create({objective:'DELF',email:'legacy@example.com'});
    assert.equal(Number(grandfathered.platform_fee_in_cents),0);
    assert.equal(grandfathered.platform_fee_reason,'previous_exam_course');

    await db.exec('reset role');
    await db.exec("insert into auth.users values ('62345678-1234-4234-8234-123456789012'); insert into public.profiles values ('62345678-1234-4234-8234-123456789012','assigned@example.com'); insert into public.exam_access_grants values ('62345678-1234-4234-8234-123456789012','welearn','active')");
    await db.exec('set role service_role');
    const assigned=await create({objective:'Goethe',email:'assigned@example.com'});
    assert.equal(Number(assigned.platform_fee_in_cents),0);
    assert.equal(assigned.platform_fee_reason,'existing_welearn_access');

    const bankPurchase = { email: 'new-student@example.test', objective: 'IELTS Academic', terms: 'course-20261201-v6', method: 'bre_b' };
    const transfer = await create(bankPurchase);
    assert.equal(Number(transfer.amount_in_cents), 46320000);
    assert.equal(transfer.renewal_payment_method, 'bre_b');
    assert.equal(transfer.renewed_from_payment, null);
    assert.equal(transfer.expires_at - transfer.created_at, 15 * 60 * 1000);
    assert.equal((await create({ ...bankPurchase, key: transfer.idempotency_key })).id, transfer.id);
    await assert.rejects(create({ ...bankPurchase, method: 'wompi' }), /open_order_exists/);
    await db.query('select public.report_course_renewal_transfer($1)', [transfer.id]);
    await db.query('select public.cancel_unpaid_renewal_transfer($1)', [transfer.id]);
    await assert.rejects(create({ ...bankPurchase, key: transfer.idempotency_key }), /order_attempt_closed/);

    const next = await create({ ...bankPurchase, method: 'wompi' });
    assert.equal(Number(next.amount_in_cents), Number(transfer.amount_in_cents));
    assert.equal(next.expires_at - next.created_at, 15 * 60 * 1000);
    const admin = '62345678-1234-4234-8234-123456789012';
    const confirm = (order, reference = 'BANK-NEW-001', amount = Number(order.amount_in_cents)) =>
      db.query('select public.confirm_course_renewal_transfer($1,$2,$3,$4) as confirmed', [order.id, admin, reference, amount]);

    await db.query("select public.record_course_payment($1,'sandbox','new-pending',$2,'COP','PENDING',now(),'new-pending')",
      [next.reference, next.amount_in_cents]);
    await db.query('select public.report_course_renewal_transfer($1)', [transfer.id]);
    await assert.rejects(confirm(transfer), /bank_cycle_already_paid/);

    const actual = await create({ ...bankPurchase, email: 'new-paying-student@example.test' });
    await assert.rejects(approve(actual, 'forged-bank-credit'), /payment_method_mismatch/);
    await db.query('select public.report_course_renewal_transfer($1)', [actual.id]);
    await assert.rejects(confirm(actual, 'BANK-NEW-002', 32000000), /bank_amount_mismatch/);
    assert.equal((await confirm(actual, 'BANK-NEW-002')).rows[0].confirmed, true);
    assert.equal((await confirm(actual, 'BANK-NEW-002')).rows[0].confirmed, true);
    assert.equal((await db.query('select sessions from public.course_enrollments where order_id=$1', [actual.id])).rows[0].sessions, 8);
    const nextCycle = await create({ ...bankPurchase, email: actual.purchaser_email, method: 'wompi' });
    assert.equal(Number(nextCycle.amount_in_cents), 32000000);

    const timedOut = await create({ email: 'expired@example.test', terms: bankPurchase.terms });
    await db.exec('reset role');
    await db.query("update public.course_orders set created_at=now()-interval '16 minutes', expires_at=now()-interval '1 minute' where id in ($1,$2)", [timedOut.id, next.id]);
    await db.exec('set role service_role');
    await assert.rejects(create({ ...bankPurchase, method: 'wompi' }), /open_order_exists/);
    await assert.rejects(create({ email: timedOut.purchaser_email, terms: timedOut.terms_version, key: timedOut.idempotency_key }), /order_attempt_closed/);
    const fresh = await create({ email: timedOut.purchaser_email, terms: timedOut.terms_version, method: 'bre_b' });
    assert.notEqual(fresh.id, timedOut.id);

    const paymentId = 'verified-transaction';
    const queue = (order, amount = Number(order.amount_in_cents)) => db.query(
      'select public.queue_verified_course_payment($1,$2,$3,$4) as id', [order.reference, order.environment, paymentId, amount]);
    assert.equal((await queue(fresh)).rows[0].id, null);
    assert.equal((await queue(timedOut, 1)).rows[0].id, null);
    await db.query('select public.queue_course_payment_reconciliation($1,$2,$3)', [next.reference, 'sandbox', paymentId]);
    assert.equal((await queue(timedOut)).rows[0].id, timedOut.id);
    assert.equal((await db.query('select order_id from course_payment_reconciliation_queue where provider_id=$1', [paymentId])).rows[0].order_id, timedOut.id);

    await db.query('select public.cancel_unpaid_renewal_transfer($1)', [fresh.id]);
    const secondOrder = await create({ email: timedOut.purchaser_email, terms: timedOut.terms_version });
    assert.notEqual(secondOrder.id, timedOut.id);
    await approve(secondOrder, 'second-order-payment');
    await approve(timedOut, 'late-first-payment');
    assert.equal((await db.query('select status from course_payment_transactions where order_id=$1', [timedOut.id])).rows[0].status, 'APPROVED');
    assert.equal((await db.query('select order_id from course_enrollments where order_id=$1', [timedOut.id])).rows.length, 0);
    assert.equal((await db.query('select kind from course_coordination_jobs where order_id=$1', [timedOut.id])).rows[0].kind, 'financial_review');
    const lease = '72345678-1234-4234-8234-123456789012';
    const claim = order => db.query("select public.claim_course_job($1,'student_welcome',$2) as claimed", [order.id, lease]);
    assert.equal((await claim(timedOut)).rows[0].claimed, false);
    assert.equal((await claim(secondOrder)).rows[0].claimed, true);
    await db.query("select public.record_course_payment($1,'sandbox','second-order-payment',$2,'COP','VOIDED',now(),'voided-payment')", [secondOrder.reference, secondOrder.amount_in_cents]);
    const ownerJob = await db.query("select public.claim_course_job($1,'owner_notification',$2) as claimed", [secondOrder.id, lease]);
    assert.equal(ownerJob.rows[0].claimed, false);

    await db.exec('set role anon');
    await assert.rejects(queue(timedOut), /permission denied/);
    await assert.rejects(create({email:'anon@example.com'}),/permission denied/);
  } finally { await db.close(); }
});
