import 'server-only';

import { requireAdmin } from '@/lib/auth/require-admin.server';
import { createAdminClient } from '@/lib/supabase/admin';
import { classRun, type ChatLabClass } from './chatlab-class';
import { CHATLAB_LANGUAGES, CHATLAB_STEPS } from './chatlab-languages';
import { CHATLAB_COURSE, savedChatLab } from './chatlab-progress.server';

const PAGE_SIZE = 500;

type Page<T> = { data: T[] | null; error: unknown; count: number | null };

// A stable primary key avoids skipping or duplicating saves when students pause
// during pagination. Use the count from page one even when PostgREST caps rows.
async function* rows<T extends { id: string | number }>(
  load: (after?: string | number) => PromiseLike<Page<T>>,
) {
  let after: string | number | undefined;
  let total: number | null = null;
  let read = 0;
  for (;;) {
    const { data, error, count } = await load(after);
    if (error || !data) throw new Error('No se pudo cargar el progreso de ChatLab.');
    if (!data.length) break;
    if (after === undefined) total = count;
    yield* data;
    read += data.length;
    if (total === null ? data.length < PAGE_SIZE : read >= total) break;
    after = data[data.length - 1].id;
  }
}

export async function loadChatLabClass(): Promise<ChatLabClass | null> {
  if (!await requireAdmin().catch(() => null)) return null;
  const db = createAdminClient();
  const result: ChatLabClass = { students: [], runs: [], invalid: 0 };
  const enrolled = new Set<string>();

  const profiles = rows(after => {
    const query = db.from('profiles')
      .select('id,full_name,email', { count: after === undefined ? 'exact' : undefined })
      .eq('role', 'user').order('id').limit(PAGE_SIZE);
    return after === undefined ? query : query.gt('id', after);
  });
  for await (const profile of profiles) {
    const email = profile.email?.trim() || '';
    const name = profile.full_name?.trim() || email || 'Sin nombre';
    enrolled.add(profile.id);
    result.students.push({ id: profile.id, name, email });
  }
  if (!enrolled.size) return result;

  const progress = rows(after => {
    const query = db.from('user_progress')
      .select('id,user_id,step_id,last_stage,completed_at', { count: after === undefined ? 'exact' : undefined })
      .eq('course_slug', CHATLAB_COURSE).in('step_id', CHATLAB_STEPS).order('id').limit(PAGE_SIZE);
    return after === undefined ? query : query.gt('id', after);
  });
  for await (const row of progress) {
    if (!enrolled.has(row.user_id)) continue;
    const language = CHATLAB_LANGUAGES.find(item => item.id === row.step_id);
    if (!language) continue;
    const saved = savedChatLab(row, language);
    if (saved) result.runs.push(classRun(row.user_id, language.id, saved));
    else result.invalid++;
  }
  result.runs.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  return result;
}
