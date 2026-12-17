import 'server-only';
import type { Candidate } from './catalog.server';
import { GoogleError, readGooglePost, scheduleGoogle, sendingEnabled } from './google.server';
import { googleStatus, labels, parseTime, reviewIssue, trackedLink, type Post } from './posts';
import { Conflict, forEditor, type createStore, type RecordPost } from './store.server';

export type Edit = { key: string; revision: number } & (
  | { op: 'save'; text: string; localTime: string }
  | { op: 'approve' | 'refresh' | 'reopen' }
  | { op: 'schedule' | 'manual'; confirmed: true }
);
export type Response = { message: string; post?: Post; error?: boolean };
type Store = ReturnType<typeof createStore>;
const google = { sendingEnabled, scheduleGoogle, readGooglePost };
const error = (message: string): Response => ({ message, error: true });
const result = (row: RecordPost, message: string): Response => ({ post: forEditor(row), message });
const uncertain = 'Comprueba el envío en Google antes de continuar. El reenvío está bloqueado para evitar duplicados.';

// All transitions use the persisted revision. Neither the destination nor the approved copy
// can be replaced by a client in the request that contacts Google.
export async function operate(
  input: Edit, catalog: Candidate[], db: Store, api = google,
): Promise<Response> {
  if (!input || typeof input.key !== 'string' || !/^[a-z0-9_-]{1,80}$/.test(input.key)
    || !Number.isSafeInteger(input.revision) || input.revision < 0) return error('Solicitud no válida.');
  const { op, key, revision } = input;
  const source = catalog.find(c => c.key === key);
  let reserved = false;
  try {
    const row = revision ? await db.get(key, revision) : null;
    if (row?.status === 'manual') return error('Ya se registró un envío manual. Comprueba el estado en la ficha de Google.');
    if (op === 'refresh') {
      if (!row?.google_name) return error('Esta pieza aún no tiene un identificador de Google.');
      const current = await api.readGooglePost(row.google_name);
      const status = googleStatus(current.state);
      return result(status === row.status ? row : await db.change(row, { status }), labels[status]);
    }

    if (!source || (row && row.source_path !== source.path)) return error('El recurso cambió. Revisa el catálogo antes de continuar.');
    const url = trackedLink(source.key, source.path);
    if (row && row.status !== 'draft' && row.status !== 'approved') return error('Esta pieza ya está en trámite o se envió a Google.');
    if (op === 'save') {
      if (row && row.status !== 'draft') return error('Vuelve al borrador para editar esta versión.');
      if (typeof input.text !== 'string' || !input.text.trim() || input.text.length > 1500
        || typeof input.localTime !== 'string') return error('Escribe entre 1 y 1.500 caracteres.');
      const scheduled_at = input.localTime ? parseTime(input.localTime) : null;
      if (input.localTime && !scheduled_at) return error('Revisa la fecha de Colombia.');
      const content = { summary: input.text.trim(), scheduled_at };
      const updated = row ? await db.change(row, { ...content, last_error: null })
        : await db.add({ source_key: key, source_path: source.path, title: source.title, ...content });
      return result(updated, 'Borrador guardado. Puedes revisarlo antes de aprobar.');
    }
    if (!row) return error('Guarda primero el borrador.');
    if (op === 'manual') {
      if (input.confirmed !== true) return error('Confirma que ya enviaste esta versión desde la ficha de Google.');
      const marked = await db.change(row, { status: 'manual', scheduled_at: null, last_error: null });
      return result(marked, 'Envío manual registrado. Comprueba en la ficha si Google ya lo publicó.');
    }
    if (op === 'reopen' && row.status === 'approved') {
      return result(await db.change(row, { status: 'draft', last_error: null }), 'Se retiró la aprobación para poder editar.');
    }
    const issue = reviewIssue(row.summary, row.scheduled_at);
    if (issue || !row.scheduled_at) return error(issue || 'Selecciona una fecha.');
    if (op === 'approve' && row.status === 'draft') {
      return result(await db.change(row, { status: 'approved', last_error: null }), 'Aprobada en WeLearn. Todavía no se ha enviado a Google.');
    }
    if (op !== 'schedule' || input.confirmed !== true || row.status !== 'approved') return error('Se requiere revisar y aprobar la versión guardada.');
    if (!api.sendingEnabled()) return error('El envío está desactivado. Se conserva la aprobación.');
    const locked = await db.change(row, { status: 'sending', last_error: null });
    reserved = true;
    let remote;
    try {
      remote = await api.scheduleGoogle({ summary: row.summary, url, scheduledTime: new Date(row.scheduled_at).toISOString() });
    } catch (cause) {
      const definite = cause instanceof GoogleError && !cause.uncertain;
      const last_error = definite ? cause.message : uncertain;
      const saved = await db.change(locked, { status: definite ? 'approved' : 'uncertain', last_error });
      return { ...result(saved, last_error), error: true };
    }
    const status = googleStatus(remote.state);
    const synced = await db.change(locked, { status, google_name: remote.name });
    return result(synced, 'Estado en Google · ' + labels[status]);
  } catch (cause) {
    if (reserved) return error(uncertain + ' Actualiza el panel.');
    if (cause instanceof Conflict || cause instanceof GoogleError) return error(cause.message);
    return error('No se pudo confirmar el cambio. Actualiza la página y revisa la conexión a la cola.');
  }
}
