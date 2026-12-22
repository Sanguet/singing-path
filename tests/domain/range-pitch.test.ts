import { describe, expect, it } from 'vitest'
import { proposeMidiFromHz } from '../../src/domain/range'
import { hzFromMidi } from '../../src/audio/pitch'

describe('range pitch proposal', () => {
  it('proposes the nearest comfortable MIDI note from a detected pitch', () => {
    expect(proposeMidiFromHz(hzFromMidi(57))).toBe(57)
    expect(proposeMidiFromHz(hzFromMidi(64))).toBe(64)
  })

  it('returns null when there is no usable pitch', () => {
    expect(proposeMidiFromHz(null)).toBeNull()
  })
})
