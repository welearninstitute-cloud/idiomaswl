import 'server-only';
import { CHATLAB_LANGUAGES, type ChatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';

// One resumable run per learner and language. Keep the key independent of the
// content revision. This row is never a completed course step or an assignment.
export const CHATLAB_COURSE = 'chatlab';
const contacts = ['mia', 'zoe', 'eli', 'ivy', 'jay', 'ben', 'sam', 'dan', 'leo', 'gus', 'ray'];
const starts: [string, number, string][] = [
  ['ivy', 1, 'offer_ben'], ['jay', 3, 'soc_scroll'], ['gus', 2, 'day_cam'],
  ['zoe', 6, 'soc_trophy'], ['leo', 6, 'cart_dan'], ['ray', 9, 'day_aisle'],
];
// Routing data shared across the v4 packs. No answer text is stored or
// accepted from the browser. Empty branches end the current conversation.
const routes: Record<string, (string | null)[]> = {
  offer_ben: ['offer_dan', 'offer_leo', null],
  offer_dan: ['offer_oops', 'offer_oops', 'offer_oops'],
  offer_oops: [null, 'offer_repair', null],
  offer_leo: [null, null, 'offer_hint'],
  soc_scroll: ['soc_coffee', null, 'soc_caught'],
  soc_coffee: ['soc_latte'],
  soc_caught: [null, 'soc_bangs'],
  day_cam: ['day_buzzer', 'day_desk'],
  day_desk: ['day_buzzer'],
  day_buzzer: ['day_quiet', 'day_puzzle'],
  soc_trophy: ['soc_artist', 'soc_teeth'],
  soc_artist: ['soc_poster', 'soc_evidence'],
  soc_teeth: [null, 'soc_lawyer'],
  soc_evidence: ['soc_lawyer'],
  cart_dan: ['cart_pair', 'cart_questions', 'cart_lead'],
  day_aisle: ['day_alibi', 'day_review'],
  day_alibi: ['day_apology'],
};
const speakers: Record<string, string> = {
  offer_ben: 'ben', offer_dan: 'dan', offer_oops: 'ben', offer_repair: 'dan',
  offer_leo: 'leo', offer_hint: 'ben', offer_raise: 'dan',
  cart_dan: 'dan', cart_pair: 'leo', cart_questions: 'leo', cart_lead: 'leo',
  soc_scroll: 'mia', soc_coffee: 'eli', soc_latte: 'mia', soc_caught: 'jay', soc_bangs: 'mia',
  soc_trophy: 'mia', soc_artist: 'leo', soc_poster: 'zoe', soc_evidence: 'mia', soc_teeth: 'zoe', soc_lawyer: 'eli',
  day_cam: 'eli', day_desk: 'gus', day_buzzer: 'sam', day_quiet: 'gus', day_puzzle: 'eli',
  day_aisle: 'eli', day_alibi: 'mia', day_review: 'ray', day_apology: 'eli',
};
const privateSpeakers = [
  ['mia', 'zoe', 'zoe'], ['zoe', 'mia', 'zoe'], ['mia', 'mia', 'zoe'],
];

function check(ok: unknown): asserts ok {
  if (!ok) throw new Error('Invalid ChatLab snapshot');
}

function fields(value: unknown, keys?: string[]): asserts value is Record<string, unknown> {
  check(value && typeof value === 'object' && !Array.isArray(value));
  if (keys) check(Object.keys(value).length === keys.length && keys.every(k => Object.hasOwn(value, k)));
}

function choice(value: unknown): value is number {
  return value === 0 || value === 1 || value === 2;
}

// Validate the same paths as the report viewer, including the private follow-up
// at turn two and the delayed note about the offer. Free decisions don't score.
export function inspectChatLab(snapshot: unknown, cursor?: unknown, language: ChatLabLanguage = CHATLAB_LANGUAGES[0]) {
  fields(snapshot, ['v', 'pack', 'groups', 'chats', 'open', 'mail']);
  check(snapshot.v === 1 && snapshot.pack === language.pack);
  fields(snapshot.groups, ['office', 'girls']);
  fields(snapshot.chats, contacts);
  check(Array.isArray(snapshot.open) && snapshot.open.length <= contacts.length);
  const open = new Set(snapshot.open);
  check(open.size === snapshot.open.length && snapshot.open.every(id => contacts.includes(id)));
  check(open.has('ivy') && open.has('gus'));

  let missions = 0, turns = 0, attempted = 0, first = 0;
  const direct = new Map<string, string>();
  function picks(value: unknown, limit: number) {
    check(Array.isArray(value) && value.length > 0 && value.length <= limit);
    check(value.every(choice) && !value.slice(0, -1).includes(0));
    if (limit > 1) {
      attempted++;
      if (value[0] === 0) first++;
    }
    return value;
  }

  function group(track: unknown, prefix: string, unlock: string[]) {
    fields(track, ['round', 'answers']);
    check(choice(track.round));
    fields(track.answers);
    const { round, answers } = track;
    const pending = new Set(Object.keys(answers));
    let completed = 0;
    function take(slot: number, limit: number) {
      const key = prefix + String.fromCharCode(97 + slot);
      if (!pending.delete(key)) return null;
      const result = picks(answers[key], limit);
      check(new Set(result).size === result.length);
      return result;
    }
    // Each mission has eight clips: 5 group turns and 3 alternative DMs.
    for (let i = 0; i <= round; i++) {
      check(completed === i);
      const base = i * 8;
      const correct = (slot: number) => take(base + slot, 3)?.at(-1) === 0;
      if (!correct(0)) break;
      turns++;
      const decision = take(base + 1, 1);
      if (!decision) break;
      turns++;
      const author = prefix === 'off_' ? ['ben', 'leo', 'dan'] : privateSpeakers[i];
      direct.set(prefix + String.fromCharCode(99 + base + decision[0]), author[decision[0]]);
      if (!take(base + 2 + decision[0], 1)) break;
      if (!i) check(open.has(unlock[0]));
      if (i === 1 && prefix === 'grl_') check(open.has('eli'));
      if (!correct(5)) break;
      turns++;
      if (!correct(6)) break;
      turns++;
      if (!take(base + 7, 1)) break;
      turns++;
      if (i < 2) check(open.has(unlock[i + 1]));
      completed++;
      missions++;
    }
    check(completed >= round && pending.size === 0);
  }
  group(snapshot.groups.office, 'off_', ['ben', 'leo', 'dan']);
  group(snapshot.groups.girls, 'grl_', ['mia', 'zoe', 'jay']);

  const done: Record<string, number> = {};
  for (const id of contacts) {
    const rows = snapshot.chats[id];
    check(Array.isArray(rows) && rows.length <= 15 && (!rows.length || open.has(id)));
    done[id] = 0;
    for (const [index, row] of rows.entries()) {
      check(index === done[id]);
      const attempt = picks(row, 2);
      if (attempt[0] === 0 || attempt.length === 2) {
        done[id]++;
        turns++;
      }
    }
  }
  check(done.gus < 4 || open.has('sam'));
  check(done.sam < 3 || open.has('ray'));

  check(Array.isArray(snapshot.mail) && snapshot.mail.length <= 31);
  const mail = new Map<string, { index: number; pick: number | null }>();
  for (const [index, row] of snapshot.mail.entries()) {
    check(Array.isArray(row) && row.length === 2);
    const [key, pick] = row;
    check(typeof key === 'string' && !mail.has(key) && (pick === null || choice(pick)));
    mail.set(key, { index, pick });
  }
  if (cursor !== undefined) {
    fields(cursor, ['active', 'room', 'dm', 'focus']);
    const { active, room, dm, focus } = cursor;
    check(typeof active === 'string' && contacts.includes(active));
    check(room === '' || room === 'office' || room === 'girls');
    check(typeof dm === 'string' && (!dm || direct.get(dm) === active));
    check(typeof focus === 'string' && (!focus || (mail.has(focus) && speakers[focus] === active)));
    check([room, dm, focus].filter(Boolean).length <= 1);
    check(room || dm || focus || open.has(active));
  }
  for (const [sender, turn, root] of starts) {
    if (done[sender] < turn) continue;
    let next: string | null = root;
    let previous = -1;
    let delayed = false;
    while (next) {
      const note = mail.get(next);
      check(note && note.index > previous);
      previous = note.index;
      mail.delete(next);
      if (note.pick === null) break;
      if (next === 'offer_dan' && note.pick === 1 && done.ivy >= 5) delayed = true;
      next = routes[next]?.[note.pick] ?? null;
      if (!next && delayed) {
        next = 'offer_raise';
        delayed = false;
      }
    }
  }
  check(!mail.size);
  return { snapshot, cursor, missions, turns, attempted, first };
}

// Even an authenticated learner can write their own row through RLS. Validate
// again on reads, so a malformed row cannot break the admin or student page.
export function savedChatLab(
  row: { last_stage: unknown; completed_at: unknown } | null,
  language: ChatLabLanguage,
) {
  if (!row || typeof row.last_stage !== 'string' || row.last_stage.length > 8192
    || typeof row.completed_at !== 'string') return null;
  try {
    const created = Date.parse(row.completed_at);
    if (!(created > 0 && created <= 4102444800000)) return null;
    const data: unknown = JSON.parse(row.last_stage);
    fields(data);
    fields(data, Object.hasOwn(data, 'cursor') ? ['snapshot', 'cursor'] : ['snapshot']);
    return { ...inspectChatLab(data.snapshot, data.cursor, language), savedAt: new Date(created).toISOString() };
  } catch {
    return null;
  }
}
