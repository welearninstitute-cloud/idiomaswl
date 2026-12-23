import { cookies } from 'next/headers'
import { storageMode } from '@/lib/becas/config.server'
import {
  denied,
  equal,
  limited,
  problem,
  sameOrigin,
  sessionCookie,
  sessionLifetime,
  sessionToken,
  sizeOK,
} from '@/lib/becas/access.server'

export async function POST(req: Request) {
  if (storageMode() !== 'local' || !sameOrigin(req) || !sizeOK(req, 512)) return denied()
  const input = await req.json().catch(() => null)
  const jar = await cookies()
  if (input?.logout === true) {
    jar.delete(sessionCookie)
  } else {
    if (limited(req, 'access', 12)) return problem('Espera diez minutos antes de volver a intentarlo.', 429)
    const key = process.env.BECA_LOCAL_CODE
    if (!key || key.length < 16 || typeof input?.code !== 'string' || !equal(input.code, key)) return denied()
    jar.set(sessionCookie, sessionToken(Date.now() + 1000 * sessionLifetime), {
      path: '/',
      sameSite: 'strict',
      httpOnly: true,
      maxAge: sessionLifetime,
    })
  }
  return Response.json({ ok: true })
}
