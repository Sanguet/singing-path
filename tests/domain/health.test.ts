import { describe, expect, it } from 'vitest'
import {
  HEALTH_SIGNALS,
  canStartPractice,
  canStartWarmup,
} from '../../src/domain/health'

describe('health', () => {
  it('lists the eight stop signals from RF-07', () => {
    expect(HEALTH_SIGNALS.map((signal) => signal.id)).toEqual([
      'pain',
      'hoarseness',
      'lost_highs',
      'sudden_lower_voice',
      'irritated_throat',
      'effort_speaking_or_singing',
      'repeated_throat_clearing',
      'tired_or_taken_voice',
    ])
  })

  it('blocks warmup when pain is marked', () => {
    expect(canStartWarmup(['pain'])).toBe(false)
    expect(canStartPractice(['pain'])).toBe(false)
  })

  it('allows practice when no stop signal is marked', () => {
    expect(canStartWarmup([])).toBe(true)
    expect(canStartPractice([])).toBe(true)
  })
})
