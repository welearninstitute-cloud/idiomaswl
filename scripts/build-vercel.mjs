import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const next = require.resolve('next/dist/bin/next');
const tsc = require.resolve('typescript/bin/tsc');

const environment = { ...process.env };
delete environment.WELEARN_VERCEL_TYPECHECK_PASSED;

function run(label, executable, args, env = environment) {
  console.log(label);
  const result = spawnSync(process.execPath, [executable, ...args], {
    env,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.signal) {
    console.error(`${label} terminated with ${result.signal}.`);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

// Stop before a production build if the private classroom collection cannot be opened.
// GitHub checks and previews never need access to the production secret.
if (environment.VERCEL_ENV === 'production') {
  run('Verifying protected ChatLab guides', 'scripts/chatlab_handouts/protect.mjs', ['check']);
}

// Check the generated routes and application before the compiler can retain its heap.
run('Generating Next.js route types', next, ['typegen']);
run('Checking TypeScript', tsc, ['--noEmit']);
run('Building the checked application', next, ['build'], {
  ...environment,
  WELEARN_VERCEL_TYPECHECK_PASSED: '1',
});
