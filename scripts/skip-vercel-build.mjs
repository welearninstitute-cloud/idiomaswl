import { spawnSync } from 'node:child_process';

const operationalFiles = new Set([
  'AGENTS.md',
  'CLAUDE.md',
  'docs/OPERACION-REPOSITORIO.md',
  'scripts/skip-vercel-build.mjs',
]);

const repository = 'https://github.com/welearninstitute-cloud/idiomaswl.git';
const gitOptions = {
  encoding: 'utf8',
  env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_NO_LAZY_FETCH: '1' },
};

function ensurePreviousCommit(previousSha) {
  const lookup = spawnSync('git', ['cat-file', '--batch-check=%(objecttype)'], {
    ...gitOptions,
    input: `${previousSha}\n`,
  });
  const objectType = lookup.stdout?.trim();
  if (lookup.status === 0 && objectType === 'commit') return true;

  if (lookup.status !== 0 || objectType !== `${previousSha} missing`) {
    console.log('Building because Git could not inspect the previous deployment commit.');
    return false;
  }

  const fetch = spawnSync('git', [
    'fetch', '--depth=1', '--filter=blob:none', '--no-tags',
    '--no-recurse-submodules', '--no-write-fetch-head', repository, previousSha,
  ], { ...gitOptions, timeout: 20000, stdio: 'ignore' });
  if (fetch.status !== 0) {
    console.log('Building because the previous deployment commit could not be fetched.');
    return false;
  }

  console.log('Fetched the previous deployment commit metadata for comparison.');
  return true;
}

function shouldSkipBuild() {
  // This is the last successful deployment for this project and branch.
  const previousSha = process.env.VERCEL_GIT_PREVIOUS_SHA ?? '';
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(previousSha)) {
    console.log('Building because there is no previous successful deployment SHA.');
    return false;
  }

  if (!ensurePreviousCommit(previousSha)) return false;

  const diff = spawnSync('git', [
    'diff', '--name-only', '--no-renames', '--no-ext-diff',
    '--ignore-submodules=none', '-z', `${previousSha}^{commit}`, 'HEAD', '--',
  ], gitOptions);

  if (diff.status !== 0 || diff.error) {
    console.log('Building because Git could not compare with the previous deployment.');
    return false;
  }

  const changedFiles = diff.stdout.split('\0').filter(Boolean);
  const operationsOnly = changedFiles.length > 0 && changedFiles.every((file) => operationalFiles.has(file));
  console.log(operationsOnly
    ? 'Skipping the build because only operational files changed.'
    : 'Building because the changes are not limited to operational files.');
  return operationsOnly;
}

// Vercel proceeds with the build on exit 1 and skips it on exit 0.
process.exitCode = shouldSkipBuild() ? 0 : 1;
