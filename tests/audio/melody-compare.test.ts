import { describe, expect, it } from 'vitest'
import { compareSungNotesToMelody } from '../../src/audio/melody-compare'
import { hzFromMidi } from '../../src/audio/pitch'
import type { Melody } from '../../src/domain/types'

const melody: Melody = {
  id: 'linea-base',
  name: 'Línea de base',
  notes: [
    { midi: 60, beats: 1 },
    { midi: 62, beats: 1 },
  ],
}

function toneThenTone(
  firstMidi: number,
  secondMidi: number,
  sampleRate: number,
  secondsEach: number,
): Float32Array {
  const length = Math.floor(sampleRate * secondsEach * 2)
  const buffer = new Float32Array(length)
  const split = Math.floor(sampleRate * secondsEach)
  for (let i = 0; i < length; i += 1) {
    const midi = i < split ? firstMidi : secondMidi
    buffer[i] = Math.sin((2 * Math.PI * hzFromMidi(midi) * i) / sampleRate)
  }
  return buffer
}

describe('baseline melody comparison', () => {
  const sampleRate = 44100
  const bpm = 80
  const secondsPerBeat = 60 / bpm

  it('reports closeness per note without calling it a grade', () => {
    const buffer = toneThenTone(60, 64, sampleRate, secondsPerBeat)
    const result = compareSungNotesToMelody(buffer, sampleRate, melody, bpm)
    expect(result.unusable).toBe(false)
    expect(result.notes).toHaveLength(2)
    expect(result.notes[0]?.label).toBe('cerca de la nota')
    expect(result.notes[1]?.label).toBe('por encima')
    expect(JSON.stringify(result)).not.toMatch(/nota de canto|ya sabes cantar|diagnóstico/)
  })

  it('says there is no usable pitch and does not invent a result', () => {
    const silence = new Float32Array(Math.floor(sampleRate * secondsPerBeat * 2))
    const result = compareSungNotesToMelody(silence, sampleRate, melody, bpm)
    expect(result.unusable).toBe(true)
    expect(result.notes.every((note) => note.label === 'sin tono usable')).toBe(true)
  })

  it('marks a lower sung note as far below the melody note', () => {
    const buffer = toneThenTone(60, 60, sampleRate, secondsPerBeat)
    const result = compareSungNotesToMelody(buffer, sampleRate, melody, bpm)
    expect(result.unusable).toBe(false)
    expect(result.notes[1]?.label).toBe('por debajo')
  })
})
