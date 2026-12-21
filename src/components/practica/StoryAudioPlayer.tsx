import { useEffect, useEffectEvent, useRef, useState, type CSSProperties } from 'react';
import { Headphones, Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import styles from './StoryAudioPlayer.module.css';

type Props = {
  src: string;
  label: string;
  color: string;
  language: 'en' | 'es';
  initialTime: number;
  onTimeChange: (seconds: number) => void;
};

const copy = {
  en: {
    play: 'Play', pause: 'Pause', replay: 'Play again', back: 'Back 10 seconds',
    forward: 'Forward 10 seconds', seek: 'Audio position', of: 'of', speed: 'Playback speed',
    loading: 'Loading audio…', error: 'Could not play this voice note.', retry: 'Try again',
  },
  es: {
    play: 'Reproducir', pause: 'Pausar', replay: 'Volver a reproducir', back: 'Retroceder 10 segundos',
    forward: 'Avanzar 10 segundos', seek: 'Posición del audio', of: 'de', speed: 'Velocidad de reproducción',
    loading: 'Cargando audio…', error: 'No se pudo reproducir esta nota de voz.', retry: 'Reintentar',
  },
};

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

// StoryEngine monta un reproductor por fase. Así, la segunda escucha puede
// empezar desde cero sin perder el punto de la primera.
export default function StoryAudioPlayer({ src, label, color, language, initialTime, onTimeChange }: Props) {
  const t = copy[language];
  const ref = useRef<HTMLAudioElement>(null);
  const [position, setPosition] = useState(() => Number.isFinite(initialTime) ? Math.max(0, initialTime) : 0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const ready = useRef(false);
  const lastTime = useRef(position);

  function loadPosition(audio: HTMLAudioElement) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    setDuration(audio.duration);
    if (ready.current) return;
    ready.current = true;
    audio.playbackRate = rate;
    if (position > 0) audio.currentTime = Math.min(position, audio.duration);
  }

  function report(audio: HTMLAudioElement) {
    if (!ready.current || audio.error || lastTime.current === audio.currentTime) return;
    lastTime.current = audio.currentTime;
    setPosition(audio.currentTime);
    onTimeChange(audio.currentTime);
  }

  // Al navegar entre pasos, el último timeupdate puede llevar 250 ms de retraso.
  const saveLastTime = useEffectEvent((audio: HTMLAudioElement) => {
    if (ready.current && !audio.error && !audio.paused) onTimeChange(audio.currentTime);
  });

  useEffect(() => {
    const audio = ref.current!;
    const save = () => saveLastTime(audio);
    const onVisibility = () => { if (document.hidden) save(); };
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', save);
      document.removeEventListener('visibilitychange', onVisibility);
      save();
      audio.pause();
    };
  }, []);

  function seek(seconds: number) {
    const audio = ref.current;
    if (!audio || !duration) return;
    audio.currentTime = Math.max(0, Math.min(seconds, duration));
    report(audio);
  }

  function toggle() {
    const audio = ref.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (audio.ended || (duration && audio.currentTime >= duration)) seek(0);
    void audio.play().catch(error => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  function retry() {
    ready.current = false;
    setFailed(false);
    setPlaying(false);
    setWaiting(false);
    setDuration(0);
    ref.current?.load();
  }

  const finished = duration > 0 && position >= duration;
  const playLabel = playing ? t.pause : finished ? t.replay : t.play;
  const time = `${clock(position)} / ${duration ? clock(duration) : '–:––'}`;

  return (
    <div role="group" aria-label={label} className={styles.player} style={{ '--voice': color } as CSSProperties}>
      <audio
        ref={ref} src={src} preload="metadata"
        onLoadedMetadata={e => loadPosition(e.currentTarget)}
        onDurationChange={e => loadPosition(e.currentTarget)}
        onTimeUpdate={e => report(e.currentTarget)}
        onSeeked={e => report(e.currentTarget)}
        onPlay={() => setPlaying(true)}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onPause={e => { setPlaying(false); setWaiting(false); report(e.currentTarget); }}
        onEnded={e => { setPlaying(false); report(e.currentTarget); }}
        onError={() => setFailed(true)}
      />
      <div className={styles.header}>
        <span className={styles.label}><Headphones size={18} aria-hidden />{label}</span>
        {!failed && <span className={styles.time}>{waiting ? t.loading : time}</span>}
      </div>
      {failed ? (
        <div className={styles.error} role="alert">
          {t.error}
          <button type="button" onClick={retry}><RotateCcw size={16} aria-hidden />{t.retry}</button>
        </div>
      ) : (
        <div className={styles.controls}>
          <div className={styles.transport}>
            <button type="button" title={t.back} aria-label={t.back} disabled={!duration} onClick={() => seek((ref.current?.currentTime ?? position) - 10)}>
              <RotateCcw size={26} strokeWidth={1.6} aria-hidden /><span>10</span>
            </button>
            <button type="button" title={playLabel} aria-label={playLabel} className={styles.play} onClick={toggle}>
              {playing ? <Pause size={20} fill="currentColor" aria-hidden /> : <Play size={20} fill="currentColor" aria-hidden />}
            </button>
            <button type="button" title={t.forward} aria-label={t.forward} disabled={!duration} onClick={() => seek((ref.current?.currentTime ?? position) + 10)}>
              <RotateCw size={26} strokeWidth={1.6} aria-hidden /><span>10</span>
            </button>
          </div>
          <input
            type="range" aria-label={t.seek} className={styles.timeline}
            aria-valuetext={`${clock(position)} ${t.of} ${clock(duration)}`}
            min={0} max={Math.ceil(duration)} step={1} disabled={!duration}
            value={finished ? Math.ceil(duration) : Math.floor(position)}
            onKeyDown={e => {
              if (e.key !== 'Home' && e.key !== 'End') return;
              e.preventDefault();
              seek(e.key === 'Home' ? 0 : duration);
            }}
            onChange={e => seek(e.currentTarget.valueAsNumber)}
          />
          <select
            aria-label={t.speed} title={t.speed} value={rate}
            onChange={e => {
              const next = Number(e.currentTarget.value);
              setRate(next);
              if (ref.current) ref.current.playbackRate = next;
            }}
          >
            {[0.75, 0.9, 1, 1.25, 1.5].map(speed => <option key={speed} value={speed}>{speed}×</option>)}
          </select>
        </div>
      )}
    </div>
  );
}
