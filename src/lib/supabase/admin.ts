import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { isServerKey, supabaseOrigin } from './key-format.ts'
import { supabaseTransport } from './transport.ts'

function adminConfig() {
  const url = supabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim())
  const key = process.env.SUPABASE_SECRET_KEY?.trim()
    || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  if (!url || !key || !isServerKey(key)) return null
  return { url, key }
}

export function isSupabaseAdminConfigured(): boolean {
  return adminConfig() !== null
}

export function createAdminClient() {
  const config = adminConfig()
  if (!config) throw new Error('Missing or invalid Supabase server configuration')
  const { url, key } = config
  return createClient(url, key, {
    ...supabaseTransport(key, true),
    auth: { autoRefreshToken: false, persistSession: false },
  })
}
