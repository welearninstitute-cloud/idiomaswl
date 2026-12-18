'use client'

import { isChatLabCode } from '@/lib/student-dashboard/chatlab-code'
import { useState } from 'react'
import { WritingFeedbackReview } from '@/components/writing/WritingFeedbackReview'

export function StudentAssignmentWritingField({ title, instructions }: { title: string; instructions: string }) {
  const [text, setText] = useState('')
  const code = text.trim()
  const chatLab = code.startsWith('CL1.')
  const assignment = {
    title,
    language: 'Inferir del borrador y de la consigna',
    level: 'No especificado; adaptar la complejidad a la respuesta',
    prompt: `${title}\n\n${instructions}`.trim(),
    objectives: ['Cumplir la consigna y comunicar las ideas con claridad'],
    focus: ['Gramática y vocabulario adecuados al texto'],
  }

  return <>
    <textarea
      aria-label={`Respuesta para ${title}`}
      name="submissionText"
      rows={4}
      spellCheck={chatLab ? false : undefined}
      maxLength={12_000}
      placeholder="Escribe aquí tu respuesta, observaciones o el texto solicitado"
      value={text}
      onChange={(event) => setText(event.target.value)}
    />
    {chatLab ? (
      <p role="status">{isChatLabCode(code)
        ? 'Código de ChatLab detectado. Al entregar la tarea compartirás el informe como parte de tu respuesta.'
        : 'Revisa el código de ChatLab. Pégalo completo, sin añadir otros mensajes.'}</p>
    ) : <WritingFeedbackReview text={text} assignment={assignment} />}
  </>
}
