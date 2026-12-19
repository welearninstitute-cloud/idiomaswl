// Node 24. Read the same safe catalog as the admin panel, without a session or a network call.
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';

const root = fileURLToPath(new URL('../../', import.meta.url));
const destination = process.argv[2];
if (!destination || path.resolve(root) !== process.cwd()) {
  throw new Error('Run from the repository root with an output JSON file.');
}
registerHooks({ resolve(specifier, context, next) {
  if (specifier === 'server-only') return { shortCircuit: true, url: 'data:text/javascript,export{}' };
  if (specifier.startsWith('@/')) return next(new URL('../../src/' + specifier.slice(2) + '.ts', import.meta.url).href, context);
  if (specifier === './shared') return next('./shared.ts', context);
  return next(specifier, context);
} });
const admin = '../../src/app/(site)/dashboard/admin/chatlab/';
const { languages, sections } = await import(admin + 'shared.ts');
const { teachingGuide } = await import(admin + 'material.server.ts');
const catalog = [];
for (const language of languages) {
  for (const section of sections.filter(s => s.group)) {
    const guide = await teachingGuide(language.id, section.id);
    if (!guide?.lesson || !guide.goal || !guide.turns.length) throw new Error(language.id + '/' + section.id);
    // The printed glossary also needs to make sense apart from its audio context.
    const glosses = {
      'de-DE/office-3': { 'für euch': 'Para ustedes. Con behalten, guardar algo en secreto.' },
      'ko-KR/girls-3': { '내 초상화': 'Mi retrato.' },
    }[language.id + '/' + section.id];
    for (const word of guide.vocab) {
      if (glosses && Object.hasOwn(glosses, word.term)) word.meaning = glosses[word.term];
    }
    catalog.push({ ...guide, practice: language.practice, language: language.label, revision: language.pack });
  }
}
await writeFile(destination, JSON.stringify(catalog, null, 2) + '\n');
