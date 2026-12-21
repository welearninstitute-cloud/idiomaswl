'use client';

import { useSyncExternalStore } from 'react';
import { storyStorageKey } from './story-progress';
import styles from './HistoriasHub.module.css';

function subscribe(update: () => void) {
  window.addEventListener('storage', update);
  window.addEventListener('pageshow', update);
  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener('pageshow', update);
  };
}

// The catalogue only needs the status, never the answers or the notes.
export default function StoryProgressLabel({ lang, slug }: { lang: string; slug: string }) {
  const label = useSyncExternalStore(subscribe, () => {
    try {
      const raw = window.localStorage.getItem(storyStorageKey(lang, slug));
      if (raw) {
        const { furthest, last } = JSON.parse(raw);
        if (Number.isInteger(furthest) && furthest > 0 && furthest <= last)
          return furthest === last ? 'Completada' : 'Continuar';
      }
    } catch { /* No local storage available. */ }
    return '';
  }, () => '');
  return label ? <span className={styles.progress}>{label}</span> : null;
}
