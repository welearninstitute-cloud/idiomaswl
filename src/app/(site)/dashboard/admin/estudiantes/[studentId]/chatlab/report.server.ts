import 'server-only';
import { CHATLAB_LANGUAGES } from '@/lib/student-dashboard/chatlab-languages';
import { inspectChatLab } from '@/lib/student-dashboard/chatlab-progress.server';
import { isChatLabCode } from '@/lib/student-dashboard/chatlab-code';

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const headers = {
  'Cache-Control': 'private, no-store, max-age=0',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

export function unavailable() {
  return new Response('Informe no disponible.', { status: 404, headers });
}

// Assignment titles, task links, query parameters and student text are untrusted.
// Route only a supported report to a fixed local viewer. The viewer also validates
// the envelope and uses its own pack for all exercise text.
export function reportLanguage(code: string) {
  if (!isChatLabCode(code)) return null;
  try {
    const bytes = Buffer.from(code.slice(4), 'base64url');
    const report = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (report?.format !== 'ChatLab/1') return null;
    const language = CHATLAB_LANGUAGES.find(item => item.pack === report.snapshot?.pack);
    if (!language) return null;
    inspectChatLab(report.snapshot, undefined, language);
    return language;
  } catch {
    return null;
  }
}

// Only send the code to the embedded viewer, never to the dashboard or URL.
export function showReport(studentId: string, code: string, source: 'progress' | 'assignment') {
  if (!UUID.test(studentId)) return unavailable();
  const language = reportLanguage(code);
  if (!language) return unavailable();
  const progress = source === 'progress';
  // IDs are UUIDs, the code uses a restricted alphabet, and no free text is inserted.
  const nonce = crypto.randomUUID().replaceAll('-', '');
  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Informe de ChatLab · ${language.label} · WeLearn</title>
  <style nonce="${nonce}">
    body{margin:0;display:grid;grid-template-rows:auto minmax(0,1fr);height:100vh;height:100dvh;background:#14215c;color:white;font:14px/1.4 system-ui,sans-serif}
    header{padding:12px clamp(12px,3vw,32px);display:flex;gap:12px;align-items:center;justify-content:space-between}
    a{color:inherit;text-underline-offset:3px}h1{margin:0;font-size:14px;text-align:right}
    iframe{display:block;width:100%;height:100%;border:0;background:white}
  </style>
</head>
<body>
  <header>
    <a href="/dashboard/admin/estudiantes/${studentId}#${progress ? 'chatlab-' + language.id : 'asignaciones'}">← Volver a la ficha</a>
    <h1>ChatLab · ${language.label} · ${progress ? 'Progreso guardado' : 'Entrega individual'}</h1>
  </header>
  <iframe title="Informe de ChatLab" referrerpolicy="no-referrer"></iframe>
  <script nonce="${nonce}">
    const frame = document.querySelector('iframe');
    const target = new URL('${language.viewer}#entrega', location.origin);
    frame.addEventListener('load', () => {
      const viewer = frame.contentWindow;
      if (!viewer || viewer.location.href !== target.href) return;
      viewer.postMessage({type:'chatlab:report', code:${JSON.stringify(code)}}, target.origin);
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
