import { MAX_FILE_BYTES, MIMES } from '@/lib/becas/types'

// Prepare phone photos on the device. The API separately validates and strips metadata.
export async function preparePhoto(file: File) {
  if (!MIMES.some((type) => type === file.type) || !file.size)
    throw new Error('Elige una imagen JPG, PNG o un PDF válido.')
  if (file.type === 'application/pdf') {
    if (file.size > MAX_FILE_BYTES)
      throw new Error('El PDF supera los 4 MB. Adjunta una versión más liviana.')
    return file
  }
  if (file.size > 18_000_000) throw new Error('La foto supera los 18 MB. Toma otra con menor resolución.')
  if (file.size <= 750_000 || !window.createImageBitmap) return file
  const photo = await createImageBitmap(file)
  try {
    const scale = Math.min(1, 1900 / Math.max(photo.width, photo.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(photo.width * scale)
    canvas.height = Math.round(photo.height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(photo, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.84))
    return blob && blob.size < file.size
      ? new File([blob], file.name.replace(/\.[^.]*$/, '') + '.jpg', { type: 'image/jpeg' })
      : file
  } finally {
    photo.close()
  }
}
