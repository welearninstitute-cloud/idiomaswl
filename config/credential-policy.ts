import { isPublicKey, isServerKey, supabaseOrigin } from '../src/lib/supabase/key-format.ts';

type Env = Readonly<Record<string, string | undefined>>;

// A misconfigured signing secret must never turn a database credential into
// a signing key. Reject Supabase key formats even after an old key is removed.
export function independentSecret(secret: string, env: Env): boolean {
  const trimmed = secret.trim();
  if (!trimmed || /^(?:sb_|sbp_|[\w-]+\.[\w-]+\.[\w-]+$)/i.test(trimmed)) return false;
  return ![
    env.SUPABASE_SECRET_KEY,
    env.SUPABASE_SERVICE_ROLE_KEY,
    env.SUPABASE_ANON_KEY,
    env.SUPABASE_PUBLISHABLE_KEY,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    env.SUPABASE_JWT_SECRET,
  ].some(value => value?.trim() === trimmed);
}

// Next inlines public variables at build time, even a shadowed legacy key.
export function assertCredentialPolicy(env: Env): void {
  const production = env.VERCEL_ENV === 'production';
  const secret = env.SUPABASE_SECRET_KEY?.trim();
  const publishable = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  const signing = env.WELEARN_SIGNING_SECRET?.trim();
  const privateValues = [secret, signing, env.SUPABASE_SERVICE_ROLE_KEY, env.SUPABASE_JWT_SECRET,
    env.EXAM_VERIFICATION_SECRET].map(value => value?.trim()).filter(Boolean);
  for (const [name, value] of Object.entries(env)) {
    if (!name.startsWith('NEXT_PUBLIC_') || !value) continue;
    if (isServerKey(value.trim()) || value.includes('sb_secret_')
      || privateValues.some(key => key && value.includes(key))) {
      throw new Error('A server credential is present in public configuration');
    }
  }

  const legacyPublic = env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (legacyPublic && !isPublicKey(legacyPublic)) throw new Error('Invalid Supabase public key');
  if ((production || publishable) && (!publishable?.startsWith('sb_publishable_') || !isPublicKey(publishable))) {
    throw new Error('Missing or invalid NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');
  }
  if ((production || secret) && (!secret?.startsWith('sb_secret_') || !isServerKey(secret))) {
    throw new Error('Missing or invalid SUPABASE_SECRET_KEY');
  }
  if ((production || signing) && (!signing || Buffer.byteLength(signing) < 32 || !independentSecret(signing, env))) {
    throw new Error('Missing or invalid WELEARN_SIGNING_SECRET');
  }
  if (env.EXAM_VERIFICATION_SECRET && !independentSecret(env.EXAM_VERIFICATION_SECRET, env)) {
    throw new Error('Invalid EXAM_VERIFICATION_SECRET');
  }
  const origin = supabaseOrigin(env.NEXT_PUBLIC_SUPABASE_URL?.trim());
  if ((production && !origin?.startsWith('https://')) || (env.NEXT_PUBLIC_SUPABASE_URL && !origin)) {
    throw new Error('Missing or invalid NEXT_PUBLIC_SUPABASE_URL');
  }
}
