import 'server-only';
import { randomUUID } from 'node:crypto';
import { createAdminClient } from '../supabase/admin.ts';
import type { Application, ReviewChange } from './types.ts';
import { checkNoticeDelivery, NoticeRejected, sendApplicationNotice } from './store-notify.server.ts';
import { isDocument, openFile, readRecord, reviewed, sealRecord } from './store-envelope.server.ts';

const table = 'becas_escolares';
const metadataColumns = 'id,payload,notification,revision';
type Row = { id: string; payload: string; notification: Exclude<Application['notification'], 'local'>; revision: string };
const now = () => new Date().toISOString();

const hour = 3_600_000;
const later = (ms: number) => new Date(Date.now() + ms).toISOString();
type Work = 'pending' | 'sent' | 'delivered';

export function supabaseStore(key: Buffer) {
  const db = createAdminClient();

  // A 30-minute lease prevents overlapping cron jobs from claiming the same
  // operation. The previous phase is part of BOTH writes. A status check can
  // never turn into a new send, even when a provider request times out.
  async function processNotice(id: string, phase: Work) {
    const time = now();
    const { data: claimed, error } = await db.from(table)
      .update({ notify_after: later(hour / 2) })
      .eq('id', id).eq('notification', phase).gt('expires_at', time)
      .lte('notify_after', time).select('id,resend_id,notify_accepted_at,created_at').maybeSingle();
    if (error) throw new Error('beca_claim');
    if (!claimed) return;

    async function save(changes: Record<string, string | null>) {
      const { error } = await db.from(table).update(changes)
        .eq('id', id).eq('notification', phase).gt('expires_at', now());
      if (error) throw new Error('beca_notification_status');
    }

    if (phase === 'pending') {
      // Don't replay an ambiguous submission after the provider's 24h
      // idempotency window. Leave it pending for manual reconciliation.
      if (Date.now() - Date.parse(claimed.created_at) >= 23 * hour) {
        await save({ notify_after: null });
        return;
      }
      let providerId: string;
      try {
        providerId = await sendApplicationNotice(id);
      } catch (failure) {
        if (!(failure instanceof NoticeRejected)) throw failure;
        await save({ notification: 'failed', notify_after: null });
        return;
      }
      await save({
        notification: 'sent', resend_id: providerId, notify_accepted_at: now(),
        notify_after: later(60_000),
      });
      return;
    }

    const result = await checkNoticeDelivery(claimed.resend_id);
    // A later open/click or unknown event cannot undo confirmed delivery.
    const state = phase === 'delivered' && result === 'sent' ? 'delivered' : result;
    const age = Date.now() - Date.parse(claimed.notify_accepted_at);
    const next = state === 'sent' && age < 48 * hour ? later(hour)
      : state === 'delivered' && age < 24 * hour ? later(6 * hour)
      : null;
    await save({ notification: state, notify_checked_at: now(), notify_after: next });
  }

  function unpack(row: Row): Application | null {
    const record = readRecord(key, row.id, row.payload);
    if (Date.parse(record.expiresAt) <= Date.now()) return null;
    return { ...record, notification: row.notification };
  }

  return {
    async create(record: Application, files: Record<string, string>) {
      // One insert commits the application, its encrypted files and its outbox together.
      const { error } = await db.from(table).insert({
        id: record.id, created_at: record.createdAt, expires_at: record.expiresAt,
        notify_after: record.createdAt, payload: sealRecord(key, record), ...files,
      });
      if (error) throw new Error(error.code === '23505' ? 'beca_duplicate' : 'beca_insert');
      // A provider outage cannot invalidate a safely registered submission.
      await processNotice(record.id, 'pending').catch(() => undefined);
    },

    async list() {
      const records: Application[] = [];
      let last = '';
      for (;;) {
        let query = db.from(table).select(metadataColumns).gt('expires_at', now()).order('id').limit(100);
        if (last) query = query.gt('id', last);
        const { data, error } = await query;
        if (error) throw new Error('beca_list');
        if (!data.length) break;
        for (const row of data) {
          const record = unpack(row);
          if (record) records.push(record);
        }
        last = data[data.length - 1].id;
      }
      return records.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    },

    async read(id: string, slot: string) {
      if (!isDocument(slot)) return null;
      const { data, error } = await db.from(table).select(metadataColumns + ',file:' + slot)
        .eq('id', id).gt('expires_at', now()).maybeSingle<Row & { file: string | null }>();
      if (error) throw new Error('beca_read');
      if (!data?.file) return null;
      const record = unpack(data);
      return record && openFile(key, record, slot, data.file);
    },

    async update(id: string, change: ReviewChange) {
      const { data, error } = await db.from(table).select(metadataColumns)
        .eq('id', id).gt('expires_at', now()).maybeSingle();
      if (error) throw new Error('beca_read');
      const record = data && unpack(data);
      if (!record) return false;
      const { data: changed, error: writeError } = await db.from(table)
        .update({ payload: sealRecord(key, reviewed(record, change)), revision: randomUUID() })
        .eq('id', id).eq('revision', data.revision).gt('expires_at', now()).select('id').maybeSingle();
      if (writeError) throw new Error('beca_update');
      return !!changed;
    },

    async remove(id: string) {
      const { data, error } = await db.from(table).delete().eq('id', id).select('id').maybeSingle();
      if (error) throw new Error('beca_remove');
      return !!data;
    },

    async maintain() {
      const time = now();
      const { error: purgeError } = await db.from(table).delete().lte('expires_at', time);
      if (purgeError) throw new Error('beca_purge');
      // Only pending sends have a short idempotency deadline. Don't let a
      // backlog of optional delivery checks consume all eight slots first.
      let failed = false;
      async function batch(phases: Work[], limit: number) {
        const { data, error } = await db.from(table).select('id,notification').in('notification', phases)
          .gt('expires_at', time).lte('notify_after', time).order('notify_after').limit(limit);
        if (error) throw new Error('beca_pending');
        const attempts = await Promise.allSettled(data.map(row => processNotice(row.id, row.notification)));
        if (attempts.some(result => result.status === 'rejected')) failed = true;
        return attempts.length;
      }
      const slots = 8;
      const remaining = slots - await batch(['pending'], slots);
      if (remaining > 0 && process.env.BECA_RESEND_STATUS_KEY) await batch(['sent', 'delivered'], remaining);
      if (failed) throw new Error('beca_notification_pending');
    },
  };
}
