import { createHash } from 'node:crypto';
import { createClient } from '@/lib/supabase/server';
import { chatLabLanguage, type ChatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';
import {
  CHATLAB_COURSE, inspectChatLab, savedChatLab,
} from '@/lib/student-dashboard/chatlab-progress.server';

export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  Vary: 'Cookie',
};
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status, headers });
const unavailable = () => fail(503, 'unavailable');
const MAX_BYTES = 8192;

async function session(language: ChatLabLanguage) {
  const db = await createClient();
  const { data: { user }, error } = await db.auth.getUser();
  if (error && error.status && error.status >= 500) throw error;
  if (error || !user || user.is_anonymous) return null;
  // Stable local-storage partition for shared devices, never an authorization
  // credential. Only the verified cookie session supplies the database ID.
  const account = createHash('sha256').update('chatlab:' + user.id).digest('hex');
  return { db, account, key: { user_id: user.id, course_slug: CHATLAB_COURSE, step_id: language.id } };
}

export async function GET(request: Request) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return fail(403, 'forbidden');
  const language = chatLabLanguage(new URL(request.url));
  if (!language) return fail(400, 'invalid_language');
  try {
    const actor = await session(language);
    if (!actor) return fail(401, 'unauthenticated');
    const { db, account, key } = actor;
    const { data, error } = await db.from('user_progress')
      .select('last_stage,completed_at').match(key).maybeSingle();
    if (error) return unavailable();
    if (!data) return Response.json({ account }, { headers });
    const saved = savedChatLab(data, language);
    if (!saved) return fail(422, 'incompatible');
    const { snapshot, cursor, savedAt } = saved;
    return Response.json({ account, snapshot, cursor, savedAt }, { headers });
  } catch {
    return unavailable();
  }
}

// Enforce the byte limit even for a streamed request with no Content-Length.
async function readBody(request: Request, language: ChatLabLanguage) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error();
  const bytes = new Uint8Array(MAX_BYTES);
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (size + value.length > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, size);
    size += value.length;
  }
  const body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, size)));
  if (!body || typeof body.account !== 'string' || !/^[0-9a-f]{64}$/.test(body.account)
    || Object.keys(body).some(key => !['account', 'snapshot', 'cursor', 'previous'].includes(key))) throw new Error();
  const { snapshot, cursor } = inspectChatLab(body.snapshot, body.cursor, language);
  const previous: unknown = body.previous;
  if (previous !== null && (typeof previous !== 'string' || new Date(previous).toISOString() !== previous)) {
    throw new Error();
  }
  return { account: body.account, stage: JSON.stringify({ snapshot, cursor }), previous };
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  // NextURL normalizes loopback IPs to localhost. Compare the browser's
  // actual Host (including the port), never a client-supplied forwarded host.
  const url = new URL(request.url);
  const host = request.headers.get('host') || url.host;
  const protocol = host === 'www.idiomaswl.com' ? 'https:' : url.protocol;
  if ((site && site !== 'same-origin') || (origin ? origin !== protocol + '//' + host : site !== 'same-origin')) {
    return fail(403, 'forbidden');
  }
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return fail(415, 'json_required');
  }
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return fail(413, 'too_large');
  const language = chatLabLanguage(url);
  if (!language) return fail(400, 'invalid_language');
  try {
    const actor = await session(language);
    if (!actor) return fail(401, 'unauthenticated');
    const { db, account, key } = actor;
    const body = await readBody(request, language).catch(() => false as const);
    if (body === null) return fail(413, 'too_large');
    if (body === false) return fail(400, 'invalid');
    if (account !== body.account) return fail(409, 'account_changed');
    const { previous, stage } = body;
    const savedAt = new Date(Math.max(Date.now(), previous ? Date.parse(previous) + 1 : 0)).toISOString();
    const changes = { last_stage: stage, completed_at: savedAt };
    const progress = db.from('user_progress');
    // Compare-and-set prevents a late pause in another tab from replacing a
    // newer save. A first save must insert a new row, never overwrite one.
    const write = previous === null
      ? progress.insert({ ...key, ...changes })
      : progress.update(changes).match(key).eq('completed_at', previous);
    const { data, error } = await write.select('completed_at').maybeSingle();
    if (error?.code === '23505' || (!error && !data)) return fail(409, 'conflict');
    if (error) return unavailable();
    return Response.json({ ok: true, savedAt }, { headers });
  } catch {
    return unavailable();
  }
}
