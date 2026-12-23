'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { CATALOG_2027_START_MS, catalogVersionAt, plansFor, type CatalogVersion } from './catalog';

type CourseCatalog = { version: CatalogVersion; plans: ReturnType<typeof plansFor> };

/** Only the request timestamp selects prices. Refreshing RSC keeps the user's form mounted. */
export function useCourseCatalog(catalogTime: number): CourseCatalog;
export function useCourseCatalog(catalogTime: number | undefined): CourseCatalog | null;
export function useCourseCatalog(catalogTime: number | undefined) {
  const router = useRouter();
  const checkedOnMount = useRef(false);

  useEffect(() => {
    if (catalogTime === undefined) return;
    const remaining = CATALOG_2027_START_MS - catalogTime;
    if (remaining <= 0) return;

    // Client time is only a hint when restoring an old history entry or a suspended tab.
    const checkOnReturn = () => {
      if (!document.hidden && Date.now() >= CATALOG_2027_START_MS) router.refresh();
    };
    if (!checkedOnMount.current) {
      checkedOnMount.current = true;
      checkOnReturn();
    }
    const timer = window.setTimeout(() => router.refresh(), Math.min(remaining, 2_147_483_647));
    window.addEventListener('pageshow', checkOnReturn);
    document.addEventListener('visibilitychange', checkOnReturn);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', checkOnReturn);
      document.removeEventListener('visibilitychange', checkOnReturn);
    };
  }, [catalogTime, router]);

  if (catalogTime === undefined) return null;
  const version = catalogVersionAt(new Date(catalogTime));
  return { version, plans: plansFor(version) };
}
