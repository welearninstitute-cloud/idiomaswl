import 'server-only'
import { isSupabaseAdminConfigured } from '../supabase/admin.ts'
import { publicSupabaseConfig } from '../supabase/public-config.ts'
import { isJoseAdminEmail } from '../config/admins.ts'
import { LEGAL_VERSION } from './legal.ts'
import { encryptionKey, isId } from './store-envelope.server.ts'
import { notificationConfigured } from './store-notify.server.ts'

const bogota = 'America/Bogota'
const production = () => process.env.NODE_ENV === 'production' &&
  process.env.VERCEL === '1' && process.env.VERCEL_ENV === 'production'

// Closing a call or publishing a new policy must not disable erasure, access
// to earlier applications, or maintenance of the outbox.
export function storageMode(): 'local' | 'supabase' | 'off' {
  if (process.env.BECA_MODE === 'local' && !process.env.VERCEL &&
      (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test')) return 'local'
  if (production() && process.env.BECA_MODE === 'supabase' && isSupabaseAdminConfigured()) return 'supabase'
  return 'off'
}

// Only call with the identity returned by requireAdmin/requireOwnerAdmin.
export function isScholarshipReviewer(admin: { id: string; email: string }): boolean {
  return storageMode() === 'supabase' && isJoseAdminEmail(admin.email) &&
    isId(admin.id) && admin.id === process.env.BECA_REVIEWER_USER_ID
}

function calendarDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NaN
  const ms = Date.parse(day + 'T00:00:00-05:00')
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === day ? ms : NaN
}

function moment(value = '') {
  if (!/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-]\d\d:\d\d)$/.test(value) ||
      !Number.isFinite(calendarDay(value.slice(0,10)))) return NaN
  return Date.parse(value)
}

function approvedSince() {
  return production() && process.env.BECA_APPROVED_VERSION === LEGAL_VERSION
    ? calendarDay(process.env.BECA_POLICY_EFFECTIVE_ON ?? '') : NaN
}

export function policyStatus() {
  const start = approvedSince()
  if (!Number.isFinite(start)) return 'Esta versión aún no está vigente para recibir datos reales.'
  const date = new Intl.DateTimeFormat('es-CO', { timeZone: bogota, dateStyle: 'long' }).format(start)
  return (Date.now() >= start ? 'Política vigente desde el ' : 'Esta política entrará en vigor el ') + date + '.'
}

// Return labels only. This also drives the offline release check, which must
// never disclose environment values or by itself enable a deployment.
export function intakeChecks() {
  const since = approvedSince()
  const start = moment(process.env.BECA_OPENS_AT)
  const end = moment(process.env.BECA_CLOSES_AT)
  let publicAuth = false
  let encryption = false
  try { publicAuth = !!publicSupabaseConfig()?.url.startsWith('https://') } catch { /* closed */ }
  try { encryptionKey(); encryption = true } catch { /* closed */ }
  const checks = {
    storage: storageMode() === 'supabase' && publicAuth,
    encryption,
    reviewer: isId(process.env.BECA_REVIEWER_USER_ID ?? ''),
    notice: notificationConfigured(),
    maintenance: /^[!-~]{16,}$/.test(process.env.CRON_SECRET ?? ''),
    policy: Number.isFinite(since),
    window: start < end && since <= start,
  }
  return { checks, start, end }
}

export function intake() {
  if (storageMode() === 'local') return { local: true, open: true, dates: '' }
  const { checks, start, end } = intakeChecks()
  const enabled = Object.values(checks).every(Boolean)
  const date = (ms: number) =>
    new Intl.DateTimeFormat('es-CO', { timeZone: bogota, dateStyle: 'long', timeStyle: 'short' }).format(ms)
  const now = Date.now()
  return {
    local: false,
    open: enabled && start <= now && now < end && process.env.BECA_PAUSED !== '1',
    dates: enabled && process.env.BECA_PAUSED !== '1'
      ? 'Postulaciones del ' + date(start) + ' al ' + date(end) + ' (hora de Colombia).' : '',
  }
}
