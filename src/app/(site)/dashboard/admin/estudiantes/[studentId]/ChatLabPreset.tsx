'use client';

import { useState } from 'react';

const template = {
  title: 'ChatLab · Misión de inglés',
  instructions: 'Completa una misión de ChatLab. Pulsa “Finish here & save” para descargar tu guía. Abre “Report for your teacher”, escribe el alias acordado y selecciona “Copy code”. Vuelve a Mis asignaciones, pega el código completo como única respuesta y entrega la tarea. Tu informe incluye las respuestas, errores y decisiones de tu partida actual.',
  resourceUrl: '/practica/ingles/historias/chatlab',
};

export function ChatLabPreset() {
  const [status, setStatus] = useState('');
  return (
    <div>
      <button type="button" onClick={event => {
        const form = event.currentTarget.form;
        if (!form) return;
        const fields = Object.entries(template).map(([name, value]) => ({
          input: form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement, value,
        }));
        if (fields.some(({input, value}) => input.value.trim() && input.value !== value)) {
          setStatus('Conservamos tu borrador. Vacía el título, las instrucciones y el enlace para usar la plantilla.');
          return;
        }
        for (const { input, value } of fields) input.value = value;
        setStatus('Plantilla lista. Puedes editar la misión antes de asignarla.');
        fields[0].input.focus();
      }}>Usar plantilla de ChatLab</button>
      <small role="status" style={{ display: 'block' }}>{status}</small>
    </div>
  );
}
