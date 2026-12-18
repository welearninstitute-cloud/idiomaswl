import { requireAdmin } from '@/lib/auth/require-admin.server';
import { isChatLabCode } from '@/lib/student-dashboard/chatlab-code';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

function unavailable() {
  return new Response('Informe no disponible.', { status: 404, headers });
}

// A standalone document keeps the submitted code out of site analytics and URLs.
// A route handler does not inherit dashboard layout checks. Authorize every read.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ studentId: string; assignmentId: string }> },
) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return unavailable();
  const { studentId, assignmentId } = await params;
  if (!UUID.test(studentId) || !UUID.test(assignmentId)) return unavailable();

  const { data, error } = await createAdminClient().from('student_assignments')
    .select('submission_text')
    .eq('id', assignmentId)
    .eq('student_id', studentId)
    .eq('created_by', admin.id)
    .eq('status', 'completed')
    .not('submitted_at', 'is', null)
    .maybeSingle();
  if (error || !isChatLabCode(data?.submission_text)) return unavailable();

  // IDs are UUIDs, the code uses a restricted alphabet, and no free text is inserted.
  const nonce = crypto.randomUUID().replaceAll('-', '');
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Informe de ChatLab · WeLearn</title>
  <style nonce="${nonce}">
    body{margin:0;display:grid;grid-template-rows:auto minmax(0,1fr);height:100vh;height:100dvh;background:#14215c;color:white;font:14px/1.4 system-ui,sans-serif}
    header{padding:12px clamp(12px,3vw,32px);display:flex;gap:12px;align-items:center;justify-content:space-between}
    a{color:inherit;text-underline-offset:3px}h1{margin:0;font-size:14px;text-align:right}
    iframe{display:block;width:100%;height:100%;border:0;background:white}
  </style>
</head>
<body>
  <header>
    <a href="/dashboard/admin/estudiantes/${studentId}#asignaciones">← Volver a la ficha</a>
    <h1>ChatLab · Entrega individual</h1>
  </header>
  <iframe title="Informe de ChatLab" referrerpolicy="no-referrer"></iframe>
  <script nonce="${nonce}">
    const frame = document.querySelector('iframe');
    const target = new URL('/chatlab/v4/profe.html#entrega', location.origin);
    frame.addEventListener('load', () => {
      const viewer = frame.contentWindow;
      if (!viewer || viewer.location.href !== target.href) return;
      viewer.postMessage({type:'chatlab:report', code:${JSON.stringify(data.submission_text)}}, target.origin);
    });
    frame.src = target.href;
  </script>
</body>
</html>`;
  return new Response(html, {
    headers: {
      ...headers,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`,
    },
  });
}
