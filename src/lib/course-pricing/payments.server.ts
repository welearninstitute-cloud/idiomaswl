import 'server-only';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import { getWompiServerConfig } from '@/lib/wompi/server';
import { createWompiIntegritySignature } from '@/lib/wompi/security';
import { wompiPrivateAuthorization } from '@/lib/wompi/validation';
import { parseProviderPayment, type parseOrderInput } from './payment';
import { TERMS_VERSION, LEGACY_COURSE_TERMS_VERSION, COURSE_LEGAL_SNAPSHOT } from './terms';
import { courseSalesEnabled } from './release';
import { LEGACY_RENEWAL_TERMS_VERSION, RENEWAL_TERMS_VERSION } from './renewal';
import { fulfillPaidCourseOrder } from './fulfillment.server';
import { catalogVersionAt, ENROLLMENT_FEE_COP, ENROLLMENT_FEE_VERSION, EXAM_PLATFORM_FEE_COP, EXAM_PLATFORM_FEE_VERSION, hasExamObjective } from './catalog';

export { courseSalesEnabled } from './release';
export async function courseUser() {
  const { createClient } = await import('@/lib/supabase/server');
  const { data:{user},error }=await (await createClient()).auth.getUser();
  return !error && user?.email_confirmed_at && user.email ? user : null;
}
function accessSecret() {
  const value=process.env.COURSE_ORDER_ACCESS_SECRET;
  if(!value || value.length<32) throw new Error('course_access_not_configured');
  return value;
}
function orderAccessToken(idempotencyKey:string) { return createHmac('sha256',accessSecret()).update(idempotencyKey).digest('base64url'); }
function orderAccessHash(token:string) { return createHash('sha256').update(token).digest('hex'); }
export function courseOrderAccessHash(idempotencyKey: string) { return orderAccessHash(orderAccessToken(idempotencyKey)); }
export function courseOrderCookie(orderId:string,idempotencyKey:string) {
  const secure=process.env.VERCEL_ENV==='production'?'; Secure':'';
  return `wl_course_order=${orderId}.${orderAccessToken(idempotencyKey)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${secure}`;
}
function bankCancellationToken(orderId: string, attemptId: string) {
  return createHmac('sha256', accessSecret()).update(`bre-b-cancel:${orderId}:${attemptId}`).digest('hex');
}

export function bankCancellationCookie(orderId: string, attemptId: string) {
  const secure = process.env.VERCEL_ENV === 'production' ? '; Secure' : '';
  return `wl_breb_cancel=${orderId}.${bankCancellationToken(orderId, attemptId)}; Path=/api/course-orders; HttpOnly; SameSite=Strict; Max-Age=604800${secure}`;
}

export async function canCancelBankOrder(order: {
  id: string; environment?: string; user_id?: string | null; contact?: { acceptance?: { attemptId?: unknown } };
}, request: Request, reported: boolean) {
  const attemptId = order.contact?.acceptance?.attemptId;
  if (process.env.VERCEL_ENV !== 'production' && process.env.COURSE_RENEWAL_BANK_DEMO === 'true' &&
      order.environment === 'sandbox' && typeof attemptId !== 'string') return true;
  // Legacy unreported orders can still be cancelled by a browser that can already access the order.
  if (typeof attemptId !== 'string' && !reported) return true;
  if (typeof attemptId === 'string') {
    const provided = request.headers.get('cookie')?.match(/(?:^|;\s*)wl_breb_cancel=([a-f0-9-]{36})\.([a-f0-9]{64})(?:;|$)/);
    if (provided?.[1] === order.id && timingSafeEqual(
      Buffer.from(provided[2], 'hex'), Buffer.from(bankCancellationToken(order.id, attemptId), 'hex'),
    )) return true;
  }
  const user = await courseUser();
  return !!user && user.id === order.user_id;
}

function requestAccessToken(request:Request,orderId:string) {
  const cookie=request.headers.get('cookie')?.split(';').map(value=>value.trim()).find(value=>value.startsWith('wl_course_order='))?.slice(16)??'';
  const prefix=`${orderId}.`;
  return cookie.startsWith(prefix)?cookie.slice(prefix.length):'';
}
function hashesMatch(value:string,expected:string) {
  const actual=orderAccessHash(value);
  return actual.length===expected.length && timingSafeEqual(Buffer.from(actual),Buffer.from(expected));
}
export function hasCourseOrderProof(order: { id: string; access_token_hash: string }, request: Request) {
  const token = requestAccessToken(request, order.id);
  return !!token && hashesMatch(token, order.access_token_hash);
}
export async function prepareCourseOrder(input:NonNullable<ReturnType<typeof parseOrderInput>>) {
  // A transfer availability check can straddle midnight after validating the form.
  if (input.offerVersion !== catalogVersionAt()) throw new Error('catalog_changed');
  const config=getWompiServerConfig();
  if (process.env.VERCEL_ENV!=='production' && config.environment==='production') throw new Error('production_disabled_outside_production');
  const acceptance = {
    ...input.acceptance,
    snapshot: COURSE_LEGAL_SNAPSHOT,
    sha256: createHash('sha256').update(COURSE_LEGAL_SNAPSHOT).digest('hex'),
    ...(input.paymentMethod === 'bre_b' ? { paymentMethod: input.paymentMethod, attemptId: input.idempotencyKey } : {}),
  };
  const {data,error}=await createAdminClient().rpc('prepare_course_order_with_fee',{
    p_user:null,p_email:input.contact.studentEmail,p_access_hash:courseOrderAccessHash(input.idempotencyKey),p_key:input.idempotencyKey,p_environment:config.environment,p_offer:input.offerVersion,
    p_selection:input.selection,p_contact:{...input.contact,acceptance},p_amount:input.amountInCents,p_classes:input.classes,p_terms:input.termsVersion,
  }).abortSignal(AbortSignal.timeout(10000));
  if(error){
    const known=['open_order_exists','order_attempt_closed','idempotency_conflict','order_rate_limit'].find(code=>error.message.includes(code));
    throw new Error(known??'order_storage_unavailable');
  }
  if(!data || data.renewal_payment_method !== input.paymentMethod)throw new Error('order_storage_unavailable');
  const fee=Number(data.enrollment_fee_in_cents);
  const platformFee=Number(data.platform_fee_in_cents);
  if(data.offer_version!==input.offerVersion || data.classes!==input.classes
    || data.enrollment_fee_version!==ENROLLMENT_FEE_VERSION || ![0,ENROLLMENT_FEE_COP*100].includes(fee)
    || data.platform_fee_version!==EXAM_PLATFORM_FEE_VERSION || ![0,EXAM_PLATFORM_FEE_COP*100].includes(platformFee)
    || (!hasExamObjective(input.selection) && platformFee!==0)
    || Number(data.amount_in_cents)!==input.amountInCents+fee+platformFee) throw new Error('course_fee_mismatch');
  return data;
}
export async function ownedCourseOrder(id:string,userId:string) {
  const {data,error}=await createAdminClient().from('course_orders').select('*').eq('id',id).eq('user_id',userId).abortSignal(AbortSignal.timeout(8000)).maybeSingle();
  if (error) throw new Error('order_storage_unavailable');
  return data;
}
export async function accessibleCourseOrder(id:string,request:Request) {
  const {data,error}=await createAdminClient().from('course_orders').select('*').eq('id',id).abortSignal(AbortSignal.timeout(8000)).maybeSingle();
  if(error)throw new Error('order_storage_unavailable');
  if(!data)return null;
  if(hasCourseOrderProof(data,request))return data;
  const user=await courseUser();
  return user && data.user_id===user.id?data:null;
}
export async function courseOrderState(orderId:string) {
  const db=createAdminClient();
  const [payments,enrollment,jobs]=await Promise.all([
    db.from('course_payment_transactions').select('provider_id,status').eq('order_id',orderId).abortSignal(AbortSignal.timeout(8000)),
    db.from('course_enrollments').select('order_id').eq('order_id',orderId).abortSignal(AbortSignal.timeout(8000)).maybeSingle(),
    db.from('course_coordination_jobs').select('kind').eq('order_id',orderId).abortSignal(AbortSignal.timeout(8000)),
  ]);
  if(payments.error||enrollment.error||jobs.error) throw new Error('order_storage_unavailable');
  const approved=payments.data.filter(p=>p.status==='APPROVED');
  return { status:jobs.data.some(j=>j.kind==='financial_review')?'review':approved.length && enrollment.data?'paid':payments.data.some(p=>p.status==='PENDING')?'pending':payments.data.length?'not_completed':'created', payments:payments.data };
}
export async function checkoutForOrder(order:Record<string,unknown>,origin:string) {
  if(order.renewal_payment_method==='bre_b')return {status:'bank_transfer'};
  const config=getWompiServerConfig();
  if(config.environment!==order.environment || (process.env.VERCEL_ENV!=='production'&&config.environment==='production')) throw new Error('environment_mismatch');
  if (!courseSalesEnabled() || ![TERMS_VERSION,LEGACY_COURSE_TERMS_VERSION,RENEWAL_TERMS_VERSION,LEGACY_RENEWAL_TERMS_VERSION,'course-20261031-v4','course-20261031-v3','course-20260912-v2','course-20260907-v1'].includes(String(order.terms_version))) throw new Error('terms_unavailable');
  const state=await courseOrderState(String(order.id));
  if(state.status==='paid'||state.status==='review'||state.status==='pending') return {status:state.status};
  const expirationTime=new Date(String(order.expires_at)).toISOString();
  if(new Date(expirationTime).getTime()<=Date.now()) return {status:'expired'};
  // Issued orders keep their original total and expiry even across a catalog change.
  const reference=String(order.reference),amountInCents=Number(order.amount_in_cents);
  const integrity=createWompiIntegritySignature({reference,amountInCents,currency:'COP',expirationTime,integritySecret:config.integritySecret});
  const url=new URL('https://checkout.wompi.co/p/');
  url.search=new URLSearchParams({'public-key':config.publicKey,currency:'COP','amount-in-cents':String(amountInCents),reference,'signature:integrity':integrity,'expiration-time':expirationTime,'redirect-url':new URL('/inscripcion?orden='+String(order.id),origin).href}).toString();
  return {status:'ready',checkoutUrl:url.href};
}

async function queueVerifiedCoursePayment(payment: NonNullable<ReturnType<typeof parseProviderPayment>>, environment: string) {
  const { data, error } = await createAdminClient().rpc('queue_verified_course_payment', {
    p_reference: payment.reference,
    p_environment: environment,
    p_provider_id: payment.id,
    p_amount: payment.amount_in_cents,
  }).abortSignal(AbortSignal.timeout(10000));
  if (error) throw new Error('payment_queue_unavailable');
  if (typeof data !== 'string') throw new Error('payment_order_mismatch');
}

async function finishPaymentReconciliation(transactionId:string,success:boolean,error?:unknown) {
  const config=getWompiServerConfig();
  const message=error instanceof Error?error.message:String(error??'failed');
  const {error:rpcError}=await createAdminClient().rpc('finish_course_payment_reconciliation',{
    p_environment:config.environment,p_provider_id:transactionId,p_success:success,p_error:success?null:message,
  }).abortSignal(AbortSignal.timeout(10000));
  if(rpcError)throw new Error('payment_queue_unavailable');
}

/** Always obtain amount, reference and status from Wompi; webhook unsigned fields are not authority. */
export async function reconcileCoursePayment(transactionId:string,options:{ expectedOrderId?: string; recoverQueued?: boolean } = {}) {
  if(!/^[A-Za-z0-9_-]{6,120}$/.test(transactionId)) throw new Error('invalid_transaction');
  const config=getWompiServerConfig();
  const { expectedOrderId, recoverQueued = false } = options;
  if (process.env.VERCEL_ENV !== 'production' && config.environment === 'production') throw new Error('environment_mismatch');
  let queued = recoverQueued;
  let orderId:string;
  try {
    const response=await fetch(`${config.apiBaseUrl}/transactions/${encodeURIComponent(transactionId)}`,{headers:{Authorization:wompiPrivateAuthorization(config),Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok) throw new Error('provider_unavailable');
    const raw=await response.json();
    const payment=parseProviderPayment(raw.data);
    if(!payment || payment.id!==transactionId) throw new Error('invalid_provider_payment');
    if(expectedOrderId && payment.reference!=='WC-'+expectedOrderId) throw new Error('payment_order_mismatch');
    await queueVerifiedCoursePayment(payment, config.environment);
    queued = true;
    const {data,error}=await createAdminClient().rpc('record_course_payment',{
      p_reference:payment.reference,p_environment:config.environment,p_provider_id:payment.id,p_amount:payment.amount_in_cents,p_currency:payment.currency,p_status:payment.status,p_observed:new Date().toISOString(),
      p_fingerprint:createHash('sha256').update(JSON.stringify([config.environment,payment])).digest('hex'),
    }).abortSignal(AbortSignal.timeout(10000));
    if(error||!data)throw new Error('payment_storage_unavailable');
    orderId=data as string;
    await finishPaymentReconciliation(transactionId,true);
  } catch(error) {
    if (queued) { try{await finishPaymentReconciliation(transactionId,false,error);}catch{} }
    throw error;
  }
  await fulfillPaidCourseOrder(orderId);
  return orderId;
}

export async function recoverCoursePayments(limit=10) {
  const db=createAdminClient(),now=new Date().toISOString();
  const {data:queued,error}=await db.from('course_payment_reconciliation_queue')
    .select('provider_id').eq('environment', getWompiServerConfig().environment)
    .in('status',['pending','failed']).lte('next_attempt_at',now)
    .order('next_attempt_at',{ascending:true}).limit(limit).abortSignal(AbortSignal.timeout(10000));
  if(error)throw new Error('payment_queue_unavailable');
  let paymentsRecovered=0,paymentsPending=0;
  for(const item of queued??[]){
    try{await reconcileCoursePayment(String(item.provider_id), { recoverQueued: true });paymentsRecovered+=1;}
    catch{paymentsPending+=1;}
  }

  const [retryable,stale]=await Promise.all([
    db.from('course_coordination_jobs').select('order_id').in('kind',['student_welcome','owner_notification'])
      .in('status',['pending','failed']).lte('next_attempt_at',now).limit(limit).abortSignal(AbortSignal.timeout(10000)),
    db.from('course_coordination_jobs').select('order_id').in('kind',['student_welcome','owner_notification'])
      .eq('status','processing').lt('updated_at',new Date(Date.now()-5*60*1000).toISOString()).limit(limit).abortSignal(AbortSignal.timeout(10000)),
  ]);
  if(retryable.error||stale.error)throw new Error('course_job_lookup_failed');
  const orderIds=[...new Set([...(retryable.data??[]),...(stale.data??[])].map(item=>String(item.order_id)))].slice(0,limit);
  let fulfillmentsRecovered=0,fulfillmentsPending=0;
  for(const orderId of orderIds){
    try{await fulfillPaidCourseOrder(orderId);fulfillmentsRecovered+=1;}
    catch{fulfillmentsPending+=1;}
  }
  return {paymentsChecked:(queued??[]).length,paymentsRecovered,paymentsPending,fulfillmentsChecked:orderIds.length,fulfillmentsRecovered,fulfillmentsPending};
}
