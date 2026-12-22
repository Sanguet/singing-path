import { describe, expect, it } from 'vitest'
import { CONSERVATIVE_RANGE, skippedRange } from '../../src/domain/range'
import { melodyFitsRange, transposeMelody } from '../../src/domain/transpose'
import { PRACTICE_MELODIES } from '../../src/content/melodies'

describe('range and transposition', () => {
  it('uses a narrow middle range when the range was not measured', () => {
    expect(CONSERVATIVE_RANGE).toEqual({ lowMidi: 57, highMidi: 64 })
    expect(skippedRange()).toEqual({
      rangeLowMidi: 57,
      rangeHighMidi: 64,
      rangeMeasured: false,
    })
  })

  it('keeps a transposed melody inside the range in use', () => {
    const melody = PRACTICE_MELODIES[0]
    const transposed = transposeMelody(melody, 57, 64)
    expect(melodyFitsRange(transposed, 57, 64)).toBe(true)
    for (const note of transposed.notes) {
      expect(note.midi).toBeGreaterThanOrEqual(57)
      expect(note.midi).toBeLessThanOrEqual(64)
    }
  })
})
