import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Post } from './posts';

const TABLE = 'google_business_posts';
const COLUMNS = 'source_key,title,source_path,summary,scheduled_at,status,revision,last_error,updated_at';
export type RecordPost = Post & { google_name: string | null };
type NewPost = Pick<Post, 'source_key' | 'title' | 'source_path' | 'summary' | 'scheduled_at'>;
type Updates = Partial<Pick<RecordPost, 'status' | 'summary' | 'scheduled_at' | 'last_error' | 'google_name'>>;

export class Conflict extends Error {}

export function forEditor(row: RecordPost): Post {
  const { source_key, title, source_path, summary, scheduled_at, status, revision, last_error, updated_at } = row;
  return { source_key, title, source_path, summary, scheduled_at, status, revision, last_error, updated_at };
}

export async function loadPosts(): Promise<Post[]> {
  const { data, error } = await createAdminClient().from(TABLE).select(COLUMNS)
    .order('updated_at', { ascending: false }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error('No se pudo consultar la cola.');
  return data as Post[];
}

export function createStore(adminId: string) {
  const db = createAdminClient();
  const columns = COLUMNS + ',google_name';
  function result({ data, error }: { data: unknown; error: { code: string } | null }) {
    if (error?.code === '23505') throw new Conflict('Ya se guardó esta propuesta o hay otra reservada para la misma hora. Actualiza la página y revisa la fecha.');
    if (error) throw new Error('No se pudo acceder a la cola.');
    if (!data) throw new Conflict('Otra sesión modificó la publicación. Actualiza la página para ver la última versión.');
    return data as RecordPost;
  }
  return {
    async get(key: string, revision: number) {
      return result(await db.from(TABLE).select(columns).eq('source_key', key).eq('revision', revision)
        .abortSignal(AbortSignal.timeout(8000)).maybeSingle());
    },
    async add(post: NewPost) {
      return result(await db.from(TABLE).insert({ ...post, updated_by: adminId })
        .select(columns).abortSignal(AbortSignal.timeout(8000)).single());
    },
    async change(before: RecordPost, patch: Updates) {
      // La comparación y el cambio de versión son una única escritura atómica.
      return result(await db.from(TABLE).update({
        ...patch, revision: before.revision + 1, updated_by: adminId, updated_at: new Date().toISOString(),
      }).eq('source_key', before.source_key).eq('revision', before.revision).eq('status', before.status)
        .select(columns).abortSignal(AbortSignal.timeout(8000)).maybeSingle());
    },
  };
}
