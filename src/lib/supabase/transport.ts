// supabase-js supplies the API key as a fallback Bearer when no session exists.
// Opaque API keys go only in apikey. Keep real user tokens and legacy JWTs intact.
export function supabaseTransport(key: string, serverOnly = false) {
  const opaque = key.startsWith('sb_')
  if (!opaque && !serverOnly) return {}
  const send: typeof fetch = (input, init) => {
    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined))
    if (opaque && headers.get('authorization') === `Bearer ${key}`) {
      headers.delete('authorization')
      headers.set('apikey', key)
    }
    // Never forward the administrative apikey to a redirect target.
    return fetch(input, { ...init, headers, ...(serverOnly ? { redirect: 'error' } : {}) })
  }
  return { global: { fetch: send } }
}
