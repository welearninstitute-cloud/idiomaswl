import 'server-only';

import { publicSupabaseConfig } from '@/lib/supabase/public-config';
import { isSupabaseAdminConfigured } from '@/lib/supabase/admin';
import { getWompiServerConfig } from '@/lib/wompi/server';

export const ICFES_PASS_PRICE_COP = 12_900;
export const ICFES_PASS_AMOUNT_IN_CENTS = ICFES_PASS_PRICE_COP * 100;
export const ICFES_LEGACY_PASS_AMOUNT_IN_CENTS = 49_900 * 100;

export function isSupportedIcfesPassAmount(amountInCents: number): boolean {
  return amountInCents === ICFES_PASS_AMOUNT_IN_CENTS
    || amountInCents === ICFES_LEGACY_PASS_AMOUNT_IN_CENTS;
}

export interface IcfesProductConfig {
  enabled: true;
  amountInCents: number;
  currency: 'COP';
  publicKey: string;
  integritySecret: string;
  environment: 'sandbox' | 'production';
  origin: string;
}

export function isIcfesPersistenceEnabled(): boolean {
  return process.env.ICFES_PERSISTENCE_ENABLED === 'true'
    && Boolean(publicSupabaseConfig())
    && isSupabaseAdminConfigured();
}

export function getIcfesProductConfig(): IcfesProductConfig {
  if (process.env.ICFES_PASE_ENABLED !== 'true') throw new Error('Pase ICFES disabled');
  if (!isIcfesPersistenceEnabled()) throw new Error('ICFES persistence disabled');
  const configuredPrice = process.env.ICFES_PASE_PRICE_COP?.trim();
  if (configuredPrice && Number(configuredPrice) !== ICFES_PASS_PRICE_COP) {
    throw new Error('ICFES_PASE_PRICE_COP must match the reviewed COP 12.900 offer');
  }
  const wompi = getWompiServerConfig();
  const originValue = process.env.ICFES_PASE_ORIGIN?.trim() || 'https://www.idiomaswl.com';
  const origin = new URL(originValue);
  if (!['http:', 'https:'].includes(origin.protocol)
    || (wompi.environment === 'production' && origin.protocol !== 'https:')) throw new Error('Invalid ICFES_PASE_ORIGIN');
  return {
    enabled: true,
    amountInCents: ICFES_PASS_AMOUNT_IN_CENTS,
    currency: 'COP',
    publicKey: wompi.publicKey,
    integritySecret: wompi.integritySecret,
    environment: wompi.environment,
    origin: origin.origin,
  };
}

export function isIcfesPassEnabled(): boolean {
  try {
    getIcfesProductConfig();
    return true;
  } catch {
    return false;
  }
}
