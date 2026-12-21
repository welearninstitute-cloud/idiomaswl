import { requireAdmin } from '@/lib/auth/require-admin.server';
import { chatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';
import { teachingGuide } from '../material.server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const language = chatLabLanguage(url);
  const sections = url.searchParams.getAll('section');
  const headers = { 'Cache-Control': 'private, no-store' };
  if (language && sections.length === 1 && await requireAdmin().catch(() => null)) {
    const guide = await teachingGuide(language.id, sections[0]).catch(() => null);
    if (guide) return Response.json(guide, { headers });
  }
  return new Response('Guía no disponible.', { status: 404, headers });
}
