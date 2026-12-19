'use client';

import { useState } from 'react';
import { CHATLAB_LANGUAGES, type ChatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';
import styles from './student-detail.module.css';

function template(language: ChatLabLanguage) {
  return {
    title: `ChatLab · Misión de ${language.label.toLowerCase()}`,
    instructions: `Completa una misión de ChatLab. Pulsa “${language.finish}” para descargar tu guía. Abre “${language.report}”, escribe el alias acordado y selecciona “${language.copy}”. Vuelve a Mis asignaciones, pega el código completo como única respuesta y entrega la tarea. Tu informe incluye las respuestas, errores y decisiones de tu partida actual.`,
    resourceUrl: language.practice,
  };
}

export function ChatLabPreset() {
  const [selected, setSelected] = useState<ChatLabLanguage>(CHATLAB_LANGUAGES[0]);
  const [status, setStatus] = useState('');

  function apply(form: HTMLFormElement | null, language: ChatLabLanguage, changing = false) {
    if (!form) return;
    const previous = template(selected);
    const next = template(language);
    const fields = (['title', 'instructions', 'resourceUrl'] as const).map(name => ({
      input: form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement, name,
    }));
    // An untouched template may switch language. Preserve every manual edit.
    if (changing && fields.every(({input}) => !input.value.trim())) {
      setStatus('');
      return;
    }
    if (fields.some(({input, name}) => input.value.trim() && input.value !== previous[name] && input.value !== next[name])) {
      setStatus('Conservamos tu borrador. Vacía el título, las instrucciones y el enlace para usar otra plantilla.');
      return;
    }
    for (const { input, name } of fields) input.value = next[name];
    setStatus(`Plantilla de ${language.label.toLowerCase()} lista. Puedes editar la misión antes de asignarla.`);
    if (!changing) fields[0].input.focus();
  }

  return (
    <div className={styles.chatLabPreset}>
      <label>
        <span>Idioma de ChatLab</span>
        <select value={selected.id} onChange={event => {
          const language = CHATLAB_LANGUAGES.find(item => item.id === event.currentTarget.value);
          if (!language) return;
          apply(event.currentTarget.form, language, true);
          setSelected(language);
        }}>
          {CHATLAB_LANGUAGES.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </label>
      <button type="button" onClick={event => apply(event.currentTarget.form, selected)}>Usar plantilla de ChatLab</button>
      <small role="status">{status}</small>
    </div>
  );
}
