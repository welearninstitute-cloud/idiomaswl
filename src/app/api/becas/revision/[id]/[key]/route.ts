import { reviewer, denied, missing, unavailable } from '@/lib/becas/access.server'
import { readDocument } from '@/lib/becas/store.server'
import { reference } from '@/lib/becas/types'

export async function GET(_: Request, ctx: { params: Promise<{ id: string; key: string }> }) {
  if (!(await reviewer())) return denied()
  try {
    const { id, key } = await ctx.params
    const doc = await readDocument(id, key)
    if (!doc) return missing()
    const ext = doc.mime === 'application/pdf' ? 'pdf' : doc.mime === 'image/png' ? 'png' : 'jpg'
    return new Response(new Uint8Array(doc.bytes), {
      headers: {
        'Content-Type': doc.mime,
        'Content-Disposition': 'attachment; filename="' + reference(id) + '-' + key + '.' + ext + '"',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
        'Content-Security-Policy': "default-src 'none'; sandbox",
      },
    })
  } catch {
    return unavailable()
  }
}
