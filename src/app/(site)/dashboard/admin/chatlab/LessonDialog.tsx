'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { BookOpen, ChevronLeft, ChevronRight, Download, Languages, MessagesSquare, Projector, Search, X } from 'lucide-react';
import { summarizeClass, type ClassExercise, type ClassRun } from '@/lib/student-dashboard/chatlab-class';
import type { Guide, GuideTurn } from './material.server';
import { languageName, normalize, type GuideSelection } from './shared';
import { Selectors } from './Selectors';
import s from './classroom.module.css';

type Tab = 'turns' | 'words' | 'review';
type OpenWord = (term: string) => void;

function Glossary({ guide, seed, navigate }: { guide: Guide; seed: string; navigate: (turn: number) => void }) {
  const [search, setSearch] = useState(seed);
  const [filter, setFilter] = useState('');
  const categories = [...new Set(guide.vocab.map(w => w.category))];
  const match = guide.vocab.filter(w => (!filter || w.category === filter)
    && normalize([w.term, w.meaning, w.detail, w.example].join(' ')).includes(normalize(search)));
  return <section className={s.block}>
    <div className={s.sectionHead}>
      <h2>Vocabulario <small>· {match.length} de {guide.vocab.length}</small></h2>
      <div className={s.searchBar}><label><Search size={16}/><input type="search" value={search}
        aria-label="Buscar en el vocabulario" placeholder="Expresión o significado" onChange={e => setSearch(e.target.value)}/></label></div>
    </div>
    <div className={s.chips}>
      {['', ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => { setFilter(c); if (search === seed) setSearch(''); }}>
        {c === 'Coloquial' && guide.locale === 'en-US' ? 'Slang y coloquial' : c === 'Modismo' && guide.locale === 'en-US' ? 'Modismos · Idioms' : c || 'Todo'}
      </button>)}
    </div>
    {!match.length && <p className={s.empty}>No hay coincidencias. <button className={s.clear} onClick={() => { setSearch(''); setFilter(''); }}>Ver todo</button></p>}
    <div className={s.dictionary}>
      {match.map(w => <article key={w.term}>
        <div className={s.wordTop}><span className={s.caption}>{w.category}</span>
          {w.turn && <button className={s.clear} onClick={() => navigate(w.turn!)}>Turno {w.turn} →</button>}</div>
        <h3 lang={guide.locale}>{w.term}</h3><p>{w.meaning}</p>
        {w.detail && w.detail !== w.meaning && <small>{w.detail}</small>}
        {w.example && <p className={s.example}>{w.example}</p>}
      </article>)}
    </div>
  </section>;
}

function Review({ guide }: { guide: Guide }) {
  return <div className={s.block}>
    <h2>Preguntas para la clase</h2>
    {guide.lesson && <p className={s.prompt}>{guide.lesson.warmup}</p>}
    {guide.review.map(([q, a]) => <details className={s.check} key={q}><summary>{q}</summary><p>{a}</p></details>)}
    {guide.turns.map(t => t.note && <details key={t.id} className={s.check}>
      <summary>{t.note.ask}</summary><p>{t.note.answer}</p></details>)}
    {guide.lesson ? <div className={s.closing}><h3>Actividad de cierre</h3><p>{guide.lesson.practice}</p>
      <details><summary>Ver un posible diálogo en español</summary><p>{guide.lesson.model}</p></details>
    </div> : <>
      <p>Reproduce el audio, pide que reformulen la intención del mensaje y comparen su respuesta con la esperada.</p>
      {guide.turns.map((t, i) => <details className={s.check} key={t.id}>
        <summary>Turno {i + 1} · ¿Qué significa «{t.term}» en este chat?</summary>
        <p lang={guide.locale}>{t.line}</p><p>{t.meaning}</p><p><b>Respuesta esperada</b> · {t.choices[0].say}</p>
      </details>)}
    </>}
  </div>;
}

function Translation({ text, guide }: { text: string; guide: Guide }) {
  return guide.translations[text] ? <span className={s.translation}>{guide.translations[text]}</span> : null;
}

function Branch({ t, guide }: { t: GuideTurn; guide: Guide }) {
  return <details className={s.branch}>
    <summary>Seguir en privado con {t.speaker}</summary>
    <p lang={guide.locale}>{t.line}</p><Translation text={t.line} guide={guide}/>
    <audio controls preload="none" src={t.audio} aria-label={'Audio privado de ' + t.speaker}/>
    <p><b>{t.term}</b> · {t.meaning}</p>
    {t.choices.map(c => <div key={c.say}>
      <strong lang={guide.locale}>{c.say}</strong><Translation guide={guide} text={c.say}/>
      <p lang={guide.locale}>{c.speaker} · {c.reply}</p><Translation guide={guide} text={c.reply}/>
    </div>)}
  </details>;
}

function Activity({ guide, turn, item, present, onWord }: {
  guide: Guide; turn: number; item?: ClassExercise; present: boolean; onWord: OpenWord;
}) {
  const [revealed, setRevealed] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [spanish, setSpanish] = useState(!present);
  const t = guide.turns[turn - 1];
  const visible = !present || revealed;
  const translate = visible && spanish;
  // A fixed rotation within the turn keeps the options in place when revealing the key.
  const order = [0, 1, 2].map(i => (i + t.id.charCodeAt(t.id.length - 1)) % 3);
  const terms = guide.vocab.filter(w => normalize(w.term) === normalize(t.term) || w.turn === turn);
  return <div className={s.exercise}>
    <div className={s.transcript}>
      <div className={s.kicker}>
        <span className={s.caption}>{t.scored ? 'Comprensión' : 'Decisión libre · Sin calificación'}</span>
        {visible && guide.lesson && <button className={s.clear} onClick={() => setSpanish(!spanish)}>
          <Languages size={16}/>{spanish ? 'Ocultar español' : 'Ver en español'}
        </button>}
      </div>
      {t.lead.map(([who, line], i) => <p className={s.lead} key={i}><b>{who}</b> <span lang={guide.locale}>{line}</span>
        {translate && <Translation text={line} guide={guide}/>}</p>)}
      <div className={s.speech}>
        <div><Image src={t.portrait} alt="" unoptimized width={34} height={34}/><b>{t.speaker}</b></div>
        <p lang={guide.locale}>{t.line}</p>
        {translate && <Translation text={t.line} guide={guide}/>}
        <audio controls preload="metadata" src={t.audio} aria-label={'Escuchar a ' + t.speaker}/>
      </div>
      {visible && <>
        <div className={s.explanation}>
          <h3>{t.note?.focus || t.term}</h3><p>{t.meaning}</p>
          <details><summary>Versión en lenguaje sencillo</summary><p lang={guide.locale}>{t.plain}</p></details>
          {t.note && !present && <p className={s.tip}><b>Cómo explicarlo</b> · {t.note.explain}</p>}
        </div>
        <div className={s.chips}>
          {terms.map(w => <button key={w.term} lang={guide.locale} onClick={() => onWord(w.term)}>{w.term}</button>)}
        </div>
      </>}
    </div>
    <div className={s.solutions}>
      <h3>{!visible ? '¿Qué responderías?' : t.scored ? 'Respuestas y pistas' : 'Cómo cambia la historia'}</h3>
      {!present && t.scored && <p>{item ? item.attempted + ' respuestas iniciales · ' + item.wrong + ' errores · ' + item.corrected + ' corregidos con pista' : 'El grupo aún no ha respondido este ejercicio.'}</p>}
      {order.map(i => {
        const c = t.choices[i];
        return visible ? <div key={i} className={s.option} data-result={!t.scored ? 'free' : i === 0 ? 'right' : 'wrong'}>
          <div className={s.optionTop}>
            <b>{t.scored ? (i === 0 ? 'Respuesta esperada' : 'Distractor') : 'Opción libre'}{choice === i && ' · Elección de la clase'}</b>
            {!present && item && <span>{item.options[i]} de {item.attempted}</span>}
          </div>
          <strong lang={guide.locale}>{c.say}</strong>
          {translate && <Translation text={c.say} guide={guide}/>}
          {i > 0 && t.note?.traps && <p>{t.note.traps[i - 1]}</p>}
          <details><summary>Ver la reacción de {c.speaker}</summary>
            <p lang={guide.locale}>{c.reply}</p>{translate && <Translation text={c.reply} guide={guide}/>}
          </details>
          {c.branch && <Branch t={c.branch} guide={guide}/>}
        </div> : <button key={i} className={s.pick} aria-pressed={choice === i} onClick={() => setChoice(i)} lang={guide.locale}>{c.say}</button>;
      })}
      {visible && t.repair && <details className={s.check}>
        <summary>Segundo intento en el chat</summary>
        {t.repair.map((c, i) => <p key={i}><b>{i === 0 ? 'Correcta' : 'Distractor'}</b> · {c.say}<br/>{c.speaker} · {c.reply}</p>)}
      </details>}
      {present && <button className={s.primary} onClick={() => setRevealed(!revealed)}>
        {visible ? 'Ocultar explicación' : 'Mostrar explicación'}</button>}
      {visible && t.note && <details className={s.check}><summary>{t.note.ask}</summary><p>{t.note.answer}</p></details>}
    </div>
  </div>;
}

export default function LessonDialog({ initial, runs, close }: {
  initial: GuideSelection; runs: ClassRun[]; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, select] = useState(initial);
  const { language, section, turn } = selection;
  const [material, setMaterial] = useState<Guide | null>(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [tab, setTab] = useState<Tab>('turns');
  const [seed, setSeed] = useState('');
  const [present, setPresent] = useState(false);
  const guide = material?.locale === language && material.section === section ? material : null;
  const summaries = useMemo(() => summarizeClass(runs.filter(r => r.language === language), section), [runs, language, section]);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => {
    const request = new AbortController();
    const query = new URLSearchParams({ lang: language, section });
    fetch('/dashboard/admin/chatlab/guia?' + query, { signal: request.signal })
      .then(resp => {
        if (!resp.ok) throw new Error();
        return resp.json();
      }).then(data => {
        if (data.locale !== language || data.section !== section) throw new Error();
        if (!request.signal.aborted) setMaterial(data);
      }).catch(() => { if (!request.signal.aborted) setFailed(true); });
    return () => request.abort();
  }, [language, section, retry]);
  function move(next: Tab, n = turn, word = '') {
    setTab(next);
    setSeed(word);
    select({ ...selection, turn: n });
    dialog.current?.scrollTo(0, 0);
  }
  function choose(next: GuideSelection) {
    setSeed('');
    setFailed(false);
    select(next);
    dialog.current?.scrollTo(0, 0);
  }
  return <dialog className={s.dialog} ref={dialog} aria-label="Guía de clase" onCancel={event => {
      // A stray Escape during screen sharing should never expose the roster.
      if (present) { event.preventDefault(); setPresent(false); move('turns'); }
      else close();
    }}>
    <div className={s.dialogBar}>
      <div className={s.wrap}>
        <strong><BookOpen size={20}/> {present ? 'Modo clase' : 'Guía docente'}</strong>
        <button className={s.project} aria-pressed={present} onClick={() => { setPresent(!present); move('turns'); }}>
          <Projector size={17}/>{present ? 'Salir del modo clase' : 'Modo clase'}
        </button>
        {!present && <button className={s.close} aria-label="Cerrar guía" onClick={close}><X size={22}/></button>}
      </div>
    </div>
    <div className={s.wrap}>
      {!present && <Selectors specific language={language} section={section}
        onLanguage={id => id && choose({ ...selection, language: id, turn: 1 })}
        onSection={id => choose({ ...selection, section: id, turn: 1 })}/>}
      {failed ? <p className={s.empty} role="alert">No se pudo abrir la guía. <button className={s.clear} onClick={() => { setFailed(false); setRetry(r => r + 1); }}>Reintentar</button></p>
        : !guide ? <p className={s.empty} role="status">Cargando guía…</p>
        : <>
          <div className={s.intro}>
            <div><span className={s.caption}>{languageName(language)} · {guide.thread}</span>
              <h2 lang={language}>{guide.title}</h2>
              {!present && guide.lesson && <p>{guide.lesson.objective}</p>}
              {!present && guide.context && <details><summary>Contexto y pregunta inicial</summary>
                <p>{guide.context}</p><p><strong>{guide.lesson?.warmup}</strong></p>
              </details>}
              {!present && language === 'en-US' && section === 'office-1' && <div className={s.handouts}>
                <a className={s.secondary} href="/dashboard/admin/chatlab/handout?edition=estudiante" download>
                  <Download size={16} aria-hidden="true"/> PDF del estudiante
                </a>
                <a className={s.secondary} href="/dashboard/admin/chatlab/handout?edition=docente" download>
                  <Download size={16} aria-hidden="true"/> PDF del docente
                </a>
              </div>}
            </div>
            <a href={guide.image} target="_blank" rel="noreferrer" aria-label="Ampliar imagen de la conversación">
              <Image src={guide.image} alt={guide.thread} width={guide.lesson ? 170 : 100} height={100} unoptimized/>
            </a>
          </div>
          <div className={s.tabs}>
            <button aria-pressed={tab === 'turns'} onClick={() => move('turns')}><MessagesSquare size={17}/> Turnos</button>
            <button aria-pressed={tab === 'words'} onClick={() => move('words')}>Vocabulario</button>
            <button aria-pressed={tab === 'review'} onClick={() => move('review')}>Repaso</button>
          </div>
          {tab === 'words' ? <Glossary key={language + section} guide={guide} seed={seed} navigate={n => move('turns', n)}/>
            : tab === 'review' ? <Review guide={guide}/> : <section className={s.block}>
              <nav className={s.steps} aria-label="Turnos de la conversación">
                <button aria-label="Turno anterior" disabled={turn === 1} onClick={() => move('turns', turn - 1)}><ChevronLeft size={20}/></button>
                <strong>Turno {turn} de {guide.turns.length}</strong>
                <div>{guide.turns.map((t, i) => <button key={t.id} aria-label={'Turno ' + (i + 1)}
                  aria-pressed={turn === i + 1} onClick={() => move('turns', i + 1)}>{i + 1}</button>)}</div>
                <button aria-label="Turno siguiente" disabled={turn === guide.turns.length} onClick={() => move('turns', turn + 1)}><ChevronRight size={20}/></button>
              </nav>
              <Activity key={language + section + turn + present} guide={guide} turn={turn} present={present}
                item={summaries.exercises.find(x => x.id === guide.turns[turn - 1].id)}
                onWord={word => move('words', turn, word)}/>
            </section>}
        </>}
    </div>
  </dialog>;
}
