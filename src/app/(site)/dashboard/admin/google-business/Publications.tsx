'use client';

import { useState, useTransition } from 'react';
import { CalendarDays, Check, Copy, ExternalLink, FileText, Link2, RefreshCw, Search, Store } from 'lucide-react';
import type { Candidate } from '@/lib/google-business/catalog.server';
import type { Edit, Response } from '@/lib/google-business/workflow.server';
import { bogotaTime, imageBrief, labels, trackedLink, type Post } from '@/lib/google-business/posts';
import { findProposals } from '@/lib/google-business/matching';
import SearchInsights from './SearchInsights';
import { testConnection, updatePublication } from './actions';
import s from './google-business.module.css';

type Props = { catalog: Candidate[]; initialPosts: Post[] | null; configured: boolean; enabled: boolean };
type Fields = { text: string; localTime: string };
const maps = 'https://www.google.com/maps/place/?q=place_id:ChIJjWcQ2Q8_aI4RhKQ_cXs85IY';
const when = (time: string) => time ? time.slice(8, 10) + '/' + time.slice(5, 7) + '/' + time.slice(0, 4) + ' · ' + time.slice(11, 16) : 'Sin fecha';

export default function Publications({ catalog, initialPosts, configured, enabled }: Props) {
  const [posts, setPosts] = useState(() => new Map(initialPosts?.map(row => [row.source_key, row])));
  const [changes, setChanges] = useState<Record<string, Fields>>({});
  const [selected, select] = useState(initialPosts?.[0]?.source_key ?? catalog[0]?.key);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [feedback, setFeedback] = useState<Response | null>(null);
  const [confirming, setConfirming] = useState<'manual' | 'schedule' | null>(null);
  const [pending, start] = useTransition();
  const items = new Map(catalog.map(item => [item.key, item]));
  // Keep previously submitted posts available for status checks after a catalog update.
  for (const post of posts.values()) {
    if (!items.has(post.source_key)) items.set(post.source_key, {
      key: post.source_key, title: post.title, summary: post.summary,
      category: 'Fuera del catálogo', date: null, path: post.source_path,
    });
  }
  const selectedItem = items.get(selected);
  if (!selectedItem) return <p>No hay recursos disponibles en el catálogo.</p>;
  const row = posts.get(selected);
  const original = { text: row?.summary ?? selectedItem.summary, localTime: row ? bogotaTime(row.scheduled_at) : selectedItem.date ?? '' };
  const fields = changes[selected] ?? original;
  const dirty = original.text !== fields.text || original.localTime !== fields.localTime;
  const destination = row?.source_path ?? selectedItem.path;
  const current = catalog.some(source => source.key === selected && source.path === destination);
  const url = trackedLink(selected, destination);
  const prompt = imageBrief(row?.title ?? selectedItem.title, fields.text);
  const editable = current && (!row || row.status === 'draft');
  const ready = initialPosts !== null;
  const searchable = [...items.values()].map(item => ({ ...item, summary: posts.get(item.key)?.summary ?? item.summary }));
  const filtered = findProposals(searchable, query).filter(item => {
    const post = posts.get(item.key);
    const visible = filter === 'all' || (filter === 'new' && !post) ||
      (filter === 'saved' && post) || (filter === 'reviewed' && post?.status === 'approved') ||
      (filter === 'google' && post && !['draft','approved'].includes(post.status));
    return visible;
  });
  if (!query.trim() && filter !== 'all') filtered.sort((a, b) => (posts.get(a.key)?.scheduled_at ?? 'z').localeCompare(posts.get(b.key)?.scheduled_at ?? 'z'));

  function choose(search: string) {
    if (pending) return;
    const found = findProposals(searchable, search);
    setFilter('all');
    setQuery(search);
    if (found.length) select(found[0].key);
    setFeedback(null);
    setConfirming(null);
  }

  function run(op: Edit['op'] | 'check') {
    setFeedback(null);
    setConfirming(null);
    start(async () => {
      try {
        const base = { key: selected, revision: row?.revision ?? 0 };
        const result = op === 'check' ? await testConnection() : await updatePublication(
          op === 'save' ? { ...base, op, ...fields }
            : op === 'schedule' || op === 'manual' ? { ...base, op, confirmed: true } : { ...base, op });
        const updated = result.post;
        if (updated) {
          setPosts(prev => new Map(prev).set(selected, updated));
          setChanges(prev => { const next = { ...prev }; delete next[selected]; return next; });
        }
        setFeedback(result);
      } catch {
        setFeedback({ error: true, message: 'Conexión interrumpida. Actualiza la página y comprueba el estado antes de repetir la acción.' });
      }
    });
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback({ message: 'Copiado al portapapeles.' });
    } catch {
      setFeedback({ error: true, message: 'Selecciona el texto o el enlace y cópialo desde tu dispositivo.' });
    }
  }

  return <>
    <section className={s.connection} aria-label="Conexión con Google">
      <Store size={23} aria-hidden />
      <div><strong>{enabled ? 'Envío habilitado para piezas aprobadas' : configured ? 'Envío desactivado' : 'Conexión con Google pendiente'}</strong>
        <p>{configured ? 'Comprueba la sede y el acceso de lectura antes de programar.' : 'Puedes publicar o programar en la ficha de Google y registrar aquí el envío manual. El envío directo desde WeLearn requiere autorización de Google.'}</p>
      </div>
      {configured && <button disabled={pending} onClick={() => run('check')}>Comprobar acceso</button>}
      <a href={maps} target="_blank" rel="noopener noreferrer">Ver ficha <ExternalLink size={14} aria-hidden /></a>
    </section>
    {!ready && <p className={s.notice} role="alert">No se pudo abrir la cola compartida. Revisa la migración y la conexión con Supabase. Los cambios de esta vista se perderán al salir.</p>}
    <fieldset className={s.insights} disabled={pending}>
      <SearchInsights onChoose={choose} />
    </fieldset>
    <div className={s.workspace}>
      <section className={s.sidebar} aria-label="Selección de contenidos">
        <div className={s.search}>
          <div className={s.between}><h2>Contenidos</h2><span>{filtered.length} de {items.size}</span></div>
          <label className={s.field}><Search size={16} aria-hidden /><input type="search" aria-label="Buscar por tema" placeholder="Buscar por tema" value={query} disabled={pending} onChange={event => choose(event.target.value)} /></label>
          <select aria-label="Filtrar publicaciones" value={filter} disabled={pending} onChange={event => { setFilter(event.target.value); setConfirming(null); setFeedback(null); }}>
            <option value="all">Todo el catálogo</option><option value="new">Sin guardar</option>
            <option value="saved">Cola guardada</option><option value="reviewed">Aprobadas</option><option value="google">Envíos a Google</option>
          </select>
        </div>
        <div className={s.list}>
          {!filtered.length && <p className={s.empty}>Sin coincidencias. Revisa el filtro o el término de búsqueda.</p>}
          {filtered.map(item => {
            const post = posts.get(item.key);
            const time = changes[item.key]?.localTime ?? (post ? bogotaTime(post.scheduled_at) : item.date);
            return <button key={item.key} aria-pressed={selected === item.key} disabled={pending}
              onClick={() => { select(item.key); setFeedback(null); setConfirming(null); }}>
              <span>{changes[item.key] ? 'Cambios locales' : post ? labels[post.status] : item.category}</span>
              <strong>{post?.title ?? item.title}</strong>
              {time && <small>{when(time)}</small>}
            </button>;
          })}
        </div>
      </section>
      {!filtered.some(item => item.key === selected) ?
        <section className={s.editor} aria-label="Selección pendiente">
          <h2>{filtered.length ? 'Selecciona una propuesta' : 'No hay propuestas para esta búsqueda'}</h2>
          <p className={s.help}>{filtered.length ? 'Elige un contenido de la lista para revisarlo.' : 'Prueba con el idioma o el examen. Revisa si la web necesita una guía específica antes de hacer una publicación.'}</p>
          <button onClick={() => choose('')}>Ver todo el catálogo</button>
        </section> :
      <section className={s.editor} aria-label="Editor de publicación">
        <div className={s.between}><p className={s.eyebrow}>Actualización · {selectedItem.category}</p>
          <span className={s.tag}>{dirty ? 'Sin guardar' : row ? labels[row.status] : 'Propuesta'}</span></div>
        <h2>{row?.title ?? selectedItem.title}</h2>
        <a target="_blank" rel="noopener noreferrer" href={'https://www.idiomaswl.com' + destination}>Revisar el recurso <ExternalLink size={14} aria-hidden /></a>
        {!current && <p className={s.notice}>El recurso ha cambiado en el catálogo. Solo puedes consultar su estado.</p>}
        <div className={s.text}>
          <div className={s.between}><label htmlFor="gbp-copy">Texto de la publicación</label><span>{fields.text.length} / 1.500</span></div>
          <textarea id="gbp-copy" rows={8} value={fields.text} readOnly={!editable || pending || !!confirming} maxLength={1500}
            onChange={event => { setFeedback(null); setChanges({ ...changes, [selected]: { ...fields, text: event.target.value } }); }} />
        </div>
        <div className={s.toolbar}>
          <button disabled={pending} onClick={() => copy(fields.text)}><Copy size={15} aria-hidden /> Copiar texto</button>
          <button disabled={pending} onClick={() => copy(url)}><Link2 size={16} aria-hidden /> Copiar enlace con UTM</button>
        </div>
        <details className={s.details}>
          <summary>Preparar una imagen para esta versión</summary>
          <p className={s.help}>Revisa estas instrucciones antes de copiarlas a tu herramienta de imágenes. El panel no transmite el texto. Verifica la imagen y súbela al crear la novedad en Google.</p>
          <code className={s.prompt}>{prompt}</code>
          <button disabled={pending || !fields.text.trim()} onClick={() => copy(prompt)}><Copy size={15} aria-hidden /> Copiar instrucciones para la imagen</button>
        </details>
        <details className={s.details}><summary>Destino del botón «Más información»</summary><code>{url}</code></details>
        {row?.status === 'manual' ? <p className={s.result}>
          Registro manual del {when(bogotaTime(row.updated_at))} (Bogotá). Verifica el estado en la ficha de Google. El reenvío está bloqueado.
        </p> : <div className={s.date}>
          <label htmlFor="gbp-time"><CalendarDays size={17} aria-hidden /> Fecha y hora de Bogotá</label>
          <input id="gbp-time" type="datetime-local" readOnly={!editable || pending || !!confirming} value={fields.localTime}
            onChange={event => { setFeedback(null); setChanges({ ...changes, [selected]: { ...fields, localTime: event.target.value } }); }} />
        </div>}
        {editable && <p className={s.help}>Verifica el contenido y el enlace del recurso. La fecha es opcional al guardar. Aprobar solo reserva la hora en WeLearn.</p>}
        {row?.status === 'approved' && !enabled && <p className={s.help}>Esta versión está aprobada en WeLearn. No se programará automáticamente al conectar Google.</p>}
        {row?.status === 'sending' && <p className={s.notice}>Hay un envío en curso. Actualiza la página. Si el estado persiste, revisa la ficha antes de realizar cualquier otra gestión.</p>}
        {row?.last_error && row.last_error !== feedback?.message && <p className={s.notice}>{row.last_error}</p>}
        <div className={s.actions}>
          {editable && !confirming && <>
            <button className={s.primary} disabled={!ready || pending || !fields.text.trim() || (!!row && !dirty)} onClick={() => run('save')}><FileText size={16} aria-hidden />Guardar borrador</button>
            {row && <button disabled={pending || dirty || !row.scheduled_at} onClick={() => run('approve')}><Check size={16} aria-hidden /> Aprobar versión</button>}
          </>}
          {row?.status === 'approved' && current && !confirming && <>
            <button disabled={pending} onClick={() => run('reopen')}>Volver a borrador</button>
            {enabled && <button className={s.primary} disabled={pending} onClick={() => setConfirming('schedule')}>Programar en Google</button>}
          </>}
          {row && ['scheduled','processing','live','rejected'].includes(row.status) &&
            <button disabled={pending || !configured} onClick={() => run('refresh')}><RefreshCw size={15} aria-hidden />Consultar estado en Google</button>}
        </div>
        {current && (!row || ['draft','approved'].includes(row.status)) && !confirming && <details className={s.manual}>
          <summary>Publicar manualmente en la ficha</summary>
          <ol>
            <li>Guarda el texto definitivo. Copia el texto y el enlace con UTM.</li>
            <li>Abre <a href="https://business.google.com/locations" target="_blank" rel="noopener noreferrer">los perfiles de Google <ExternalLink size={13} aria-hidden /></a> y elige Idiomas WeLearn, Sotomayor. Comprueba que esta actualización no exista ya.</li>
            <li>En Publicaciones, añade una novedad con la imagen y el texto. Usa «Más información» para el enlace. Publica o programa en Google.</li>
            <li>Cuando Google confirme el envío, deja constancia aquí para evitar duplicados.</li>
          </ol>
          <button disabled={!row || dirty || pending} onClick={() => setConfirming('manual')}>Registrar envío manual</button>
          {(!row || dirty) && <p className={s.help}>Guarda el borrador antes de registrar. La fecha es opcional.</p>}
        </details>}
        {confirming === 'manual' && row && !dirty && <div className={s.confirm}>
          <strong>¿Ya enviaste esta versión desde el Perfil de Empresa?</strong>
          <p>El registro es interno. Se bloquearán la edición y el envío por API, y se liberará la hora reservada aquí. Google seguirá gestionando la publicación.</p>
          <div className={s.actions}><button onClick={() => setConfirming(null)}>Cancelar</button>
            <button className={s.primary} disabled={pending} onClick={() => run('manual')}>Sí, ya la envié desde Google</button></div>
        </div>}
        {confirming === 'schedule' && row?.status === 'approved' && enabled && <div className={s.confirm}>
          <strong>¿Enviar esta versión a la ficha pública de Idiomas WeLearn?</strong>
          <p>Se programará para el {when(fields.localTime)}, hora de Bogotá, con el texto visible y el botón «Más información». Revisa que no esté ya programada manualmente.</p>
          <div className={s.actions}><button onClick={() => setConfirming(null)}>Cancelar</button>
            <button className={s.primary} disabled={pending} onClick={() => run('schedule')}>Confirmar y enviar a Google</button></div>
        </div>}
        <div aria-live="polite">{pending ? <p className={s.help}>Procesando…</p> : feedback &&
          <p className={feedback.error ? s.notice : s.result}>{feedback.message}</p>}</div>
      </section>}
    </div>
  </>;
}
