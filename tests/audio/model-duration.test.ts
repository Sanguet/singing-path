import { describe, expect, it } from 'vitest'
import { melodyDurationMs } from '../../src/audio/model'
import type { Melody } from '../../src/domain/types'

const melody: Melody = {
  id: 'linea-base',
  name: 'Línea de base',
  notes: [
    { midi: 60, beats: 1 },
    { midi: 62, beats: 1 },
    { midi: 64, beats: 1 },
    { midi: 62, beats: 1 },
    { midi: 60, beats: 2 },
  ],
}

describe('melody duration', () => {
  it('matches the silent take length used while recording', () => {
    expect(melodyDurationMs(melody, 80)).toBe(4500)
  })
})
