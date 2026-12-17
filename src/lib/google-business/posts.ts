export type Status = 'draft' | 'approved' | 'sending' | 'uncertain' | 'scheduled' | 'processing' | 'live' | 'rejected' | 'manual';

export interface Post {
  source_key: string;
  title: string;
  source_path: string;
  summary: string;
  scheduled_at: string | null;
  status: Status;
  revision: number;
  last_error: string | null;
  updated_at: string;
}

export const labels: Record<Status, string> = {
  draft: 'Borrador', approved: 'Aprobada', sending: 'Enviando', uncertain: 'Verificar en Google',
  scheduled: 'Programada', processing: 'En revisión de Google', live: 'Publicada', rejected: 'Rechazada',
  manual: 'Enviada manualmente',
};

export function trackedLink(key: string, path: string) {
  if (!/^[a-z0-9_-]{1,80}$/.test(key) || !/^\/[a-z0-9_/-]+$/i.test(path) || path.includes('//')) {
    throw new Error('Destino de publicación no válido.');
  }
  const url = new URL(path, 'https://www.idiomaswl.com');
  url.search = new URLSearchParams({
    utm_source: 'google', utm_medium: 'organic',
    utm_campaign: 'welearn_gbp_piloto', utm_content: key,
  }).toString();
  return url.href;
}

export function bogotaTime(iso: string | null) {
  return iso ? new Date(Date.parse(iso) - 5 * 3600000).toISOString().slice(0, 16) : '';
}

// Colombia usa UTC-5. La fecha del editor no depende de la zona horaria del navegador o de Vercel.
export function parseTime(local: string) {
  const parsed = new Date(local + ':00-05:00');
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(local) || !Number.isFinite(parsed.getTime())) return null;
  const iso = parsed.toISOString();
  return bogotaTime(iso) === local ? iso : null;
}

export function reviewIssue(summary: string, iso: string | null, now = Date.now()) {
  if (!summary.trim() || summary.length > 1500) return 'Revisa el texto. El límite es de 1.500 caracteres.';
  if (!iso || !(Date.parse(iso) > now)) return 'Elige una fecha y una hora futuras de Colombia.';
  return null;
}

export function googleStatus(value: string): Status {
  switch (value) {
    case 'SCHEDULED': return 'scheduled';
    case 'LIVE': return 'live';
    case 'REJECTED': return 'rejected';
    default: return 'processing';
  }
}

// Solo texto para revisión y copia. No se llama a proveedores de imágenes.
export function imageBrief(title: string, summary: string) {
  return [
    'Crea una ilustración editorial horizontal en formato 4:3 para el Perfil de Empresa de Idiomas WeLearn.',
    'Representa una sola situación concreta de la lección con objetos cotidianos. Usa papel marfil, azul marino #14215c y acentos rojos #c8202e.',
    'Deja margen para el recorte de móvil. Pon un título breve, legible y fiel al tema y la firma exacta «Idiomas WeLearn». Conserva la ortografía de cada idioma.',
    'Evita precios, teléfonos, promesas, logotipos de terceros y fotografías ficticias del equipo o de la sede.',
    'Tema elegido por el equipo', title.trim(),
    'Texto de referencia para elegir la escena. Omite el cuerpo del anuncio en el diseño.', summary.trim(),
  ].join('\n\n');
}
