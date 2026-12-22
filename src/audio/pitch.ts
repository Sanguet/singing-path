import { USABLE_VOICED_MS } from '../domain/feedback'
import type { PitchSummary } from '../domain/types'

const MIN_HZ = 70
const MAX_HZ = 1000
const RMS_THRESHOLD = 0.01
const CORRELATION_THRESHOLD = 0.6

export function midiFromHz(hz: number): number {
  return 69 + 12 * Math.log2(hz / 440)
}

export function hzFromMidi(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12)
}

function rms(buffer: Float32Array): number {
  let sum = 0
  for (let i = 0; i < buffer.length; i += 1) sum += buffer[i] * buffer[i]
  return Math.sqrt(sum / buffer.length)
}

export function detectPitchHz(buffer: Float32Array, sampleRate: number): number | null {
  if (buffer.length < 32) return null
  if (rms(buffer) < RMS_THRESHOLD) return null

  const minLag = Math.floor(sampleRate / MAX_HZ)
  const maxLag = Math.min(Math.floor(sampleRate / MIN_HZ), buffer.length - 2)
  if (maxLag <= minLag) return null

  const correlations: number[] = []
  for (let lag = minLag; lag <= maxLag; lag += 1) {
    let correlation = 0
    let energyA = 0
    let energyB = 0
    const limit = buffer.length - lag
    for (let i = 0; i < limit; i += 1) {
      correlation += buffer[i] * buffer[i + lag]
      energyA += buffer[i] * buffer[i]
      energyB += buffer[i + lag] * buffer[i + lag]
    }
    const denom = Math.sqrt(energyA * energyB)
    correlations.push(denom === 0 ? 0 : correlation / denom)
  }

  let bestLag = -1
  let bestCorrelation = 0
  for (let i = 1; i < correlations.length - 1; i += 1) {
    const value = correlations[i]
    if (
      value >= CORRELATION_THRESHOLD &&
      value >= correlations[i - 1] &&
      value >= correlations[i + 1]
    ) {
      bestLag = minLag + i
      bestCorrelation = value
      break
    }
  }

  if (bestLag < 0 || bestCorrelation < CORRELATION_THRESHOLD) return null
  return sampleRate / bestLag
}

export interface PitchSample {
  hz: number | null
  durationMs: number
}

export function summarizePitch(samples: PitchSample[], targetMidi: number): PitchSummary {
  let voicedMs = 0
  let onTargetMs = 0
  for (const sample of samples) {
    if (sample.hz == null) continue
    voicedMs += sample.durationMs
    const midi = midiFromHz(sample.hz)
    if (Math.abs(midi - targetMidi) <= 1) onTargetMs += sample.durationMs
  }
  return {
    voicedMs,
    onTargetMs,
    unusable: voicedMs < USABLE_VOICED_MS,
  }
}

export function pitchClosenessLabel(
  hz: number | null,
  targetMidi: number,
): 'cerca de la nota' | 'por encima' | 'por debajo' | 'sin tono usable' {
  if (hz == null) return 'sin tono usable'
  const midi = midiFromHz(hz)
  const delta = midi - targetMidi
  if (Math.abs(delta) <= 0.5) return 'cerca de la nota'
  return delta > 0 ? 'por encima' : 'por debajo'
}
