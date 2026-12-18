import { isPublicKey, supabaseOrigin } from './key-format.ts'

// Keep the static references for Next.js. Never import private configuration here.
export function publicSupabaseConfig() {
  const url = supabaseOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim())
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()
    || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  if (!url || !key) return null
  if (!isPublicKey(key)) throw new Error('Invalid Supabase public configuration')
  return { url, key }
}

export function requirePublicSupabaseConfig() {
  const config = publicSupabaseConfig()
  if (!config) throw new Error('Missing Supabase public configuration')
  return config
}
