import { noticeFor } from '@/lib/becas/notice.server'
import { sameOrigin, sizeOK, problem, denied, limited, unavailable } from '@/lib/becas/access.server'
import { intake } from '@/lib/becas/config.server'
import { CONSENTS, LEGAL_VERSION, RETENTION_MS } from '@/lib/becas/legal'
import { createApplication } from '@/lib/becas/store.server'
import { isId } from '@/lib/becas/store-envelope.server'
import { DOCUMENTS, FIELDS, reference } from '@/lib/becas/types'
import { attachments } from '@/lib/becas/uploads.server'
import { InvalidApplication, validateFields } from '@/lib/becas/validate'

export const runtime = 'nodejs'
const keys = new Set([
  'id',
  'version',
  'policyDigest',
  'combined',
  'website',
  ...Object.keys(DOCUMENTS),
  ...Object.keys(FIELDS),
  ...CONSENTS.map((c) => c.id),
])
export async function POST(req: Request) {
  const { local, open, dates } = intake()
  if (!open) return problem('Esta convocatoria no está recibiendo solicitudes.', 403)
  if (!sameOrigin(req)) return denied()
  if (limited(req, 'send', local ? 60 : 12))
    return problem('Espera diez minutos antes de volver a intentarlo.', 429)
  if (!sizeOK(req, 4_100_000)) return problem('Los archivos no deben superar 4 MB en total.', 413)
  if (!req.headers.get('content-type')?.startsWith('multipart/form-data;'))
    return problem('Formato no admitido.', 415)
  const form = await req.formData().catch(() => null)
  if (!form || form.get('website') || [...form.keys()].some((k) => !keys.has(k) || form.getAll(k).length > 1))
    return problem('Revisa la solicitud.')
  const id = form.get('id')
  if (typeof id !== 'string' || !isId(id)) return problem('Actualiza el formulario.')
  if (form.get('version') !== LEGAL_VERSION || !CONSENTS.every((c) => form.get(c.id) === 'yes')) {
    return problem('Revisa las autorizaciones y condiciones vigentes antes de enviar.')
  }
  const notice = noticeFor(dates)
  if (form.get('policyDigest') !== notice.policyDigest)
    return problem('Las condiciones cambiaron. Vuelve a abrir la postulación y revisa los permisos antes de enviar.')
  try {
    const fields = validateFields(Object.fromEntries(form))
    const files = await attachments(form)
    const now = Date.now()
    await createApplication(
      {
        id,
        createdAt: new Date(now).toISOString(),
        expiresAt: new Date(now + RETENTION_MS).toISOString(),
        status: 'Nueva',
        notes: '',
        notification: 'pending',
        fields,
        authorization: {
          studentName: fields.studentName,
          guardianName: fields.guardianName,
          relationship: fields.relationship,
          ...notice,
        },
        consentVersion: LEGAL_VERSION,
        consents: CONSENTS.map((c) => c.label),
        documents: files.map(({ key, label, mime, size }) => ({ key, label, mime, size })),
      },
      files,
    )
    return Response.json({ reference: reference(id) }, { status: 201 })
  } catch (err) {
    if (err instanceof InvalidApplication) return problem(err.message)
    if (err instanceof Error && err.message === 'beca_duplicate')
      return problem('Ya se recibió esta solicitud con la referencia ' + reference(id) + '.', 409)
    return unavailable()
  }
}
