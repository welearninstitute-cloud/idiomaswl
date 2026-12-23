import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { requireOwnerAdmin } from '@/lib/auth/require-admin.server'
import { isScholarshipReviewer, storageMode } from './config.server'

export const sessionCookie = 'wl-becas-local'
export const sessionLifetime = 60 * 60 * 4
const loopback = /^(127\.0\.0\.1|localhost)(:\d{1,5})?$/
export const isLocalHost = (host: string | null) => loopback.test(host ?? '')

export function equal(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}
export function sessionToken(until: number) {
  const key = process.env.BECA_LOCAL_CODE
  if (!key || key.length < 16) throw new Error('local_disabled')
  return (
    until +
    '.' +
    createHmac('sha256', key)
      .update('wl-local-' + until)
      .digest('hex')
  )
}
export async function reviewer() {
  try {
    const mode = storageMode()
    const host = (await headers()).get('host')
    if (mode === 'supabase' && host === 'www.idiomaswl.com') return isScholarshipReviewer(await requireOwnerAdmin())
    if (mode !== 'local' || !isLocalHost(host)) return false
    const token = (await cookies()).get(sessionCookie)?.value || ''
    const until = Number(token.split('.')[0])
    return until > Date.now() && equal(sessionToken(until), token)
  } catch {
    return false
  }
}
export function sameOrigin(req: Request) {
  const host = req.headers.get('host')
  const site = req.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin') return false
  const origin = req.headers.get('origin')
  return storageMode() === 'local'
    ? isLocalHost(host) && origin === 'http://' + host
    : storageMode() === 'supabase' && host === 'www.idiomaswl.com' && origin === 'https://www.idiomaswl.com'
}

const windows = new Map<string, { until: number; count: number }>()
export function limited(req: Request, scope: string, max: number) {
  const now = Date.now()
  for (const [key, slot] of windows) if (slot.until < now) windows.delete(key)
  const source = storageMode() === 'local' ? 'local' : req.headers.get('x-real-ip') || 'unknown'
  const bucket = scope + source
  const slot = windows.get(bucket) || { until: now + 600000, count: 0 }
  if (windows.size >= 5000 && !windows.has(bucket)) return true
  windows.set(bucket, slot)
  return ++slot.count > max
}

export function problem(message: string, status = 400) {
  return Response.json({ error: message }, { status })
}
export const denied = () => problem('Acceso restringido.', 403)
export const missing = () => problem('No se encontró esta solicitud o ya venció.', 404)
export const unavailable = () => problem('No pudimos completar la operación. Intenta de nuevo.', 503)

export function sizeOK(req: Request, max: number) {
  const size = Number(req.headers.get('content-length'))
  return Number.isSafeInteger(size) && size > 0 && size <= max
}
