import { DECISION_RULES, REQUIREMENTS, TERMS } from '@/lib/becas/program'
import s from './becas.module.css'

// One set of terms for the standalone page and both steps of the application.
export default function DecisionRules({ dates, standalone = false }: { dates: string; standalone?: boolean }) {
  const Heading = standalone ? 'h2' : 'h3'
  return (
    <div className={s.copy}>
      {dates && <p>{dates}</p>}
      <Heading>Requisitos</Heading>
      {REQUIREMENTS.map(([title, body]) => (
        <p key={title}>
          <strong>{title}.</strong> {body}
        </p>
      ))}
      <Heading>Cobertura y continuidad</Heading>
      {TERMS.map((term) => (
        <p key={term}>{term}</p>
      ))}
      <div className={s.ruleList} id="permanencia">
        {DECISION_RULES.map(([title, body]) => (
          <section key={title} id={title === 'Asistencia para continuar' ? 'evaluacion' : undefined}>
            <Heading>{title}</Heading>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
