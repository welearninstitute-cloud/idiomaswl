// Run with Node 24+ and a private env file. Never pass key material on the command line.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, realpathSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { openGuide, sealGuide } from '../../src/lib/chatlab/guide-cipher.ts';

const base = 'private/chatlab-missions';
const hashes = 'tests/fixtures/chatlab-handout-sha256.json';
const editorial = new Map([
  ['teaching.json', join(base, 'teaching.json.enc')],
  ['practice.json', 'scripts/chatlab_handouts/practice.json.enc'],
]);
const names = [];
for (const locale of ['EN', 'PT', 'FR', 'DE', 'IT', 'JA', 'KO', 'RU']) {
  for (const room of ['office', 'girls']) for (const n of [1, 2, 3]) {
    for (const role of ['Estudiante', 'Docente']) names.push('ChatLab-' + locale + '-' + room + '-' + n + '-' + role + '.pdf');
  }
}
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const [action, folder] = process.argv.slice(2);
const pdfPath = name => join(base, name + '.enc');

function load(name, file) {
  return openGuide(name, readFileSync(file));
}

function save(name, file, clear) {
  const encrypted = sealGuide(name, clear);
  if (!openGuide(name, encrypted).equals(clear)) throw new Error('No se verificó ' + name);
  writeFileSync(file, encrypted);
}

function check() {
  const expected = new Set([...names.map(n => n + '.enc'), 'teaching.json.enc']);
  const files = readdirSync(base).filter(name => !name.startsWith('.'));
  if (files.length !== expected.size || files.some(f => !expected.has(f))) throw new Error('Inventario de ChatLab incorrecto');
  for (const [name, file] of editorial) JSON.parse(load(name, file).toString());
  const manifest = JSON.parse(readFileSync(hashes, 'utf8'));
  for (const name of names) {
    if (digest(load(name, pdfPath(name))) !== manifest[name]) throw new Error('Revisa ' + name);
  }
  console.log('ChatLab · verificados 96 documentos y 2 archivos de edición.');
}

if (action === 'check') {
  check();
} else {
  if (!folder || !['pack', 'export', 'notes'].includes(action)) throw new Error('Usa check, export <carpeta>, notes <carpeta> o pack <carpeta>.');
  const work = realpathSync(folder);
  if ((work + sep).startsWith(realpathSync('.') + sep)) throw new Error('Usa una carpeta privada fuera del repositorio.');
  if (action === 'export') {
    for (const [name, file] of editorial) writeFileSync(join(work, name), load(name, file), { mode: 0o600, flag: 'wx' });
  } else if (action === 'notes') {
    const content = readFileSync(join(work, 'teaching.json'));
    const { general, french, teacherLexicon } = JSON.parse(content.toString());
    if (!general || !french || !teacherLexicon) throw new Error('Notas incompletas');
    save('teaching.json', editorial.get('teaching.json'), content);
  } else {
    const manifest = {};
    for (const name of names) {
      const clear = readFileSync(join(work, 'handouts', name));
      if (clear.subarray(0, 5).toString() !== '%PDF-') throw new Error('PDF inválido');
      save(name, pdfPath(name), clear);
      manifest[name] = digest(clear);
    }
    for (const [name, file] of editorial) {
      const content = readFileSync(join(work, name));
      JSON.parse(content.toString());
      save(name, file, content);
    }
    writeFileSync(hashes, JSON.stringify(manifest, null, 2) + '\n');
    check();
  }
}
