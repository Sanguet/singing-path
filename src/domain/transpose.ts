import { PRACTICE_MELODIES } from '../content/melodies'
import type { Melody } from './types'

export function melodySpan(melody: Melody): { low: number; high: number } {
  const midis = melody.notes.map((note) => note.midi)
  return { low: Math.min(...midis), high: Math.max(...midis) }
}

export function melodyFitsRange(melody: Melody, lowMidi: number, highMidi: number): boolean {
  return melody.notes.every((note) => note.midi >= lowMidi && note.midi <= highMidi)
}

function shiftMelody(melody: Melody, semitones: number): Melody {
  return {
    ...melody,
    notes: melody.notes.map((note) => ({ ...note, midi: note.midi + semitones })),
  }
}

export function transposeMelody(melody: Melody, lowMidi: number, highMidi: number): Melody {
  const span = melodySpan(melody)
  const rangeWidth = highMidi - lowMidi
  const melodyWidth = span.high - span.low

  let candidate = melody
  if (melodyWidth > rangeWidth) {
    candidate = PRACTICE_MELODIES.find((item) => item.id === 'melodia-estrecha') ?? melody
  }

  const candidateSpan = melodySpan(candidate)
  let shift = 0
  if (candidateSpan.low < lowMidi) shift = lowMidi - candidateSpan.low
  if (candidateSpan.high + shift > highMidi) shift = highMidi - candidateSpan.high
  const transposed = shiftMelody(candidate, shift)
  if (melodyFitsRange(transposed, lowMidi, highMidi)) return transposed

  const narrow = PRACTICE_MELODIES.find((item) => item.id === 'melodia-estrecha') ?? candidate
  const narrowSpan = melodySpan(narrow)
  let narrowShift = 0
  if (narrowSpan.low < lowMidi) narrowShift = lowMidi - narrowSpan.low
  if (narrowSpan.high + narrowShift > highMidi) narrowShift = highMidi - narrowSpan.high
  return shiftMelody(narrow, narrowShift)
}
