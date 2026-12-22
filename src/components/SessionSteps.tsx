import { TODAY_SEQUENCE } from '../content/copy'

interface SessionStepsProps {
  current: (typeof TODAY_SEQUENCE)[number]
}

export function SessionSteps({ current }: SessionStepsProps) {
  return (
    <ol className="session-steps" aria-label="Orden de la sesión">
      {TODAY_SEQUENCE.map((step) => (
        <li key={step} aria-current={step === current ? 'step' : undefined}>
          {step}
        </li>
      ))}
    </ol>
  )
}
