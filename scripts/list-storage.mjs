#!/usr/bin/env node
// Inventario de Supabase Storage + conteo de filas en tablas conocidas.
// Uso: node --env-file=.env.local scripts/list-storage.mjs

import { createScriptAdmin } from './lib/supabase-admin.mjs';

const { client: sb } = createScriptAdmin();

async function walk(bucket, prefix = '', depth = 0, maxDepth = 3) {
  const { data, error } = await sb.storage.from(bucket).list(prefix, { limit: 500 });
  if (error) {
    console.error('No se pudo listar el contenido de Storage.');
    process.exitCode = 1;
    return;
  }
  for (const f of data) {
    const path = prefix ? `${prefix}/${f.name}` : f.name;
    const isFolder = !f.id;
    console.log(`${'  '.repeat(depth)}${isFolder ? '[' + f.name + '/]' : f.name}`);
    if (isFolder && depth < maxDepth) await walk(bucket, path, depth + 1, maxDepth);
  }
}

const { data: buckets, error: be } = await sb.storage.listBuckets();
if (be) throw new Error('No se pudieron listar los buckets de Supabase.');

console.log('=== BUCKETS ===');
for (const b of buckets) {
  console.log(`\n# ${b.name} (public=${b.public})`);
  await walk(b.name);
}

console.log('\n=== TABLES (row counts) ===');
const tables = [
  'languages', 'lessons',
  'courses', 'modules', 'lesson_steps', 'lesson_stages',
  'activities', 'questions', 'options', 'assets',
];
for (const t of tables) {
  const { count, error } = await sb.from(t).select('*', { count: 'exact', head: true });
  console.log(`${t.padEnd(16)} ${error ? 'ERR' : count + ' rows'}`);
}
