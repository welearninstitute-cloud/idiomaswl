import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const sourcePath = new URL('../public/herramientas/vocabulario/ingles/phrasal-verbs/app-v2.js', import.meta.url);
const source = await readFile(sourcePath, 'utf8');

function literal(name, nextName) {
  const pattern = new RegExp(`const ${name}=(\\[[\\s\\S]*?\\])\\s*;?\\s*const ${nextName}=`);
  const match = source.match(pattern);
  if (!match) throw new Error(`No se pudo extraer la fuente estructurada ${name} de app-v2.js.`);
  return vm.runInNewContext(`(${match[1]})`, Object.create(null), { timeout: 1000 });
}

const data = {
  airportRows: literal('airportRows', 'airportTerms'),
  upClusters: literal('upClusters', 'upRows'),
  upRows: literal('upRows', 'upExamples'),
};

process.stdout.write(JSON.stringify(data));
