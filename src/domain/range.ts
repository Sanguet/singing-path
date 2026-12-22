export const CONSERVATIVE_RANGE = { lowMidi: 57, highMidi: 64 }

export const BEGINNER_NOTE_CHOICES = [53, 55, 57, 59, 60, 62, 64, 65, 67]

export function skippedRange(): {
  rangeLowMidi: number
  rangeHighMidi: number
  rangeMeasured: boolean
} {
  return {
    rangeLowMidi: CONSERVATIVE_RANGE.lowMidi,
    rangeHighMidi: CONSERVATIVE_RANGE.highMidi,
    rangeMeasured: false,
  }
}

export function measuredRange(lowMidi: number, highMidi: number): {
  rangeLowMidi: number
  rangeHighMidi: number
  rangeMeasured: boolean
} | null {
  if (lowMidi >= highMidi) return null
  return { rangeLowMidi: lowMidi, rangeHighMidi: highMidi, rangeMeasured: true }
}
