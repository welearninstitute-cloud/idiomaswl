import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { test } from 'node:test';
import { openGuide, sealGuide } from '../src/lib/chatlab/guide-cipher.ts';

test('ChatLab binds the download to its catalog entry and rejects altered documents', t => {
  t.mock.property(process, 'env', { CHATLAB_GUIDES_KEY: randomBytes(32).toString('hex') });
  const name = 'ChatLab-JA-office-2-Docente.pdf';
  const clear = Buffer.from('Archivo de prueba local');
  const data = sealGuide(name, clear);
  assert.notDeepEqual(data, sealGuide(name, clear));
  assert.deepEqual(openGuide(name, data), clear);
  for (const other of ['teaching.json', name.replace('JA', 'EN'), name.replace('2', '3'), name.replace('Docente', 'Estudiante')]) {
    assert.throws(() => openGuide(other, data));
  }
  for (const i of [0, 4, 16, data.length - 1]) {
    const changed = Buffer.from(data);
    changed[i] ^= 1;
    assert.throws(() => openGuide(name, changed));
  }
  assert.throws(() => openGuide(name, data.subarray(0, -1)));
  assert.throws(() => openGuide(name, clear));
});
