import { midiFromHz } from '../audio/pitch'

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

export function proposeMidiFromHz(hz: number | null): number | null {
  if (hz == null || hz <= 0) return null
  const midi = Math.round(midiFromHz(hz))
  const low = BEGINNER_NOTE_CHOICES[0]
  const high = BEGINNER_NOTE_CHOICES[BEGINNER_NOTE_CHOICES.length - 1]
  if (midi < low || midi > high) return null
  return midi
}
