import { describe, expect, it } from 'vitest'
import { detectPitchHz, summarizePitch } from '../../src/audio/pitch'

function sineBuffer(freq: number, sampleRate: number, seconds: number): Float32Array {
  const length = Math.floor(sampleRate * seconds)
  const buffer = new Float32Array(length)
  for (let i = 0; i < length; i += 1) {
    buffer[i] = Math.sin((2 * Math.PI * freq * i) / sampleRate)
  }
  return buffer
}

describe('pitch detector', () => {
  const sampleRate = 44100

  it('marks silence as unusable', () => {
    const silence = new Float32Array(sampleRate)
    expect(detectPitchHz(silence, sampleRate)).toBeNull()
    const summary = summarizePitch(
      [{ hz: detectPitchHz(silence, sampleRate), durationMs: 1000 }],
      60,
    )
    expect(summary.unusable).toBe(true)
  })

  it('detects a stable sine near A4', () => {
    const buffer = sineBuffer(440, sampleRate, 0.1)
    const hz = detectPitchHz(buffer, sampleRate)
    expect(hz).not.toBeNull()
    expect(Math.abs((hz ?? 0) - 440)).toBeLessThan(8)
  })

  it('treats a sine one semitone away as off target', () => {
    const c4 = 261.6256
    const cSharp4 = c4 * 2 ** (1 / 12)
    const buffer = sineBuffer(cSharp4, sampleRate, 0.1)
    const hz = detectPitchHz(buffer, sampleRate)
    expect(hz).not.toBeNull()
    const summary = summarizePitch([{ hz, durationMs: 1200 }], 60)
    expect(summary.unusable).toBe(false)
    expect(summary.onTargetMs).toBe(0)
  })

  it('does not treat noise as a usable sung note', () => {
    const noise = new Float32Array(4096)
    for (let i = 0; i < noise.length; i += 1) noise[i] = Math.random() * 2 - 1
    const hz = detectPitchHz(noise, sampleRate)
    expect(hz).toBeNull()
  })
})
