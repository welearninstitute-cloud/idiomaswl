import { spawnSync } from 'node:child_process';

const documentation = new Set([
  'AGENTS.md',
  'CLAUDE.md',
  'docs/OPERACION-REPOSITORIO.md',
]);

function shouldSkipBuild() {
  // This is the last successful deployment for this project and branch.
  const previousSha = process.env.VERCEL_GIT_PREVIOUS_SHA ?? '';
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(previousSha)) {
    console.log('Building because there is no previous successful deployment SHA.');
    return false;
  }

  const diff = spawnSync('git', [
    'diff', '--name-only', '--no-renames', '--no-ext-diff',
    '--ignore-submodules=none', '-z', previousSha, 'HEAD', '--',
  ], { encoding: 'utf8' });

  if (diff.status !== 0 || diff.error) {
    console.log('Building because Git could not compare with the previous deployment.');
    return false;
  }

  const changedFiles = diff.stdout.split('\0').filter(Boolean);
  const docsOnly = changedFiles.length > 0 && changedFiles.every((file) => documentation.has(file));
  console.log(docsOnly
    ? 'Skipping the build because only operational documentation changed.'
    : 'Building because the changes are not limited to operational documentation.');
  return docsOnly;
}

// Vercel proceeds with the build on exit 1 and skips it on exit 0.
process.exitCode = shouldSkipBuild() ? 0 : 1;
