import { createServerClient } from '@supabase/ssr'
import { requirePublicSupabaseConfig } from './public-config.ts'
import { supabaseTransport } from './transport.ts'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()
  const { url, key } = requirePublicSupabaseConfig()
  return createServerClient(
    url,
    key,
    {
      ...supabaseTransport(key),
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {}
        },
      },
    }
  )
}
