import 'server-only';
import { createHash } from 'node:crypto';
import { isId } from './store-envelope.server.ts';

const endpoint = 'https://api.resend.com/emails';
const validProviderId = (value: unknown): value is string =>
  typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value);

type Delivery = 'sent' | 'delivered' | 'bounced' | 'failed' | 'complained';

// Terminal rejection of the request, as distinct from a temporary failure or
// a timeout where Resend may have already accepted the message.
export class NoticeRejected extends Error {}

// Transactional sender and one internal inbox only. Accept a display name on
// the sender, never headers, lists of recipients or a second mailbox.
const mailbox = /^[\w%+'-]+(?:\.[\w%+'-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
function addresses() {
  const from = process.env.BECA_NOTIFY_FROM;
  const to = process.env.BECA_NOTIFY_TO;
  if (!from || !to || from.length > 320 || to.length > 254 || !mailbox.test(to)) return null;
  const sender = /^[^<>@,;\r\n]+ <([^<>]+)>$/.exec(from)?.[1] ?? from;
  if (sender.length > 254 || !mailbox.test(sender) || /\p{Cc}/u.test(from)) return null;
  return { from, to };
}

const usableToken = (value?: string): value is string => !!value && /^[!-~]+$/.test(value);

// Opening a call and sending an alert use the same validation. No network
// access or status-reading credential is necessary for this local check.
export function notificationConfigured(): boolean {
  return !!addresses() && usableToken(process.env.RESEND_API_KEY);
}

function buildNotice(id: string, confirmedRecipient?: string) {
  const config = addresses();
  const testing = confirmedRecipient !== undefined;
  if (!config || !isId(id) || (testing && confirmedRecipient !== config.to)) throw new Error('beca_notification_config');
  const { from, to } = config;
  const message = testing ? {
    subject: 'WeLearn · Prueba de avisos de becas · ' + id.slice(0, 8).toUpperCase(),
    text: 'Este mensaje comprueba la recepción de los avisos de becas de WeLearn. Es una prueba sin datos de estudiantes.',
  } : {
    subject: 'WeLearn · Nueva postulación a becas',
    text: 'Hay una nueva postulación a becas. Ingresa al panel privado para revisarla.\n\nhttps://www.idiomaswl.com/becas/revision',
  };
  const idempotencyKey = createHash('sha256').update((testing ? 'becas:prueba:' : 'becas:aviso:') + id).digest('hex');
  return { payload: { from, to: [to], ...message }, idempotencyKey };
}

export function prepareTestNotice(confirmedRecipient: string, testId: string) {
  if (!confirmedRecipient) throw new Error('beca_test_recipient_required');
  return buildNotice(testId, confirmedRecipient);
}

async function submit({ payload, idempotencyKey }: ReturnType<typeof buildNotice>): Promise<string> {
  const token = process.env.RESEND_API_KEY;
  if (!usableToken(token)) throw new Error('beca_notification_config');
  const response = await fetch(endpoint, {
    method: 'POST', redirect: 'error', cache: 'no-store',
    headers: {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
      'Idempotency-Key': idempotencyKey,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5_000),
  });
  if ([400, 401, 403, 404, 422].includes(response.status)) throw new NoticeRejected('beca_rejected_' + response.status);
  if (!response.ok) throw new Error('beca_notification_' + response.status);
  const providerId = (await response.json())?.id;
  if (!validProviderId(providerId)) throw new Error('beca_notification_response');
  return providerId;
}

export async function sendApplicationNotice(id: string) {
  return submit(buildNotice(id));
}

// No HTTP route exposes this function. Only use with an explicitly authorized
// test and a random test UUID unrelated to any application.
export async function sendTestNotice(confirmedRecipient: string, testId: string): Promise<string> {
  return submit(prepareTestNotice(confirmedRecipient, testId));
}

export async function checkNoticeDelivery(providerId: string): Promise<Delivery> {
  const token = process.env.BECA_RESEND_STATUS_KEY;
  if (!usableToken(token) || !validProviderId(providerId)) throw new Error('beca_delivery_config');
  const response = await fetch(endpoint + '/' + providerId, {
    method: 'GET', redirect: 'error', cache: 'no-store',
    headers: { Authorization: 'Bearer ' + token },
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error('beca_delivery_' + response.status);
  // Never log, return or persist the full response (it contains the recipient).
  const email = await response.json();
  if (email?.id !== providerId || typeof email.last_event !== 'string') throw new Error('beca_delivery_response');
  switch (email.last_event) {
    case 'delivered': return 'delivered';
    case 'bounced': return 'bounced';
    case 'complained': return 'complained';
    case 'failed':
    case 'suppressed':
    case 'canceled': return 'failed';
    // Pending, delayed and unknown events do not prove delivery. Opening a
    // tracking pixel or scanning a link is not proof of a human reading mail.
    default: return 'sent';
  }
}
