'use client';

// ─── Motor de Historias ───────────────────────────────────────────────────────
//
// Un solo componente para todas las historias de todos los idiomas. Nació de
// LockedPhoneClient y GrandmothersLedgerClient, que eran el mismo archivo con
// los textos cambiados. Aquí el contenido entra como dato (`Historia`) y la
// interfaz sale de un paquete de etiquetas (`STORY_UI`).
//
// Dos cosas que conviene no romper:
//
// 1. El tokenizador es Unicode (`\p{L}`), no `[a-zA-Z]`. Sin eso, «Größvater»,
//    «déjà», «дедушка» o «할아버지» se parten mal y el clic-para-traducir deja de
//    encontrar la palabra en el diccionario.
// 2. `audioSrc: null` no es un fallo: es «grabación pendiente». El alumno hace
//    el ejercicio completo por escrito y el audio se enchufa después.

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck, Headphones, ListChecks, LogOut, RotateCcw } from 'lucide-react';
import { createStorySession } from './story-progress';
import StoryAudioPlayer from './StoryAudioPlayer';
import styles from './StoryEngine.module.css';
import Link from 'next/link';
import type { Historia, StoryQuestion, StoryVoice } from '@/data/practica/historias/types';
import type { HistoriaLang } from '@/data/practica/historias/types';
import { totalParts, totalQuestions } from '@/data/practica/historias/types';
import { STORY_UI } from '@/data/practica/historias/ui';
import PdfDownloadButton from '@/components/practica/PdfDownloadButton';
import { canRenderPdf } from '@/lib/pdf/languages';
import { WritingFeedbackReview } from '@/components/writing/WritingFeedbackReview';
import type { WritingAssignmentContext } from '@/lib/writing-feedback';

const NARRATOR_COLOR = '#6b7280';
const FINAL_COLOR = '#059669';
const LANGUAGE_LABELS: Record<HistoriaLang, string> = {
  ingles: 'inglés', aleman: 'alemán', frances: 'francés', italiano: 'italiano',
  portugues: 'portugués', coreano: 'coreano', japones: 'japonés', ruso: 'ruso',
};

/** Normaliza una palabra a la forma que usan las claves del diccionario. */
export function dictKey(token: string): string {
  return token.replace(/[^\p{L}\p{M}]/gu, '').toLowerCase();
}

// ─── AudioPending ─────────────────────────────────────────────────────────────
// Lo que ve el alumno cuando el mp3 todavía no existe. Dice la verdad y no
// bloquea: el ejercicio se puede hacer entero por escrito.

function AudioPending({ label, color, title, body }: { label: string; color: string; title: string; body: string }) {
  return (
    <div style={{ background: 'rgba(245,158,11,0.06)', border: '1.5px dashed rgba(245,158,11,0.45)', borderRadius: 16, padding: '1.25rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(245,158,11,0.14)', border: '1.5px solid rgba(245,158,11,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>🎙</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color, marginBottom: '0.25rem', fontFamily: 'var(--mono)', letterSpacing: '0.04em' }}>{label}</div>
          <p style={{ margin: '0 0 0.35rem', fontSize: '0.92rem', fontWeight: 800, color: '#d97706' }}>{title}</p>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted)', lineHeight: 1.6 }}>{body}</p>
        </div>
      </div>
    </div>
  );
}

// ─── ClickableText ────────────────────────────────────────────────────────────

function ClickableText({ paragraphs, dict, unknown, onToggle, hintLabel, noTranslationLabel }: {
  paragraphs: string[];
  dict: Record<string, string>;
  unknown: Set<string>;
  onToggle: (w: string) => void;
  hintLabel: string;
  noTranslationLabel: string;
}) {
  const [lastWord, setLastWord] = useState<string | null>(null);

  return (
    <div>
      <div style={{ fontSize: '1rem', lineHeight: 1.9, color: 'var(--ink)' }}>
        {paragraphs.map((para, pi) => {
          const tokens = para.split(/(\s+)/);
          return (
            <p key={pi} style={{ margin: '0 0 0.8rem' }}>
              {tokens.map((tok, ti) => {
                if (/^\s+$/.test(tok)) return <span key={ti}>{tok}</span>;
                const clean = dictKey(tok);
                if (!clean) return <span key={ti}>{tok}</span>;
                const pre = tok.match(/^[^\p{L}\p{M}]*/u)?.[0] ?? '';
                const post = tok.match(/[^\p{L}\p{M}]*$/u)?.[0] ?? '';
                const word = tok.slice(pre.length, tok.length - post.length);
                const isUnknown = unknown.has(clean);
                const hasDict = !!dict[clean];
                return (
                  <span key={ti}>
                    {pre}
                    <span
                      onClick={() => { onToggle(clean); setLastWord(clean); }}
                      title={hasDict ? dict[clean] : undefined}
                      style={{
                        cursor: 'pointer',
                        textDecorationLine: isUnknown ? 'underline' : 'none',
                        textDecorationColor: '#f59e0b',
                        textDecorationThickness: '2px',
                        color: isUnknown ? '#d97706' : 'inherit',
                        borderBottom: !isUnknown && hasDict ? '1px dashed rgba(107,114,128,0.22)' : 'none',
                        transition: 'color 0.12s',
                      }}
                    >{word}</span>
                    {post}
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>

      <div style={{ marginTop: '0.6rem', padding: '0.55rem 1rem', borderRadius: 10, background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.2)', fontSize: '0.82rem', minHeight: 36, display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        {lastWord ? (
          <>
            <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, color: '#d97706' }}>{lastWord}</span>
            <span style={{ color: 'var(--muted)' }}>→</span>
            <span style={{ color: 'var(--ink)' }}>{dict[lastWord] ?? noTranslationLabel}</span>
          </>
        ) : (
          <span style={{ color: 'var(--muted)' }}>{hintLabel}</span>
        )}
      </div>
    </div>
  );
}

// ─── WriteBox ─────────────────────────────────────────────────────────────────

function WriteBox({ prompt, value, onChange, onSubmit, submitLabel, color, hint, placeholder, assignment }: {
  prompt: string; value: string; onChange: (v: string) => void; onSubmit: () => void;
  submitLabel: string; color: string; hint?: string; placeholder: string;
  assignment: WritingAssignmentContext;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.55 }}>{prompt}</p>
      {hint && <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.5 }}>{hint}</p>}
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={prompt}
        rows={5}
        style={{ width: '100%', padding: '0.85rem 1rem', fontSize: '0.95rem', borderRadius: 12, border: `1.5px solid ${color}33`, background: 'var(--bg)', color: 'var(--ink)', fontFamily: 'inherit', lineHeight: 1.6, resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
        onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = `${color}88`; }}
        onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = `${color}33`; }}
      />
      <WritingFeedbackReview text={value} assignment={assignment} />
      <button onClick={onSubmit} disabled={!value.trim()} className="btn"
        style={{ fontSize: '0.95rem', padding: '0.9rem 1.75rem', opacity: value.trim() ? 1 : 0.45, cursor: value.trim() ? 'pointer' : 'default' }}>
        {submitLabel}
      </button>
    </div>
  );
}

// ─── CompareView ──────────────────────────────────────────────────────────────

function CompareView({ write1, write2, unknown, dict, color, onContinue, labels }: {
  write1: string; write2: string; unknown: Set<string>; dict: Record<string, string>;
  color: string; onContinue: () => void;
  labels: { without: string; with: string; marked: (n: number) => string; cta: string };
}) {
  const list = Array.from(unknown);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${color}22`, borderRadius: 16, padding: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))', gap: '1rem' }}>
        <div>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.66rem', fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>
            🎧 {labels.without}
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--ink)', whiteSpace: 'pre-wrap' }}>{write1}</p>
        </div>
        <div style={{ borderLeft: `1.5px solid ${color}22`, paddingLeft: '1rem' }}>
          <p style={{ margin: '0 0 0.5rem', fontSize: '0.66rem', fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>
            📄 {labels.with}
          </p>
          <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--ink)', whiteSpace: 'pre-wrap' }}>{write2}</p>
        </div>
      </div>

      {list.length > 0 && (
        <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 12, padding: '1rem 1.25rem' }}>
          <p style={{ margin: '0 0 0.65rem', fontSize: '0.66rem', fontWeight: 800, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>
            {labels.marked(list.length)}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {list.map(w => (
              <span key={w} style={{ fontSize: '0.8rem', padding: '0.2rem 0.7rem', borderRadius: 20, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', color: '#d97706', fontFamily: 'var(--mono)', fontWeight: 600 }}>
                {w}{dict[w] ? <span style={{ color: 'var(--muted)', fontWeight: 400 }}> → {dict[w]}</span> : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      <button onClick={onContinue} className="btn" style={{ fontSize: '0.95rem', padding: '0.9rem 1.75rem' }}>
        {labels.cta}
      </button>
    </div>
  );
}

// ─── QuizBlock ────────────────────────────────────────────────────────────────

function QuizBlock({ questions, color, idx, chosen, pick, next, labels }: {
  questions: StoryQuestion[]; color: string; idx: number; chosen: number | undefined;
  pick: (option: number) => void; next: () => void;
  labels: { correct: string; notQuite: string; next: string; done: string };
}) {
  const q = questions[idx];
  const answered = chosen !== undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        {questions.map((_, i) => (
          <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < idx ? color : i === idx ? `${color}66` : 'var(--line-soft)' }} />
        ))}
      </div>

      <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${color}33`, borderRadius: 16, padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.65rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: 6, background: `${color}18`, color, border: `1px solid ${color}33`, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{q.type}</span>
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'var(--mono)' }}>{idx + 1} / {questions.length}</span>
        </div>
        <p style={{ margin: '0 0 1.25rem', fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', lineHeight: 1.55 }}>{q.q}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {q.opts.map((opt, i) => {
            const isCorrect = i === q.correct, isChosen = chosen === i;
            let bg = 'var(--bg)', border = '1.5px solid var(--line-soft)', clr = 'var(--ink)';
            if (answered) {
              if (isCorrect) { bg = 'rgba(5,150,105,0.08)'; border = '1.5px solid #059669'; clr = '#059669'; }
              else if (isChosen) { bg = 'rgba(220,38,38,0.07)'; border = '1.5px solid #dc2626'; clr = '#dc2626'; }
            }
            return (
              <button key={i} disabled={answered} aria-pressed={isChosen} onClick={() => pick(i)}
                style={{ textAlign: 'left', padding: '0.85rem 1rem', borderRadius: 12, border, background: bg, color: clr, cursor: answered ? 'default' : 'pointer', fontFamily: 'inherit', fontSize: '0.9rem', lineHeight: 1.45, fontWeight: 500, transition: 'all 0.15s', display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <span style={{ flexShrink: 0, width: 22, height: 22, borderRadius: '50%', border: `1.5px solid ${answered ? (isCorrect ? '#059669' : isChosen ? '#dc2626' : 'var(--line-soft)') : 'currentColor'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800, background: answered && isCorrect ? '#059669' : answered && isChosen ? '#dc2626' : 'transparent', color: answered && (isCorrect || isChosen) ? '#fff' : 'currentColor' }}>
                  {answered && isCorrect ? '✓' : answered && isChosen ? '✗' : String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div style={{ marginTop: '1rem', padding: '0.9rem 1rem', borderRadius: 12, background: chosen === q.correct ? 'rgba(5,150,105,0.07)' : 'rgba(220,38,38,0.06)', border: `1px solid ${chosen === q.correct ? '#05966933' : '#dc262633'}` }}>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink)', lineHeight: 1.6 }}>
              <strong style={{ color: chosen === q.correct ? '#059669' : '#dc2626' }}>{chosen === q.correct ? labels.correct : labels.notQuite}</strong>
              {' — '}{q.explanation}
            </p>
          </div>
        )}
      </div>

      {answered && (
        <button onClick={next} className="btn" style={{ fontSize: '0.95rem', padding: '0.9rem' }}>
          {idx + 1 < questions.length ? labels.next : labels.done}
        </button>
      )}
    </div>
  );
}

// ─── SectionHeader ────────────────────────────────────────────────────────────

function SectionHeader({ n, part, title, color }: { n: string; part: string; title: string; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
      <span style={{ width: 32, height: 32, borderRadius: '50%', background: `${color}18`, border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800, color, fontFamily: 'var(--mono)', flexShrink: 0 }}>{n}</span>
      <div>
        <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{part}</p>
        <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800 }}>{title}</h2>
      </div>
    </div>
  );
}

// ─── Motor ────────────────────────────────────────────────────────────────────

type Props = { historia: Historia; hubHref: string; hubLabel: string };

export default function StoryEngine(props: Props) {
  return <StorySession key={props.historia.lang + '/' + props.historia.slug} {...props} />;
}

function StorySession({ historia, hubHref, hubLabel }: Props) {
  const [session] = useState(() => createStorySession(historia));
  const { progress, status } = useSyncExternalStore(session.subscribe, session.getSnapshot, session.getServerSnapshot);
  useEffect(() => session.mount(), [session]);
  const t = STORY_UI[historia.ui];
  const { position, furthest, last } = progress;
  const { steps } = session;
  const focus = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!position && !furthest) return;
    focus.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [position, furthest]);

  const sections = [t.narrator, ...historia.voices.map(v => v.name), t.overall];
  const currentPart = steps[position].part;
  const active = position > 0;
  const reviewing = active && position < furthest;
  function restart() {
    if (window.confirm(t.confirmReset)) {
      session.restart();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  return (
    <div className={styles.story} lang={historia.ui} style={{ '--story-accent': historia.color } as CSSProperties}>
      <div className={styles.bar}>
        {active ? (
          <button type="button" onClick={session.back}><ArrowLeft size={16} aria-hidden />{t.back}</button>
        ) : (
          <Link href={hubHref}><ArrowLeft size={16} aria-hidden />{hubLabel}</Link>
        )}
        {status === 'saved' && <span role="status" className={styles.saved}><CircleCheck size={15} aria-hidden />{t.saved}</span>}
        {active && (
          <div className={styles.actions}>
            <button type="button" title={t.restart} aria-label={t.restart} onClick={restart}><RotateCcw size={16} aria-hidden /></button>
            <Link href={hubHref}><LogOut size={16} aria-hidden />{status === 'saved' ? t.saveExit : hubLabel}</Link>
          </div>
        )}
      </div>
      {status === 'unavailable' && <p role="alert" className={styles.notice}>{t.noStorage}</p>}
      {active && (
        <nav className={styles.chapters} aria-label={historia.title}>
          {sections.map((label, i) => {
            const start = steps.findIndex(step => step.part === i + 1);
            const done = steps[furthest].part > i + 1;
            return (
              <button key={start} type="button" disabled={start > furthest}
                aria-current={i + 1 === currentPart ? 'step' : undefined}
                onClick={() => session.review(start)} title={label}>
                {done && <Check size={14} aria-hidden />}<span>{label}</span>
              </button>
            );
          })}
        </nav>
      )}
      {reviewing && (
        <button type="button" className={styles.resume} onClick={() => session.review(furthest)}>
          {furthest === last ? t.results : t.resume} <ArrowRight size={15} aria-hidden />
        </button>
      )}
      <div ref={focus} tabIndex={-1} className={styles.screen}>
        <StoryScreen key={position} historia={historia} hubHref={hubHref} hubLabel={hubLabel}
          session={session} progress={progress} restart={restart} status={status} />
      </div>
    </div>
  );
}

type Session = ReturnType<typeof createStorySession>;
function StoryScreen({ historia, hubHref, hubLabel, session, progress, restart, status }: Props & {
  session: Session; progress: ReturnType<Session['getSnapshot']>['progress']; restart: () => void; status: ReturnType<Session['getSnapshot']>['status'];
}) {
  const t = STORY_UI[historia.ui];
  const voices = historia.voices;
  const parts = totalParts(historia);
  const { position, answers, drafts, words, furthest, last } = progress;
  const { phase, index } = session.steps[position];
  const narratorUnknown = new Set(words.narrator ?? []);
  const scores: Record<string, boolean[]> = {};
  session.steps.forEach(({ phase, question }, i) => {
    if (!question || answers[i] === undefined) return;
    const group = phase.split('-')[0];
    (scores[group] ??= []).push(answers[i] === question.correct);
  });

  const totalQs = totalQuestions(historia);
  const totalRight = Object.values(scores).flat().filter(Boolean).length;
  const pct = totalQs > 0 ? Math.round((totalRight / totalQs) * 100) : 0;
  const band = pct >= 90 ? t.bands.advanced : pct >= 75 ? t.bands.upper : pct >= 55 ? t.bands.intermediate : t.bands.keepGoing;
  const bandColor = pct >= 90 ? '#059669' : pct >= 75 ? '#0f3d8c' : pct >= 55 ? '#d97706' : '#dc2626';

  const compareLabels = { without: t.withoutTranscript, with: t.withTranscript, marked: t.markedWords, cta: t.continueQuestions };
  const quiz = {
    idx: index, chosen: answers[position], next: session.next, pick: session.choose,
    labels: { correct: t.correct, notQuite: t.notQuite, next: t.nextQuestion, done: t.continueLabel },
  };
  const textLabels = { hintLabel: t.clickAnyWord, noTranslationLabel: t.noTranslation };

  function player(v: StoryVoice) {
    return v.audioSrc
      ? <StoryAudioPlayer src={v.audioSrc} label={`${v.name} — ${v.role}`} color={v.color} language={historia.ui}
          initialTime={progress.audio[phase] ?? 0}
          onTimeChange={time => session.rememberAudio(progress.run, phase, time)} />
      : <AudioPending label={`${v.name} — ${v.role}`} color={v.color} title={t.audioPendingTitle} body={t.audioPendingBody} />;
  }

  function renderListen(v: StoryVoice, n: string, partIdx: number) {
    return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader n={n} part={t.partOf(partIdx, parts, t.listening)} title={t.voiceNote(v.name)} color={v.color} />
        <div style={{ background: `${v.color}07`, border: `1px solid ${v.color}22`, borderRadius: 12, padding: '0.85rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.6 }}>
          🎧 <strong style={{ color: 'var(--ink)' }}>{t.step1}</strong> {v.listenHint}
        </div>
        {player(v)}
        <div style={{ height: '1.25rem' }} />
        <button onClick={session.next} className="btn" style={{ fontSize: '0.95rem', padding: '0.9rem 1.75rem' }}>
          {v.audioSrc ? t.listenedNext : t.audioPendingCta}
        </button>
      </div>
    );
  }

  function renderWrite1(v: StoryVoice, n: string, partIdx: number, value: string, setValue: (s: string) => void) {
    return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader n={n} part={`${t.partOf(partIdx, parts, t.listening)} · ${t.step2}`} title={t.whatDidYouUnderstand} color={v.color} />
        <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${v.color}22`, borderRadius: 16, padding: '1.5rem', marginBottom: '1.25rem' }}>
          <WriteBox
            prompt={v.write1Prompt}
            hint={v.write1Hint}
            value={value}
            onChange={setValue}
            onSubmit={session.next}
            submitLabel={t.submitWithTranscript}
            color={v.color}
            placeholder={t.writePlaceholder}
            assignment={{
              title: `${historia.title} — ${v.name}: primera respuesta`,
              language: `${LANGUAGE_LABELS[historia.lang]} o español, según la respuesta`,
              level: historia.level,
              prompt: `${v.write1Prompt}\n${v.write1Hint}`,
              objectives: ['Resumir con palabras propias lo que entendiste de la nota de voz'],
            }}
          />
        </div>
      </div>
    );
  }

  function renderTranscript(
    v: StoryVoice, n: string, partIdx: number,
    unknown: Set<string>, onToggleWord: (w: string) => void,
    value: string, setValue: (s: string) => void,
  ) {
    return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader n={n} part={`${t.partOf(partIdx, parts, t.listening)} · ${t.step3}`} title={t.listenAgainTranscript} color={v.color} />
        <div style={{ background: `${v.color}07`, border: `1px solid ${v.color}22`, borderRadius: 12, padding: '0.85rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.6 }}>
          📄 <strong style={{ color: 'var(--ink)' }}>{t.clickUnknown}</strong> — {v.transcriptHint}
        </div>
        {player(v)}
        <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${v.color}22`, borderRadius: 20, padding: '1.75rem', margin: '1.25rem 0' }}>
          <p style={{ margin: '0 0 1rem', fontSize: '0.72rem', fontWeight: 800, color: v.color, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t.transcript}</p>
          <ClickableText
            paragraphs={v.paragraphs}
            dict={historia.dict}
            unknown={unknown}
            onToggle={onToggleWord}
            {...textLabels}
          />
        </div>
        <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${v.color}22`, borderRadius: 16, padding: '1.5rem', marginBottom: '1.25rem' }}>
          <WriteBox
            prompt={v.write2Prompt}
            value={value}
            onChange={setValue}
            onSubmit={session.next}
            submitLabel={t.compareVersions}
            color={v.color}
            placeholder={t.writePlaceholder}
            assignment={{
              title: `${historia.title} — ${v.name}: resumen ampliado`,
              language: `${LANGUAGE_LABELS[historia.lang]} o español, según la respuesta`,
              level: historia.level,
              prompt: v.write2Prompt,
              sourceText: v.paragraphs.join('\n\n'),
              objectives: ['Reescribir el resumen con más detalle después de leer la transcripción'],
            }}
          />
        </div>
      </div>
    );
  }

  // ── INTRO ─────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    const outline = [
      { title: t.readNarrator, name: t.readNarratorSub, count: historia.narrator.questions.length, Icon: BookOpen },
      ...voices.map(v => ({ title: t.listenTo(v.name), name: v.role, count: v.questions.length, Icon: Headphones })),
      { title: t.overallTitle, name: t.bigPicture, count: historia.finalQuestions.length, Icon: ListChecks },
    ];
    return (
      <div className={styles.intro}>
        <p className="eyebrow"><span className="ink-line" />{historia.icon} {hubLabel} · {historia.level}</p>
        <h1>{historia.title}</h1>
        <p className={styles.lead}>{historia.intro}</p>
        <div className={styles.start}>
          <button type="button" className="btn" disabled={status === 'loading'}
            onClick={furthest ? () => session.review(furthest) : session.next}>
            {furthest === last ? t.results : furthest ? t.resume : t.begin}
          </button>
          {furthest ? (
            <button type="button" className={styles.reset} onClick={restart}><RotateCcw size={15} aria-hidden />{t.restart}</button>
          ) : status !== 'unavailable' && <span>{t.saveHint}</span>}
        </div>
        <div className={styles.outline}>
          <div className={styles.outlineTitle}><span>{t.structure}</span><span>{t.questions(totalQs)}</span></div>
          {outline.map(({ title, name, count, Icon }, i) => {
            const start = session.steps.findIndex(s => s.part === i + 1);
            const visited = start <= furthest;
            return (
              <button type="button" className={styles.row} key={title} disabled={!visited}
                onClick={() => session.review(start)}>
                <span className={styles.glyph}>{visited ? <Check size={18} aria-hidden /> : <Icon size={18} aria-hidden />}</span>
                <span className={styles.detail}><strong>{title}</strong><span>{name}</span></span>
                <span className={styles.count}>{t.questions(count)}</span>
              </button>
            );
          })}
        </div>
        {canRenderPdf(historia.lang) && (
          <div className="topic-download no-print" lang="es">
            <PdfDownloadButton
              color={historia.color}
              label="Descargar la historia en PDF"
              generate={async () => {
                const { generateStoryPdf } = await import('@/lib/pdf/generateStoryPdf');
                await generateStoryPdf(historia);
              }}
            />
            <span>El relato, las transcripciones, las preguntas y el solucionario.</span>
          </div>
        )}
      </div>
    );
  }

  // ── NARRADOR ──────────────────────────────────────────────────────────────
  if (phase === 'narrator') return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <SectionHeader n="01" part={t.partOf(1, parts, t.reading)} title={t.narrator} color={NARRATOR_COLOR} />

      <div style={{ background: 'var(--bg-1)', border: `1.5px solid ${NARRATOR_COLOR}33`, borderRadius: 20, padding: '2rem', marginBottom: '1rem' }}>
        <p style={{ margin: '0 0 1rem', fontSize: '0.68rem', fontWeight: 800, color: NARRATOR_COLOR, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{historia.title}</p>
        <ClickableText
          paragraphs={historia.narrator.paragraphs}
          dict={historia.dict}
          unknown={narratorUnknown}
          onToggle={w => session.toggle('narrator', w)}
          {...textLabels}
        />
      </div>

      <div style={{ background: 'rgba(107,114,128,0.06)', border: '1px solid rgba(107,114,128,0.2)', borderRadius: 12, padding: '0.85rem 1.1rem', marginBottom: '1.5rem', fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.6 }}>
        💡 <strong style={{ color: 'var(--ink)' }}>{t.tip}</strong> {historia.narrator.tip}
      </div>

      <button onClick={session.next} className="btn" style={{ fontSize: '0.95rem', padding: '0.9rem 1.75rem' }}>{t.readDone}</button>
    </div>
  );

  if (phase === 'narrator-quiz') return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <SectionHeader n="01" part={`${t.partOf(1, parts, t.reading)} · ${t.questionsLabel}`} title={t.narratorComprehension} color={NARRATOR_COLOR} />
      <QuizBlock questions={historia.narrator.questions} color={NARRATOR_COLOR} {...quiz} />
    </div>
  );

  // ── VOCES ─────────────────────────────────────────────────────────────────
  const i = session.steps[position].part - 2;
  const v = voices[i];
  if (v) {
    const n = String(i + 2).padStart(2, '0');
    const partIdx = i + 2;
    const step = phase.split('-')[1];
    const first = drafts[`${v.key}-write1`] ?? '';
    const second = drafts[`${v.key}-transcript`] ?? '';
    const unknown = new Set(words[v.key] ?? []);
    const write = (text: string) => session.write(phase, text);
    if (step === 'listen') return renderListen(v, n, partIdx);
    if (step === 'write1') return renderWrite1(v, n, partIdx, first, write);
    if (step === 'transcript') {
      return renderTranscript(v, n, partIdx, unknown, w => session.toggle(v.key, w), second, write);
    }
    if (step === 'compare') return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader n={n} part={`${t.partOf(partIdx, parts, t.listening)} · ${t.comparison}`} title={t.comparisonTitle} color={v.color} />
        <CompareView write1={first} write2={second} unknown={unknown} dict={historia.dict}
          color={v.color} labels={compareLabels} onContinue={session.next} />
      </div>
    );
    if (step === 'quiz') return (
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <SectionHeader n={n} part={`${t.partOf(partIdx, parts, t.listening)} · ${t.questionsLabel}`} title={t.comprehensionOf(v.name)} color={v.color} />
        <QuizBlock questions={v.questions} color={v.color} {...quiz} />
      </div>
    );
  }

  // ── FINAL ─────────────────────────────────────────────────────────────────
  if (phase === 'final-quiz') return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <SectionHeader n={String(parts).padStart(2, "0")} part={t.partOf(parts, parts, t.overall)} title={t.bigPicture} color={FINAL_COLOR} />
      {historia.finalIntro.map((p, i) => (
        <p key={i} style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>{p}</p>
      ))}
      <QuizBlock questions={historia.finalQuestions} color={FINAL_COLOR} {...quiz} />
    </div>
  );

  // ── RESULTADOS ────────────────────────────────────────────────────────────
  const sections = [
    { key: 'narrator', label: t.narrator, color: NARRATOR_COLOR, total: historia.narrator.questions.length },
    ...voices.map(v => ({ key: v.key, label: v.name, color: v.color, total: v.questions.length })),
    { key: 'final', label: t.overall, color: FINAL_COLOR, total: historia.finalQuestions.length },
  ];
  const allUnknown = Array.from(new Set([
    ...narratorUnknown,
    ...voices.flatMap(v => words[v.key] ?? []),
  ]));

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <p className="eyebrow" style={{ marginBottom: '0.5rem' }}><span className="ink-line" />{t.results}</p>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0 0 0.35rem', letterSpacing: '-0.03em' }}>{historia.title}</h2>
      <p style={{ color: 'var(--muted)', fontSize: '0.95rem', margin: '0 0 1.75rem' }}>{t.completedAll}</p>

      <div style={{ background: `linear-gradient(135deg, ${bandColor}11 0%, ${bandColor}06 100%)`, border: `2px solid ${bandColor}44`, borderRadius: 20, padding: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '3.5rem', fontWeight: 900, color: bandColor, lineHeight: 1 }}>{totalRight}<span style={{ fontSize: '1.5rem', color: 'var(--muted)' }}>/{totalQs}</span></div>
        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0.35rem 0' }}>{t.correctAnswers}</div>
        <div style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '1rem', fontWeight: 800, color: bandColor, background: `${bandColor}15`, border: `1.5px solid ${bandColor}44`, borderRadius: 10, padding: '0.4rem 1.1rem', fontFamily: 'var(--mono)' }}>{band}</div>
        <div style={{ marginTop: '1rem', height: 8, background: 'var(--line-soft)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${bandColor}, ${bandColor}cc)`, borderRadius: 4, transition: 'width 1s ease' }} />
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.35rem', fontFamily: 'var(--mono)' }}>{pct}%</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {sections.map(sec => {
          const s = scores[sec.key] ?? [];
          const right = s.filter(Boolean).length;
          const pctS = sec.total > 0 ? Math.round((right / sec.total) * 100) : 0;
          return (
            <div key={sec.key} style={{ background: 'var(--bg-1)', border: `1.5px solid ${sec.color}33`, borderRadius: 14, padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: sec.color }}>{right}<span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>/{sec.total}</span></div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: sec.color, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0.2rem 0 0.5rem' }}>{sec.label}</div>
              <div style={{ height: 4, background: 'var(--line-soft)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pctS}%`, background: sec.color, borderRadius: 2 }} />
              </div>
            </div>
          );
        })}
      </div>

      {allUnknown.length > 0 && (
        <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: 16, padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.72rem', fontWeight: 800, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>
            {t.vocabList(allUnknown.length)}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {allUnknown.map(w => (
              <span key={w} style={{ fontSize: '0.8rem', padding: '0.2rem 0.7rem', borderRadius: 20, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', color: '#d97706', fontFamily: 'var(--mono)', fontWeight: 600 }}>
                {w}{historia.dict[w] ? <span style={{ color: 'var(--muted)', fontWeight: 400 }}> → {historia.dict[w]}</span> : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ background: 'var(--bg-1)', border: '1px solid var(--line-soft)', borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem' }}>
        <p style={{ margin: '0 0 0.75rem', fontSize: '0.72rem', fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>{t.discussionPrompt}</p>
        <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.5 }}>{historia.discussion.question}</p>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.65 }}>{historia.discussion.note}</p>
      </div>

      <div style={{ background: 'rgba(15,61,140,0.05)', border: '1px solid rgba(15,61,140,0.15)', borderRadius: 16, padding: '1.5rem', marginBottom: '2rem' }}>
        <p style={{ margin: '0 0 0.85rem', fontSize: '0.72rem', fontWeight: 800, color: '#0f3d8c', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--mono)' }}>{t.keyLanguage}</p>
        {historia.keyLanguage.map(item => (
          <div key={item.phrase} style={{ display: 'flex', gap: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid rgba(15,61,140,0.1)', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f3d8c', fontFamily: 'var(--mono)', minWidth: 0 }}>{item.phrase}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{item.meaning}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          onClick={restart}
          className="btn" style={{ fontSize: '0.9rem' }}>
          {t.tryAgain}
        </button>
        <Link href={hubHref} className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>{t.backToSection}</Link>
      </div>
    </div>
  );
}
