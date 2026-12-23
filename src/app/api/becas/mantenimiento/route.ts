import { denied, equal, unavailable } from '@/lib/becas/access.server'
import { storageMode } from '@/lib/becas/config.server'
import { maintainApplications } from '@/lib/becas/store.server'

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || !equal(request.headers.get('authorization') ?? '', 'Bearer ' + secret)) return denied()
  if (storageMode() !== 'supabase') return Response.json({ skipped: true })
  try {
    await maintainApplications()
    return Response.json({ ok: true })
  } catch {
    return unavailable()
  }
}
