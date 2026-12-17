export type SearchQuery = {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number; // porcentaje de clics, de 0 a 100
  position: number;
};

export const maxSearchBytes = 1024 * 1024;
export const searchFilters = {
  impressions: 'Más impresiones',
  near: 'Posición media de 4 a 15',
  missed: 'Impresiones sin clics',
  clicks: 'Más clics',
};

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const invalidHeader = 'Abre Consultas.csv, Queries.csv o Query.csv de un solo periodo con clics, impresiones, CTR y posición.';
const tooLarge = 'Abre un archivo de hasta 1 MB y 5.000 consultas.';

// Una sola pasada. Los separadores, saltos de línea y comillas dobles dentro
// de una consulta entrecomillada son parte del texto, nunca instrucciones.
function readRows(source: string): string[][] {
  if (source.length > maxSearchBytes || new TextEncoder().encode(source).length > maxSearchBytes) throw new Error(tooLarge);
  if (source.includes('\0') || source.includes('\uFFFD')) throw new Error('Usa la exportación original en UTF-8.');
  const csv = source.trim().replace(/\r\n?/g, '\n') + '\n';
  const separator = csv.split('\n', 1)[0].match(/[,;\t]/)?.[0];
  if (!separator) throw new Error(invalidHeader);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  let closed = false;
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (field.length > 1024) throw new Error('Hay un campo demasiado largo en el CSV.');
    if (quoted) {
      if (char !== '"') field += char;
      else if (csv[i + 1] === '"') { field += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (char === separator || char === '\n') {
      if (row.length === 5) throw new Error(invalidHeader);
      row.push(field.trim());
      field = '';
      closed = false;
      if (char === '\n') {
        if (row.some(Boolean)) {
          if (row.length !== 5) throw new Error(invalidHeader);
          rows.push(row);
          if (rows.length > 5001) throw new Error(tooLarge);
        }
        row = [];
      }
    } else if (!closed && char === '"' && !field) {
      quoted = true;
    } else if (char === '"' || closed) {
      throw new Error('Revisa las comillas del archivo CSV.');
    } else {
      field += char;
    }
  }
  if (quoted) throw new Error('Hay una consulta con comillas sin cerrar.');
  return rows;
}

function count(input: string) {
  return /^(?:\d+|\d{1,3}([., \u00a0\u202f])\d{3}(?:\1\d{3})*)$/.test(input)
    ? Number(input.replace(/\D/g, '')) : NaN;
}
function decimal(input: string) {
  return /^\d+(?:[.,]\d+)?$/.test(input) ? Number(input.replace(',', '.')) : NaN;
}

export function parseSearchQueries(source: string): SearchQuery[] {
  const [header, ...data] = readRows(source);
  const fields = header?.map(normalize);
  const columns = [
    ['consultas principales', 'consultas', 'consulta', 'top queries', 'queries', 'query', 'query piu frequenti'],
    ['clics', 'clicks', 'clic'], ['impresiones', 'impressions', 'impressioni'], ['ctr', 'ctr medio', 'average ctr'],
    ['posicion', 'posicion media', 'position', 'average position', 'posizione'],
  ];
  const [q, c, i, t, p] = columns.map(keys => fields?.findIndex(name => keys.includes(name)) ?? -1);
  if ([q, c, i, t, p].includes(-1)) throw new Error(invalidHeader);
  if (!data.length) throw new Error('El archivo no contiene consultas.');
  return data.map((row, index) => {
    const query = row[q].replace(/\s+/g, ' ');
    const clicks = count(row[c]);
    const impressions = count(row[i]);
    const position = decimal(row[p]);
    const percentage = decimal(row[t].replace(/%$/, '').trim());
    if (!query || !Number.isSafeInteger(clicks) || !Number.isSafeInteger(impressions)
      || impressions < 1 || clicks > impressions || !Number.isFinite(position) || position < 1
      || !Number.isFinite(percentage) || percentage > 100) {
      throw new Error('Revisa la consulta ' + (index + 1) + ' y sus métricas en el archivo.');
    }
    // Una hoja de cálculo puede guardar el CTR sin signo como fracción o como porcentaje.
    const ctr = row[t].endsWith('%') ? percentage : clicks / impressions * 100;
    return { query, clicks, impressions, ctr, position };
  });
}

export function filterSearchQueries(rows: SearchQuery[], term: string, filter: keyof typeof searchFilters) {
  const match = normalize(term.trim());
  return rows.filter(row =>
    (!match || normalize(row.query).includes(match))
    && (filter !== 'near' || (row.position >= 4 && row.position <= 15))
    && (filter !== 'missed' || row.clicks === 0),
  ).sort((a, b) => (filter === 'clicks' ? b.clicks - a.clicks : 0)
    || b.impressions - a.impressions || a.ctr - b.ctr || a.position - b.position);
}
