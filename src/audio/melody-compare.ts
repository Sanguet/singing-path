import { USABLE_VOICED_MS } from '../domain/feedback'
import type { Melody } from '../domain/types'
import { detectPitchHz, pitchClosenessLabel } from './pitch'

export const BASELINE_BPM = 80

export type NoteClosenessLabel =
  | 'cerca de la nota'
  | 'por encima'
  | 'por debajo'
  | 'sin tono usable'

export interface MelodyNoteComparison {
  index: number
  targetMidi: number
  label: NoteClosenessLabel
}

export interface MelodyComparison {
  unusable: boolean
  voicedMs: number
  onTargetMs: number
  notes: MelodyNoteComparison[]
}

function noteWindow(
  buffer: Float32Array,
  sampleRate: number,
  startSec: number,
  durationSec: number,
): Float32Array {
  const start = Math.max(0, Math.floor((startSec + durationSec * 0.25) * sampleRate))
  const end = Math.min(buffer.length, Math.floor((startSec + durationSec * 0.75) * sampleRate))
  if (end <= start) return new Float32Array()
  return buffer.subarray(start, end)
}

export function compareSungNotesToMelody(
  buffer: Float32Array,
  sampleRate: number,
  melody: Melody,
  bpm = BASELINE_BPM,
): MelodyComparison {
  const beatSeconds = 60 / bpm
  let cursorSec = 0
  let voicedMs = 0
  let onTargetMs = 0
  const notes: MelodyNoteComparison[] = []

  for (let index = 0; index < melody.notes.length; index += 1) {
    const note = melody.notes[index]
    const durationSec = note.beats * beatSeconds
    const window = noteWindow(buffer, sampleRate, cursorSec, durationSec)
    const hz = window.length > 0 ? detectPitchHz(window, sampleRate) : null
    const label = pitchClosenessLabel(hz, note.midi)
    const durationMs = durationSec * 1000
    if (hz != null) {
      voicedMs += durationMs
      if (label === 'cerca de la nota') onTargetMs += durationMs
    }
    notes.push({ index, targetMidi: note.midi, label })
    cursorSec += durationSec
  }

  const unusable = voicedMs < USABLE_VOICED_MS
  if (!unusable) return { unusable, voicedMs, onTargetMs, notes }

  return {
    unusable: true,
    voicedMs,
    onTargetMs: 0,
    notes: notes.map((note) => ({ ...note, label: 'sin tono usable' })),
  }
}
