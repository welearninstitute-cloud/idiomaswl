// ─── Hub de Historias ─────────────────────────────────────────────────────────
// La misma página para los ocho idiomas: lista las historias del idioma y marca
// cuáles ya tienen audio y cuáles están todavía en grabación. Es un componente
// de servidor: no hay estado, solo enlaces.
//
// Cada historia trae su propio color en los datos (`h.color`) y se respeta: aquí
// el color identifica la historia, como la portada identifica un libro, no una
// destreza. Lo que se unifica es la geometría —filete, radio, chapa—, que es lo
// que hacía que esta página pareciera de otro sitio.

import Link from 'next/link';
import StoryProgressLabel from './StoryProgressLabel';
import { getChatLabCard } from '@/data/practica/chatlab';
import type { HistoriaLang } from '@/data/practica/historias/types';
import { hasAudio, storyAudioLabel, totalQuestions } from '@/data/practica/historias/types';
import { HISTORIA_LANGS, getHistorias } from '@/data/practica/historias';
import lh from './LanguageHub.module.css';
import s from './HistoriasHub.module.css';

const CRUCES = [
  'Lectura', 'Escucha', 'Vocabulario en contexto',
  'Inferencia', 'Tono y registro', 'Pensamiento crítico',
];

export default function HistoriasHub({ lang }: { lang: HistoriaLang }) {
  const meta = HISTORIA_LANGS[lang];
  const chatLabCard = getChatLabCard(lang);
  const historias = getHistorias(lang);
  const base = `/practica/${lang}`;

  return (
    <div
      className="wlp-page wl-stories-hub"
      style={{ '--wlp-accent': meta.color } as React.CSSProperties}
    >
      <div className="wlp-shell">
        <nav className="wlp-breadcrumb" aria-label="Migas de pan">
          <Link href="/practica">Práctica</Link>
          <span aria-hidden="true">/</span>
          <Link href={base}>{meta.flag} {meta.label}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Historias</span>
        </nav>

        <header className="wlp-hero wlp-hero--compact">
          <p className="wlp-eyebrow">{meta.flag} {meta.hubTitle}</p>
          <h1>Historias</h1>
          <p className="wlp-hero-lead">
            Cada personaje cuenta lo que pasó a su manera. Lee el relato y escucha las notas
            de voz. ¿En qué coinciden? ¿Qué se guarda cada uno? Decide a quién le das la razón.
          </p>
        </header>

        <ul className={s.tags}>
          {CRUCES.map((t) => <li key={t} className={s.tag}>{t}</li>)}
        </ul>

        <ul className={lh.list}>
          {chatLabCard && (
            <li>
              <Link
                href={chatLabCard.href}
                className="wlp-card wlp-card--path"
                style={{ '--wlp-accent': 'var(--wlp-accent-escucha, #176b87)' } as React.CSSProperties}
              >
                <div className={lh.row}>
                  <span className={lh.badge} style={{ minWidth: '4em' }} aria-hidden="true">B1–B2</span>
                  <div className={lh.body}>
                    <div className={lh.titleRow}>
                      <span className={lh.name}>{chatLabCard.name}</span>
                    </div>
                    <p className={lh.desc}>{chatLabCard.desc}</p>
                    <p className={lh.count}>{chatLabCard.count}</p>
                  </div>
                  <span className={lh.arrow} aria-hidden="true">→</span>
                </div>
              </Link>
            </li>
          )}
          {historias.map((h) => {
            const ready = hasAudio(h);
            const audios = storyAudioLabel([h]);
            return (
              <li key={h.slug}>
                <Link
                  href={`${base}/historias/${h.slug}`}
                  className="wlp-card wlp-card--path"
                  style={{ '--wlp-accent': h.color } as React.CSSProperties}
                >
                  <div className={lh.row}>
                    <span className={lh.badge} aria-hidden="true">{h.level}</span>
                    <div className={lh.body}>
                      {/* El nivel lo dice ya la chapa de la izquierda. Antes ahí iba el
                          emoji de la historia, así que la etiqueta de nivel no repetía;
                          ahora sí, y sobra. */}
                      <div className={lh.titleRow}>
                        <span className={lh.name}>{h.title}</span>
                        <StoryProgressLabel lang={lang} slug={h.slug} />
                        {ready ? null : <span className={s.pending}>AUDIO EN GRABACIÓN</span>}
                      </div>
                      <p className={lh.desc}>{h.tagline}</p>
                      <p className={lh.count}>
                        {audios && `${audios} · `}
                        {totalQuestions(h)} preguntas · transcripción interactiva
                      </p>
                    </div>
                    <span className={lh.arrow} aria-hidden="true">→</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {!historias.every(hasAudio) && (
          <p className={s.note}>
            Puedes completar las historias marcadas como <strong>audio en grabación</strong> con
            la transcripción interactiva y las preguntas. Los audios aparecerán en esta misma
            página cuando estén listos.
          </p>
        )}

        <div className={s.back}>
          <Link href={base} className="wlp-btn wlp-btn--secondary">← {meta.flag} {meta.label}</Link>
        </div>
      </div>
    </div>
  );
}
