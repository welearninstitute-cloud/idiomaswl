import {
  reviewer,
  sameOrigin,
  sizeOK,
  problem,
  denied,
  missing,
  unavailable,
} from '@/lib/becas/access.server'
import { updateApplication, deleteApplication } from '@/lib/becas/store.server'
import { REVIEW_STATUSES } from '@/lib/becas/types'
import { InvalidApplication, validateFields } from '@/lib/becas/validate'

type Context = { params: Promise<{ id: string }> }

export async function PATCH(request: Request, ctx: Context) {
  if (!sameOrigin(request) || !(await reviewer())) return denied()
  if (!sizeOK(request, 24000)) return problem('Revisa el tamaño de la actualización.', 413)
  const change = await request.json().catch(() => null)
  if (
    !change ||
    !REVIEW_STATUSES.includes(change.status) ||
    typeof change.notes !== 'string' ||
    change.notes.length > 1000
  ) {
    return problem('Revisa el estado y las notas.')
  }
  try {
    const saved = await updateApplication((await ctx.params).id, {
      status: change.status,
      notes: change.notes.trim(),
      ...(change.fields !== undefined ? { fields: validateFields(change.fields) } : {}),
      sameIdentityConfirmed: change.sameIdentityConfirmed === true,
      privacyClaim: change.privacyClaim,
    })
    return saved ? Response.json({ ok: true }) : missing()
  } catch (err) {
    if (err instanceof InvalidApplication) return problem(err.message)
    return unavailable()
  }
}
export async function DELETE(request: Request, ctx: Context) {
  if (!sameOrigin(request) || !(await reviewer())) return denied()
  try {
    return (await deleteApplication((await ctx.params).id)) ? Response.json({ ok: true }) : missing()
  } catch {
    return unavailable()
  }
}
