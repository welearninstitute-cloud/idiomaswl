import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterSearchQueries, maxSearchBytes, parseSearchQueries } from '../src/lib/google-business/search-insights.ts';

const header = 'Consultas principales,Clics,Impresiones,CTR,Posición\r\n';

test('lee la exportación de consultas en español con BOM, comillas, comas y saltos de línea', () => {
  const rows = parseSearchQueries('\uFEFF' + header
    + '"curso ""rápido"",\r\nBucaramanga",8,"1,600","0,5%","5,12"\r\n\r\n'
    + 'simulacro ielts,0,65,0%,12.5\r\n');
  assert.deepEqual(rows, [
    { query: 'curso "rápido", Bucaramanga', clicks: 8, impressions: 1600, ctr: 0.5, position: 5.12 },
    { query: 'simulacro ielts', clicks: 0, impressions: 65, ctr: 0, position: 12.5 },
  ]);
});

test('acepta Query.csv con los encabezados italianos de la cuenta y posición con punto decimal', () => {
  const source = 'Query più frequenti,Clic,Impressioni,CTR,Posizione\n'
    + 'curso de idiomas,2,10,20%,8.75';
  assert.deepEqual(parseSearchQueries(source),
    [{ query: 'curso de idiomas', clicks: 2, impressions: 10, ctr: 20, position: 8.75 }]);
});

test('acepta cabeceras inglesas en distinto orden, valores localizados y consultas como texto', () => {
  const csv = 'Top queries;Impressions;CTR;Position;Clicks\n'
    + '"=1+2; <script>";1.000;0,04;3,6;40\n'
    + 'test;1\u202f500;1,25 %;2;19';
  assert.deepEqual(parseSearchQueries(csv), [
    { query: '=1+2; <script>', clicks: 40, impressions: 1000, ctr: 4, position: 3.6 },
    { query: 'test', clicks: 19, impressions: 1500, ctr: 1.25, position: 2 },
  ]);
  assert.deepEqual(parseSearchQueries('Query\tClicks\tImpressions\tCTR\tAverage position\n"what time?"\t2\t5\t40%\t8'),
    [{ query: 'what time?', clicks: 2, impressions: 5, ctr: 40, position: 8 }]);
});

test('rechaza informes de páginas o comparaciones y CSV incompletos sin devolver datos parciales', () => {
  for (const text of [
    '', header, header.replace('Consultas principales', 'Páginas principales') + 'home,1,1,100%,2',
    header.trim() + ',Periodo anterior\nx,1,1,100%,2,3', header + 'falta,1,2,50%',
    header + '"comillas abiertas,0,8,0%,7', header + '"cierre"x,0,8,0%,7',
    header + 'válida,15,75,20%,1\n,1,8,1%,8', header + 'con\0trol,0,8,0%,5',
  ]) assert.throws(() => parseSearchQueries(text));
});

test('exige recuentos, porcentaje y posición válidos y limita bytes, consultas y campos', () => {
  for (const invalid of [
    '1.2,8,15%,7', '-1,8,0%,7', '10,8,10%,5', '0,0,0%,7', '0,4,101%,5', '0,4,0%,0',
    '0,8,0%,=1', '0,8,-1%,7', '0,8,,4', '0,9007199254740992,0%,5', '1,5,20%,Infinity',
  ]) assert.throws(() => parseSearchQueries(header + 'curso,' + invalid), /consulta 1/);
  assert.throws(() => parseSearchQueries('ñ'.repeat(maxSearchBytes / 2 + 1)), /1 MB/);
  assert.throws(() => parseSearchQueries(header + 'a'.repeat(1025) + ',0,8,0%,7'), /largo/);
  assert.throws(() => parseSearchQueries(header + 'test,0,8,0%,7\n'.repeat(5001)), /5.000/);
});

test('filtra sin tildes y ordena por oportunidad o clics sin modificar la exportación', () => {
  const queries = parseSearchQueries(header + [
    'inglés,12,100,12%,4', 'alemán,0,70,0%,3.99', 'inglés online,0,110,0%,15',
    'IELTS,1,200,0.5%,15.01',
  ].join('\n'));
  const titles = (mode: Parameters<typeof filterSearchQueries>[2], term = '') =>
    filterSearchQueries(queries, term, mode).map(row => row.query);
  assert.deepEqual(titles('impressions'), ['IELTS', 'inglés online', 'inglés', 'alemán']);
  assert.deepEqual(titles('near'), ['inglés online', 'inglés']);
  assert.deepEqual(titles('missed'), ['inglés online', 'alemán']);
  assert.deepEqual(titles('clicks', ' INGLES '), ['inglés', 'inglés online']);
  assert.equal(queries[0].query, 'inglés');
});
