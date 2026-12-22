const STEPS = [
  { path: '/aviso', label: 'Aviso' },
  { path: '/salud', label: 'Salud' },
  { path: '/inicio-honesto', label: 'Punto de partida' },
  { path: '/linea-de-base', label: 'Línea de base' },
  { path: '/rango', label: 'Rango' },
] as const

interface OnboardingProgressProps {
  pathname: string
}

export function OnboardingProgress({ pathname }: OnboardingProgressProps) {
  const currentIndex = STEPS.findIndex((step) => step.path === pathname)
  if (currentIndex < 0) return null

  return (
    <ol className="onboarding-steps" aria-label="Pasos del inicio">
      {STEPS.map((step, index) => (
        <li key={step.path} aria-current={index === currentIndex ? 'step' : undefined}>
          {index + 1}. {step.label}
        </li>
      ))}
    </ol>
  )
}
