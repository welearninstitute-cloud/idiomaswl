import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { requireAdmin } from '@/lib/auth/require-admin.server';

const files = {
  estudiante: 'ChatLab-EN-Studio-01-Estudiante.pdf',
  docente: 'ChatLab-EN-Studio-01-Docente.pdf',
};
const headers = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

function unavailable() {
  return new Response('Material no disponible.', { status: 404, headers });
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const edition = params.get('edition');
  if (params.size !== 1 || (edition !== 'estudiante' && edition !== 'docente')) return unavailable();
  if (!await requireAdmin().catch(() => null)) return unavailable();

  const filename = files[edition];
  const pdf = await readFile(join(process.cwd(), 'private/chatlab-preview', filename)).catch(() => null);
  if (!pdf) return unavailable();
  return new Response(new Uint8Array(pdf), {
    headers: {
      ...headers,
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Type': 'application/pdf',
      'Content-Length': String(pdf.byteLength),
    },
  });
}
