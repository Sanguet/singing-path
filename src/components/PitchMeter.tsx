import { pitchClosenessLabel } from '../audio/pitch'

interface PitchMeterProps {
  hz: number | null
  targetMidi: number
}

export function PitchMeter({ hz, targetMidi }: PitchMeterProps) {
  const label = pitchClosenessLabel(hz, targetMidi)
  return (
    <p className="pitch-meter" role="status">
      Indicador de tono: {label}. Es una ayuda, no una nota de examen.
    </p>
  )
}
