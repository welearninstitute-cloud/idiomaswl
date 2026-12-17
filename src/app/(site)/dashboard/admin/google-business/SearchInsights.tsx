// Componente hijo de Publications, dentro del mismo límite de cliente.
import { useRef, useState } from 'react';
import {
  filterSearchQueries, maxSearchBytes, parseSearchQueries, searchFilters, type SearchQuery,
} from '@/lib/google-business/search-insights';
import s from './search-insights.module.css';

const number = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 2 });
const pageSize = 5;
type Filter = keyof typeof searchFilters;

export default function SearchInsights({ onChoose }: { onChoose: (query: string) => void }) {
  const panel = useRef<HTMLDetailsElement>(null);
  const [rows, setRows] = useState<SearchQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [term, setTerm] = useState('');
  const [filter, setFilter] = useState<Filter>('impressions');
  const [first, setFirst] = useState(0);
  const matches = filterSearchQueries(rows, term, filter);
  const last = Math.min(first + pageSize, matches.length);

  function clear() {
    setRows([]);
    setTerm('');
    setFilter('impressions');
    setFirst(0);
    setError('');
  }

  async function read(file: File) {
    clear();
    if (!/\.(csv|tsv)$/i.test(file.name)) return setError('Descomprime el ZIP de Search Console y selecciona el archivo de consultas.');
    if (file.size > maxSearchBytes) return setError('El archivo supera el límite de 1 MB.');
    setLoading(true);
    try {
      setRows(parseSearchQueries(await file.text()));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo abrir el archivo.');
    } finally {
      setLoading(false);
    }
  }

  function choose(query: string) {
    if (panel.current) {
      panel.current.open = false;
      panel.current.querySelector('summary')?.focus();
    }
    onChoose(query);
  }

  return <details className={s.panel} ref={panel}>
    <summary>Consultas de Search Console {rows.length > 0 && <span>· {number.format(rows.length)}</span>}</summary>
    <div className={s.body}>
      <p>En Rendimiento, elige la búsqueda web y un solo periodo. Exporta en CSV, descomprime el ZIP y abre
        {' '}<strong>Consultas.csv</strong>, <strong>Queries.csv</strong> o <strong>Query.csv</strong>. Los datos solo se leen en esta pestaña.</p>
      <div className={s.controls}>
        <label className={s.file}>
          {rows.length ? 'Cambiar archivo CSV' : 'Abrir archivo CSV'}
          <input type="file" accept=".csv,.tsv" disabled={loading}
            onChange={event => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = '';
              if (file) void read(file);
            }} />
        </label>
        {rows.length > 0
          ? <button type="button" onClick={clear}>Quitar datos</button>
          : <p>Hasta 1 MB y 5.000 consultas.</p>}
      </div>
      {loading && <p role="status">Leyendo consultas…</p>}
      {error && <p className={s.error} role="alert">{error}</p>}
      {rows.length > 0 && <>
        <div className={s.controls}>
          <input type="search" placeholder="Filtrar consultas" aria-label="Filtrar consultas" value={term}
            onChange={event => { setTerm(event.target.value); setFirst(0); }} />
          <select aria-label="Priorizar consultas" value={filter}
            onChange={event => { setFilter(event.target.value as Filter); setFirst(0); }}>
            {Object.entries(searchFilters).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </div>
        <p>La posición media corresponde a la búsqueda web. Maps tiene su propia clasificación.
          {' '}Publicar en la ficha no garantiza que suba la posición.</p>
        <ul className={s.results}>
          {matches.slice(first, last).map(({ query, clicks, impressions, ctr, position }, index) =>
            <li key={first + index}>
              <strong dir="auto">{query}</strong>
              <dl>
                <div><dt>Clics</dt><dd>{number.format(clicks)}</dd></div>
                <div><dt>Impresiones</dt><dd>{number.format(impressions)}</dd></div>
                <div><dt>CTR</dt><dd>{number.format(ctr)} %</dd></div>
                <div><dt>Posición media</dt><dd>{number.format(position)}</dd></div>
              </dl>
              <button type="button" onClick={() => choose(query)} aria-label={'Buscar propuestas para ' + query}>Buscar propuestas</button>
            </li>)}
        </ul>
        <div className={s.controls}>
          <p role="status">{last ? (first + 1) + '–' + last + ' de ' + number.format(matches.length) : 'Sin coincidencias. Prueba otro filtro.'}</p>
          {matches.length > pageSize && <>
            <button type="button" disabled={first === 0} onClick={() => setFirst(first - pageSize)}>Anterior</button>
            <button type="button" disabled={last === matches.length} onClick={() => setFirst(last)}>Siguiente</button>
          </>}
        </div>
      </>}
    </div>
  </details>;
}
