import { createBrowserClient } from '@supabase/ssr'
import { publicSupabaseConfig } from './public-config.ts'
import { supabaseTransport } from './transport.ts'

export function createClient() {
  const config = publicSupabaseConfig()
  if (!config) return null
  const { url, key } = config
  return createBrowserClient(url, key, supabaseTransport(key))
}
