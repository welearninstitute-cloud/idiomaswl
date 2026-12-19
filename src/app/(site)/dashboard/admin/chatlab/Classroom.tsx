'use client';

import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCheck, ChevronLeft, ChevronRight, CircleHelp,
  Flag, MessagesSquare, RefreshCw, Search, Users } from 'lucide-react';
import { summarizeClass, type ChatLabClass, type ClassExercise, type ClassRun,
  type ClassStudent, type ClassStats } from '@/lib/student-dashboard/chatlab-class';
import type { errorLabels } from './material.server';
import { findSection, languageName, normalize, reportLink, type GuideSelection, type Locale } from './shared';
import { Selectors } from './Selectors';
import LessonDialog from './LessonDialog';
import s from './classroom.module.css';

type Labels = Awaited<ReturnType<typeof errorLabels>>;
const accuracy = (x: ClassStats) => x.attempted ? Math.round(100 * x.first / x.attempted) + ' %' : '—';
const date = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Bogota',
});
const perPage = 12;

function Pager({ page, total, size, change }: {
  page: number; total: number; size: number; change: (n: number) => void;
}) {
  const last = Math.ceil(total / size);
  return last > 1 && <div className={s.pager}>
    <button disabled={!page} onClick={() => change(page - 1)} aria-label="Página anterior"><ChevronLeft size={16}/></button>
    <span>{page + 1} de {last}</span>
    <button disabled={page >= last - 1} onClick={() => change(page + 1)} aria-label="Página siguiente"><ChevronRight size={16}/></button>
  </div>;
}

function Ranking({ errors, labels, students, open }: {
  errors: ClassExercise[]; labels: Labels; students: ClassStudent[]; open: (g: GuideSelection) => void;
}) {
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('count');
  const names = useMemo(() => new Map(students.map(x => [x.id, x.name])), [students]);
  const items = sort === 'count' ? errors : [...errors].sort((a, b) => b.wrong / b.attempted - a.wrong / a.attempted);
  const size = 4;
  const current = Math.min(page, Math.max(0, Math.ceil(items.length / size) - 1));
  return <section className={s.panel} aria-label="Errores frecuentes">
    <div className={s.sectionHead}>
      <div><h2>Errores frecuentes</h2><p>Se cuenta el primer intento de cada estudiante en cada ejercicio.</p></div>
      {errors.length > 0 && <select aria-label="Ordenar errores" value={sort} onChange={e => { setSort(e.target.value); setPage(0); }}>
        <option value="count">Más estudiantes</option><option value="rate">Mayor porcentaje de error</option>
      </select>}
    </div>
    {!items.length && <p className={s.empty}>No hay errores registrados con estos filtros. Puedes preparar la clase desde las guías.</p>}
    {items.slice(current * size, (current + 1) * size).map(x => {
      const id = x.language + '/' + x.id;
      const label = labels[id];
      const pct = Math.round(x.wrong / x.attempted * 100);
      return <article key={id} className={s.rank}>
        <div>
          <span className={s.caption}>{languageName(x.language)} · {findSection(x.sectionId)?.name} · Turno {x.turn}</span>
          <h3 lang={x.language}>{label?.term}</h3>
          {label?.focus && <p>{label.focus}</p>}
        </div>
        <div className={s.meter}>
          <div><strong>{x.wrong} de {x.attempted}</strong><span>{pct} %</span></div>
          <div className={s.track}><i style={{ width: pct + '%' }}/></div>
          <small>{x.corrected} con pista · {x.pending + x.unresolved} por repasar</small>
        </div>
        <button className={s.explain} onClick={() => open({ language: x.language, section: x.sectionId, turn: x.turn })}>
          <BookOpen size={16}/> Explicar en clase
        </button>
        <details className={s.who}>
          <summary>Ver respuestas y estudiantes</summary>
          <div className={s.breakdown}>
            {label?.options.map((text, i) => <div key={i}>
              <strong className={i === 0 ? s.green : s.orange}>{x.options[i]} de {x.attempted} · {i === 0 ? 'Respuesta esperada' : 'Respuesta incorrecta'}</strong>
              <p lang={x.language}>{text}</p>
              {x.misses.filter(([, pick]) => pick === i).map(([student, , outcome]) =>
                <a key={student} href={reportLink(student, x.language)} target="_blank" rel="noreferrer">
                  {names.get(student)} · {outcome === 'corrected' ? 'Corrigió' : outcome === 'pending' ? 'Pendiente' : 'Vio la solución'}
                  <ArrowUpRight size={13}/>
                </a>)}
            </div>)}
          </div>
        </details>
      </article>;
    })}
    <Pager total={items.length} size={size} page={current} change={setPage}/>
  </section>;
}

function StudentTable({ students, runs, section, language }: {
  students: ClassStudent[]; runs: ClassRun[]; section: string; language: Locale | '';
}) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(0);
  const rows = useMemo(() => {
    const roster = new Map(students.map(x => [x.id, x]));
    const active = new Set<string>();
    const list: { student: ClassStudent; run?: ClassRun }[] = [];
    for (const run of runs) {
      if (section && !run.sections.some(x => x.id === section)) continue;
      const student = roster.get(run.studentId);
      if (!student) continue;
      active.add(student.id);
      list.push({ student, run });
    }
    for (const student of students.filter(x => !active.has(x.id)).sort((a, b) => a.name.localeCompare(b.name, 'es'))) {
      list.push({ student });
    }
    const q = normalize(query);
    return list.filter(({ student, run }) => {
      if (q && !normalize(student.name + ' ' + student.email).includes(q)) return false;
      const stats = section ? run?.sections.find(x => x.id === section) : run;
      if (status === 'none') return !run;
      if (status === 'playing') return !!run;
      if (status === 'review') return stats && stats.pending + stats.unresolved > 0;
      if (status === 'help') return stats && stats.corrected > 0;
      return true;
    });
  }, [students, runs, section, query, status]);
  const current = Math.min(page, Math.max(0, Math.ceil(rows.length / perPage) - 1));
  return <section className={s.panel} aria-label="Progreso por estudiante">
    <div className={s.sectionHead}>
      <div><h2>Progreso por estudiante</h2>
        <p>{language ? languageName(language) : 'Una fila por idioma con partida'} · Último guardado en hora de Colombia</p>
      </div>
      <div className={s.searchBar}>
        <label><Search size={16}/><input type="search" aria-label="Buscar estudiante" value={query}
          onChange={e => { setQuery(e.target.value); setPage(0); }} placeholder="Nombre o correo"/></label>
        <select aria-label="Filtrar estudiantes" value={status} onChange={e => { setStatus(e.target.value); setPage(0); }}>
          <option value="">Todos</option><option value="playing">Con actividad</option>
          <option value="review">Por repasar</option><option value="help">Con pista</option>
          <option value="none">Sin actividad</option>
        </select>
      </div>
    </div>
    <div className={s.table}>
      <div className={s.tableHead}><span>Estudiante</span><span>Idioma</span><span>Avance</span>
        <span>A la primera</span><span>Repaso</span><span>Informe</span></div>
      {rows.slice(current * perPage, (current + 1) * perPage).map(({ student, run }) => {
        const selected = run?.sections.find(x => x.id === (section || run.activeSection));
        const stats = section ? selected : run;
        const label = findSection(section || run?.activeSection || '')?.name;
        return <article className={s.tableRow} key={student.id + '-' + (run?.language || '')}>
          <div><strong>{student.name}</strong>
            <small>{run ? date.format(new Date(run.savedAt)) : student.name !== student.email && student.email}</small>
          </div>
          <span>{run ? languageName(run.language) : language ? languageName(language) : '—'}</span>
          {run && stats ? <>
            <div>
              <strong>{section && selected ? selected.turns + '/' + selected.total + ' turnos' : run.missions + '/6 misiones · ' + run.turns + '/195 turnos'}</strong>
              <small>{label}{selected && !section && ' · ' + selected.turns + '/' + selected.total}
                {selected?.privatePending ? ' · Privado pendiente' : selected?.pending ? ' · Reintentar turno ' + (selected.turns + 1) : ''}
              </small>
            </div>
            <div><strong>{accuracy(stats)}</strong><small>{stats.first} de {stats.attempted} a la primera</small></div>
            <div><span className={stats.pending + stats.unresolved ? s.orange : s.green}>{stats.pending + stats.unresolved} por repasar</span>
              <small>{stats.corrected} con pista{stats.unresolved > 0 && ' · ' + stats.unresolved + ' con solución'}</small></div>
            <a className={s.textLink} href={reportLink(student.id, run.language)} target="_blank" rel="noreferrer"
              aria-label={'Informe de ' + student.name + ' en ' + languageName(run.language)}>Ver <ArrowUpRight size={15}/></a>
          </> : <span className={s.noSave}>{section ? 'Sin intentos en esta actividad' : 'Sin partida guardada'}</span>}
        </article>;
      })}
    </div>
    {!rows.length && <p className={s.empty}>No hay estudiantes que coincidan con la búsqueda y los filtros.</p>}
    <Pager total={rows.length} size={perPage} page={current} change={setPage}/>
  </section>;
}

export default function Classroom({ data, labels, demo }: { data: ChatLabClass; labels: Labels; demo: boolean }) {
  const router = useRouter();
  const [pending, refresh] = useTransition();
  const [language, setLanguage] = useState<Locale | ''>('');
  const [section, setSection] = useState('');
  const [guide, setGuide] = useState<GuideSelection | null>(null);
  const runs = useMemo(() => data.runs.filter(run => !language || run.language === language), [data, language]);
  const summary = useMemo(() => summarizeClass(runs, section), [runs, section]);
  const errors = summary.exercises.filter(e => e.wrong);
  const isChat = section && !findSection(section)?.group;
  const filters = language + '/' + section;
  return <div className={s.page}>
    <header className={s.header}>
      <div className={s.wrap}>
        <a href="/dashboard/admin" className={s.back}><ArrowLeft size={15}/> Administración</a>
        <div className={s.brand}><MessagesSquare size={24}/> ChatLab</div>
        {demo ? <span className={s.demo}>Demo local</span> : <span>WeLearn</span>}
      </div>
    </header>
    <div className={s.wrap}>
      <div className={s.title}>
        <div><h1>Panel docente</h1><p>{demo ? 'Datos ficticios para probar la clase' : 'Última partida guardada por estudiante e idioma'}</p></div>
        <div className={s.actions}>
          <button className={s.secondary} disabled={pending} onClick={() => refresh(() => router.refresh())}><RefreshCw size={16}/>{pending ? 'Actualizando…' : 'Actualizar'}</button>
          <button className={s.primary} onClick={() => setGuide({
            language: language || 'en-US', section: section || 'office-1', turn: 1,
          })}><BookOpen size={18}/> Guías de clase</button>
        </div>
      </div>
      <div className={s.bar}>
        <Selectors language={language} section={section} onLanguage={setLanguage} onSection={setSection}/>
        {(language || section) && <button className={s.clear} onClick={() => { setLanguage(''); setSection(''); }}>Quitar filtros</button>}
        <nav><a href="#errores">Errores</a><a href="#estudiantes">Estudiantes</a></nav>
      </div>
      {!!data.invalid && <p role="alert">Hay {data.invalid} partidas que no se pudieron validar. Se excluyeron de los resultados.</p>}
      <div className={s.stats} aria-live="polite">
        <div><span><Users/> Con actividad</span><strong>{summary.students}</strong><p>de {data.students.length} estudiantes</p></div>
        <div><span><Flag/> {isChat ? 'Chats completos' : 'Misiones completas'}</span>
          <strong>{isChat ? runs.filter(r => r.sections.some(a => a.id === section && a.turns === a.total)).length : summary.missions}</strong>
          <p>{summary.turns} turnos completados</p></div>
        <div><span><CheckCheck/> A la primera</span><strong>{accuracy(summary)}</strong><p>{summary.first} de {summary.attempted} ejercicios</p></div>
        <div><span><CircleHelp/> Por repasar</span><strong>{summary.pending + summary.unresolved}</strong>
          <p>{summary.pending} pendientes · {summary.unresolved} con solución</p></div>
      </div>
      <div id="errores" className={s.anchor}>
        <Ranking key={filters} errors={errors} labels={labels} students={data.students} open={setGuide}/>
      </div>
      <div id="estudiantes" className={s.anchor}>
        <StudentTable key={filters} students={data.students} runs={runs} section={section} language={language}/>
      </div>
      <p className={s.foot}>Solo se incluyen partidas guardadas en cuentas de estudiante. Las decisiones libres no cuentan para la precisión.
        {' '}Los ejercicios resueltos con pista se conservan en el historial de errores.</p>
    </div>
    {guide && <LessonDialog initial={guide} runs={data.runs} close={() => setGuide(null)}/>}
  </div>;
}
