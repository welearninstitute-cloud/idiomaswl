const operationalFiles = new Set([
  'AGENTS.md',
  'CLAUDE.md',
  'docs/OPERACION-REPOSITORIO.md',
  'scripts/skip-vercel-build.mjs',
]);

const shaPattern = /^[a-f0-9]{40}$/;
const changedFileLimit = 300;
const repository = 'https://api.github.com/repos/welearninstitute-cloud/idiomaswl';

function isOperationalChange(file) {
  if (!operationalFiles.has(file?.filename)) return false;
  if (file.status === 'renamed' || file.status === 'copied') {
    return operationalFiles.has(file.previous_filename);
  }
  return ['added', 'removed', 'modified', 'changed'].includes(file.status)
    && file.previous_filename === undefined;
}

async function shouldSkipBuild() {
  const previousSha = process.env.VERCEL_GIT_PREVIOUS_SHA?.toLowerCase() ?? '';
  const candidateSha = process.env.VERCEL_GIT_COMMIT_SHA?.toLowerCase() ?? '';
  if (!shaPattern.test(previousSha) || !shaPattern.test(candidateSha) || previousSha === candidateSha) {
    console.log('Building because there are no distinct, verified commit IDs to compare.');
    return false;
  }

  const comparisonUrl = `${repository}/compare/${previousSha}...${candidateSha}?page=1&per_page=1`;
  let comparison;
  try {
    const response = await fetch(comparisonUrl, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'idiomaswl-vercel-build-filter' },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.log(`Building because GitHub Compare returned HTTP ${response.status}.`);
      return false;
    }
    comparison = await response.json();
  } catch {
    console.log('Building because GitHub Compare could not be read.');
    return false;
  }

  const files = comparison?.files;
  // GitHub compares against the merge base and limits the first page to 300 changed files.
  // Only proceed when the deployed commit is that base and the complete file list is available.
  if (comparison?.status !== 'ahead' || comparison.behind_by !== 0
    || comparison.base_commit?.sha !== previousSha || comparison.merge_base_commit?.sha !== previousSha
    || !Array.isArray(files) || files.length === 0 || files.length >= changedFileLimit) {
    console.log('Building because GitHub could not confirm a complete comparison from the deployed commit.');
    return false;
  }

  const operationsOnly = files.every(isOperationalChange);
  const range = `${previousSha.slice(0, 8)}...${candidateSha.slice(0, 8)}`;
  console.log(operationsOnly
    ? `Skipping the build because only operational files changed (${range}).`
    : `Building because the changes are not limited to operational files (${range}).`);
  return operationsOnly;
}

// Vercel proceeds with the build on exit 1 and skips it on exit 0.
process.exitCode = (await shouldSkipBuild()) ? 0 : 1;
