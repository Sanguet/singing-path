export interface HealthSignal {
  id: string
  label: string
}

export const HEALTH_SIGNALS: HealthSignal[] = [
  { id: 'pain', label: 'Dolor' },
  { id: 'hoarseness', label: 'Ronquera' },
  { id: 'lost_highs', label: 'Pérdida de agudos' },
  { id: 'sudden_lower_voice', label: 'Voz más grave de golpe' },
  { id: 'irritated_throat', label: 'Garganta irritada' },
  { id: 'effort_speaking_or_singing', label: 'Esfuerzo al hablar o cantar' },
  { id: 'repeated_throat_clearing', label: 'Carraspeo repetido' },
  { id: 'tired_or_taken_voice', label: 'Voz tomada o cansada' },
]

const SIGNAL_IDS = new Set(HEALTH_SIGNALS.map((signal) => signal.id))

export function hasStopSignal(flags: string[]): boolean {
  return flags.some((flag) => SIGNAL_IDS.has(flag))
}

export function canStartWarmup(flags: string[]): boolean {
  return !hasStopSignal(flags)
}

export function canStartPractice(flags: string[]): boolean {
  return !hasStopSignal(flags)
}
