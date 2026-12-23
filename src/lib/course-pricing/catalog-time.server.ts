import { connection } from 'next/server';
import { cache } from 'react';

// One timestamp per request, shared by the page and its metadata at the Bogotá cutover.
export const catalogTime = cache(async () => {
  await connection();
  return Date.now();
});
