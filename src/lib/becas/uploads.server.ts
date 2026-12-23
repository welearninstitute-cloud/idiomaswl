import 'server-only'
import sharp from 'sharp'
import { PDFDocument, PDFDict, PDFName } from 'pdf-lib'
import { DOCUMENTS, MAX_FILE_BYTES, type Upload } from './types'
import { InvalidApplication } from './validate'

async function checkPdf(raw: Buffer) {
  if (raw.subarray(0, 5).toString() !== '%PDF-' || !raw.subarray(-1024).includes('%%EOF')) throw Error()
  const pdf = await PDFDocument.load(raw, { throwOnInvalidObject: true, updateMetadata: false })
  if (pdf.isEncrypted || pdf.getPageCount() < 1 || pdf.getPageCount() > 15) throw Error()
  // Inspect decoded object dictionaries too, including compressed object streams.
  const blocked = new Set([
    'JS',
    'JavaScript',
    'AA',
    'OpenAction',
    'Launch',
    'RichMedia',
    'EmbeddedFiles',
    'EmbeddedFile',
    'XFA',
    'SubmitForm',
    'ImportData',
    'GoToR',
    'GoToE',
    'Filespec',
    'EF',
    'Sound',
    'Movie',
    'FileAttachment',
    'Rendition',
  ])
  for (const [, obj] of pdf.context.enumerateIndirectObjects()) {
    if (obj instanceof PDFName && blocked.has(obj.decodeText())) throw Error()
    const dict = obj instanceof PDFDict ? obj : 'dict' in obj && obj.dict instanceof PDFDict ? obj.dict : null
    if (!dict) continue
    for (const [k, v] of dict.entries()) {
      if (blocked.has(k.decodeText()) || (v instanceof PDFName && blocked.has(v.decodeText()))) throw Error()
    }
  }
  if (
    /\/(?:JS|JavaScript|AA|Launch|OpenAction|RichMedia|EmbeddedFiles?|XFA|SubmitForm|ImportData)\b/.test(
      raw.toString('latin1'),
    )
  )
    throw Error()
}

export async function attachments(form: FormData) {
  const joint = form.get('combined')
  if (joint !== 'yes' && joint !== 'no')
    throw new InvalidApplication('Indica si tienes uno o dos soportes de notas.')
  const result: Upload[] = []
  let total = 0,
    stored = 0
  for (const key of Object.keys(DOCUMENTS) as (keyof typeof DOCUMENTS)[]) {
    const input = form.get(key)
    const label = DOCUMENTS[key]
    if (key === 'boletin2' && joint === 'yes') {
      if (input) throw new InvalidApplication('Revisa los soportes de notas.')
      continue
    }
    if (!input || typeof input === 'string' || input.size === 0)
      throw new InvalidApplication('Adjunta el documento «' + label + '».')
    total += input.size
    if (total > MAX_FILE_BYTES) throw new InvalidApplication('Los archivos juntos no deben superar 4 MB.')
    let bytes: Buffer = Buffer.from(await input.arrayBuffer())
    let mime = input.type
    try {
      if (mime === 'application/pdf' && /\.pdf$/i.test(input.name)) {
        await checkPdf(bytes)
      } else {
        const image = sharp(bytes, { limitInputPixels: 25_000_000, failOn: 'error' })
        const meta = await image.metadata()
        if (
          !(
            (mime === 'image/png' && meta.format === 'png' && /\.png$/i.test(input.name)) ||
            (mime === 'image/jpeg' && meta.format === 'jpeg' && /\.jpe?g$/i.test(input.name))
          )
        )
          throw Error()
        // Decode and re-encode without metadata, including GPS or device identifiers.
        bytes = await image
          .rotate()
          .resize({ width: 2300, height: 2300, fit: 'inside', withoutEnlargement: true })
          .flatten({ background: '#fff' })
          .jpeg({ quality: 86 })
          .toBuffer()
        mime = 'image/jpeg'
      }
    } catch {
      throw new InvalidApplication(
        'Revisa «' + label + '». Usa una foto JPG o PNG, o un PDF simple sin contraseña de hasta 15 páginas.',
      )
    }
    stored += bytes.length
    if (stored > MAX_FILE_BYTES)
      throw new InvalidApplication('Reduce el tamaño de los soportes e inténtalo de nuevo.')
    if (result.some((item) => item.bytes.equals(bytes)))
      throw new InvalidApplication('Adjunta un archivo diferente en cada espacio.')
    result.push({ key, label, mime, size: bytes.length, bytes })
  }
  return result
}
