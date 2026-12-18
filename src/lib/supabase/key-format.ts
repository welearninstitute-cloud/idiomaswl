// Only classify configuration. Supabase authenticates the credential itself.
function legacyRole(value: string): string | undefined {
  const parts = value.split('.')
  if (parts.length !== 3 || !parts.every(part => /^[\w-]+$/.test(part))) return
  try {
    return JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))?.role
  } catch {
    return undefined
  }
}

export function isPublicKey(value: string): boolean {
  return /^sb_publishable_[\w-]+$/.test(value) || legacyRole(value) === 'anon'
}

export function isServerKey(value: string): boolean {
  return /^sb_secret_[\w-]+$/.test(value) || legacyRole(value) === 'service_role'
}

export function supabaseOrigin(value: string | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:'))
      || url.username || url.password || url.pathname !== '/' || url.search || url.hash) return null
    return url.origin
  } catch {
    return null
  }
}
