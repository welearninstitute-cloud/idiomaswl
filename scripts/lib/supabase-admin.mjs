import { createClient } from '@supabase/supabase-js';

export function supabaseOrigin(endpoint) {
  let parsed;
  try {
    parsed = new URL(endpoint);
  } catch {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL debe ser una URL válida.');
  }
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
  if ((parsed.protocol !== 'https:' && !(local && parsed.protocol === 'http:'))
    || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL debe ser el origen HTTPS de Supabase o una URL local.');
  }
  return parsed.origin;
}

// Comprueba la configuración antes de enviar nada. La firma del JWT la valida Supabase.
function hasLegacyRole(key, role) {
  if (!/^[\w-]+\.[\w-]+\.[\w-]+$/.test(key)) return false;
  try {
    const payload = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString('utf8'));
    return payload?.role === role;
  } catch {
    return false;
  }
}

export function supabaseAdminConfig(env = process.env) {
  const endpoint = supabaseOrigin(env.NEXT_PUBLIC_SUPABASE_URL?.trim());
  const adminKey = env.SUPABASE_SECRET_KEY?.trim() || env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!adminKey || (!/^sb_secret_[\w-]+$/.test(adminKey) && !hasLegacyRole(adminKey, 'service_role'))) {
    throw new Error('Configura SUPABASE_SECRET_KEY o SUPABASE_SERVICE_ROLE_KEY con una clave de servidor válida.');
  }
  return { endpoint, adminKey };
}

export function supabaseDiagnosticPublicKey(env = process.env) {
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()
    || env.SUPABASE_PUBLISHABLE_KEY?.trim()
    || env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!key || (!/^sb_publishable_[\w-]+$/.test(key) && !hasLegacyRole(key, 'anon'))) {
    throw new Error('Configura NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY o NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return key;
}

export function supabaseApiKeyHeaders(apiKey, userAccessToken = null) {
  const headers = { apikey: apiKey };
  if (userAccessToken) {
    if (userAccessToken.startsWith('sb_')) throw new Error('Se necesita un token de usuario.');
    headers.Authorization = `Bearer ${userAccessToken}`;
  } else if (!apiKey.startsWith('sb_')) {
    headers.Authorization = `Bearer ${apiKey}`;
  }
  return headers;
}

// No seguir redirecciones con apikey ni imprimir excepciones de red con cabeceras.
export function supabaseFetch(fetchImpl = fetch) {
  return async (input, init) => {
    try {
      return await fetchImpl(input, { ...init, redirect: 'error' });
    } catch {
      throw new Error('No se pudo completar la solicitud a Supabase.');
    }
  };
}

export function createScriptAdmin(env = process.env, fetchImpl = fetch) {
  const { endpoint, adminKey } = supabaseAdminConfig(env);
  const request = supabaseFetch(fetchImpl);
  const client = createClient(endpoint, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: {
      fetch(input, init) {
        // El SDK puede añadir la propia clave como Bearer. Preservar los JWT de sesión.
        const headers = new Headers(init?.headers);
        if (adminKey.startsWith('sb_') && headers.get('authorization') === `Bearer ${adminKey}`) {
          headers.delete('authorization');
        }
        return request(input, { ...init, headers });
      },
    },
  });
  return { endpoint, client };
}
