import 'server-only';

const WELEARN_PLACE = 'ChIJjWcQ2Q8_aI4RhKQ_cXs85IY';
const BUSINESS_API = 'https://mybusiness.googleapis.com/v4';
const LOCATION_API = 'https://mybusinessbusinessinformation.googleapis.com/v1';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const STATES = new Set(['SCHEDULED', 'PROCESSING', 'LIVE', 'REJECTED', 'RECURRING']);

export class GoogleError extends Error {
  // An ambiguous create must be reconciled against Google before retrying.
  readonly uncertain: boolean;
  constructor(message: string, uncertain = true) {
    super(message);
    this.name = 'GoogleError';
    this.uncertain = uncertain;
  }
}

function configuration() {
  const client_id = process.env.GBP_CLIENT_ID?.trim();
  const client_secret = process.env.GBP_CLIENT_SECRET?.trim();
  const refresh_token = process.env.GBP_REFRESH_TOKEN?.trim();
  const account = process.env.GBP_ACCOUNT_ID?.trim();
  const location = process.env.GBP_LOCATION_ID?.trim();
  if (!client_id || !client_secret || !refresh_token || !account || !location ||
      !/^\d+$/.test(account) || !/^\d+$/.test(location)) return null;

  return {
    credentials: { client_id, client_secret, refresh_token, grant_type: 'refresh_token' },
    location: 'locations/' + location,
    posts: 'accounts/' + account + '/locations/' + location + '/localPosts',
  };
}

export function googleConfigured(): boolean {
  return configuration() !== null;
}

export function sendingEnabled(): boolean {
  return process.env.GBP_PUBLISH_ENABLED === 'true' && googleConfigured();
}

type Config = NonNullable<ReturnType<typeof configuration>>;
type Post = { name: string; state: string };
type Draft = { summary: string; url: string; scheduledTime: string };

function requiredConfig(): Config {
  const cfg = configuration();
  if (!cfg) throw new GoogleError('Faltan credenciales de Google o los identificadores de cuenta y sede son inválidos.', false);
  return cfg;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function invalidResponse(creating: boolean): GoogleError {
  return new GoogleError(creating
    ? 'No se pudo confirmar el envío. Comprueba las publicaciones en Google antes de volver a intentarlo.'
    : 'No se obtuvo una respuesta válida de Google. Revisa la conexión.', creating);
}

async function request(url: string, init: RequestInit, creating = false) {
  // Never expose OAuth errors, provider response bodies or transport details to the UI.
  let res: Response;
  try {
    res = await fetch(url, {
      ...init, signal: AbortSignal.timeout(8_000), cache: 'no-store', redirect: 'error',
    });
  } catch {
    throw invalidResponse(creating);
  }
  if (!res.ok) {
    if (creating && (res.status < 400 || res.status >= 500 || [408, 499].includes(res.status))) {
      throw invalidResponse(true);
    }
    const message = url === TOKEN_URL ? 'Google no pudo renovar la autorización. Revisa la configuración OAuth.'
      : res.status === 403 ? 'Google denegó el acceso. Revisa los permisos de la cuenta, las API habilitadas y las cuotas.'
      : res.status === 429 ? 'Se alcanzó la cuota de Google. Revisa los límites del proyecto.'
      : 'Google no aceptó la solicitud (HTTP ' + res.status + ').';
    throw new GoogleError(message, false);
  }
  const data: unknown = await res.json().catch(() => null);
  if (!isObject(data) || 'error' in data) throw invalidResponse(creating);
  return data;
}

async function authenticated(cfg: Config) {
  const token = await request(TOKEN_URL, { method: 'POST', body: new URLSearchParams(cfg.credentials) });
  if (typeof token.access_token !== 'string' || !token.access_token.trim()) throw invalidResponse(false);
  const headers = { Authorization: 'Bearer ' + token.access_token };
  const location = await request(LOCATION_API + '/' + cfg.location + '?readMask=name,metadata', { headers });
  if (location.name !== cfg.location || !isObject(location.metadata) || location.metadata.placeId !== WELEARN_PLACE) {
    throw new GoogleError('La sede configurada no coincide con la ficha de Idiomas WeLearn en Google Maps.', false);
  }
  return headers;
}

async function verifyPosts(cfg: Config) {
  const headers = await authenticated(cfg);
  const result = await request(BUSINESS_API + '/' + cfg.posts + '?pageSize=1', { headers });
  // A profile without posts may return an empty object.
  if (result.localPosts !== undefined && !Array.isArray(result.localPosts)) throw invalidResponse(false);
  return headers;
}

export async function checkGoogle(): Promise<void> {
  await verifyPosts(requiredConfig());
}

function validName(name: unknown, cfg: Config): name is string {
  const prefix = cfg.posts + '/';
  return typeof name === 'string' && name.startsWith(prefix) && /^[A-Za-z0-9_-]+$/.test(name.slice(prefix.length));
}

function parsePost(data: Record<string, unknown>, cfg: Config, creating: boolean): Post {
  const { name, state } = data;
  if (!validName(name, cfg) || typeof state !== 'string' || !STATES.has(state)) throw invalidResponse(creating);
  return { name, state };
}

function validateTime(value: string) {
  const instant = Date.parse(value);
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?(?:Z|[+-]\d\d:\d\d)$/.test(value) ||
      !Number.isFinite(instant) || instant <= Date.now()) {
    throw new GoogleError('Elige una fecha futura con hora y zona horaria.', false);
  }
}

export async function scheduleGoogle(post: Draft): Promise<Post> {
  if (!sendingEnabled()) throw new GoogleError('El envío a Google está desactivado.', false);
  const cfg = requiredConfig();
  const { summary, url, scheduledTime } = post;
  const target = URL.canParse(url) ? new URL(url) : null;
  if (!target || target.origin !== 'https://www.idiomaswl.com' || target.username || target.password) {
    throw new GoogleError('El enlace debe dirigir a https://www.idiomaswl.com.', false);
  }
  if (!summary.trim() || summary.length > 1500) {
    throw new GoogleError('El texto debe tener entre 1 y 1.500 caracteres.', false);
  }
  validateTime(scheduledTime);
  const headers = await verifyPosts(cfg);
  validateTime(scheduledTime);
  const response = await request(BUSINESS_API + '/' + cfg.posts, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      languageCode: 'es', topicType: 'STANDARD', summary, scheduledTime,
      callToAction: { actionType: 'LEARN_MORE', url },
    }),
  }, true);
  return parsePost(response, cfg, true);
}

export async function readGooglePost(name: string): Promise<Post> {
  const cfg = requiredConfig();
  if (!validName(name, cfg)) throw new GoogleError('La publicación no pertenece a la cuenta y sede configuradas.', false);
  const headers = await authenticated(cfg);
  const data = await request(BUSINESS_API + '/' + name, { headers });
  if (data.name !== name) throw invalidResponse(false);
  return parsePost(data, cfg, false);
}
