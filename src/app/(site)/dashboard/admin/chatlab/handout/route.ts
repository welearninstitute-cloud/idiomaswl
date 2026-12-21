import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { openGuide } from '@/lib/chatlab/guide-cipher';
import { requireAdmin } from '@/lib/auth/require-admin.server';
import { findSection, languages } from '../shared';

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
  if (edition !== 'estudiante' && edition !== 'docente') return unavailable();
  // The original Studio Crew pilot linked only the edition.
  const pilot = params.size === 1;
  const lang = pilot ? 'en-US' : params.get('lang');
  const language = languages.find(item => item.id === lang);
  const section = findSection(pilot ? 'office-1' : params.get('section') ?? '');
  if ((!pilot && params.size !== 3) || !language || !section?.group) return unavailable();
  if (!await requireAdmin().catch(() => null)) return unavailable();

  // Every path component comes from the fixed catalog, never the raw URL.
  const code = language.id.slice(0, 2).toUpperCase();
  const audience = edition === 'estudiante' ? 'Estudiante' : 'Docente';
  const filename = `ChatLab-${code}-${section.id}-${audience}.pdf`;
  const pdf = await readFile(join(process.cwd(), 'private/chatlab-missions', filename + '.enc'))
    .then(data => openGuide(filename, data))
    .catch(() => null);
  if (!pdf || pdf.subarray(0, 5).toString() !== '%PDF-') return unavailable();
  return new Response(new Uint8Array(pdf), {
    headers: {
      ...headers,
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Type': 'application/pdf',
      'Content-Length': String(pdf.byteLength),
    },
  });
}
