import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Inspect the source tree, including on builders without .git. Report paths only.
const source = /\.(?:[cm]?[jt]sx?|jsonc?|mdx?|html?|css|svg|sql|py|sh|ya?ml|toml|txt|ipynb|vue|svelte)$/i;
const excluded = new Set(['node_modules', '.git', '.next', '.vercel', 'coverage', 'dist', 'test-results', 'playwright-report']);

export function containsSupabaseSecret(text) {
  if (/sb_secret_[\w-]{20,}/.test(text)) return true;
  for (const match of text.matchAll(/\beyJ[\w-]+\.(?<payload>[\w-]+)\.[\w-]+/g)) {
    try {
      const json = Buffer.from(match.groups.payload, 'base64url').toString('utf8');
      if (JSON.parse(json)?.role === 'service_role') return true;
    } catch { /* Not a JWT payload. */ }
  }
  return false;
}

export function scanSupabaseSecrets(root = '.') {
  const findings = [];
  function visit(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory() && !excluded.has(entry.name)) visit(path);
      if (entry.isFile() && (source.test(entry.name) || entry.name === '.env.example')
        && containsSupabaseSecret(readFileSync(path, 'utf8'))) findings.push(path);
    }
  }
  visit(root);
  return findings;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const findings = scanSupabaseSecrets();
  if (findings.length) {
    console.error('Retira las credenciales privadas de Supabase de estos archivos antes de compilar.');
    for (const file of findings) console.error(file);
    process.exitCode = 1;
  } else {
    console.log('Sin claves privadas reconocibles de Supabase en los archivos fuente.');
  }
}
