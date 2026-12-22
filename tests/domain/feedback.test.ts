import { describe, expect, it } from 'vitest'
import {
  hasBasicPrecision,
  proposeFeedbackStep,
  showLivePitch,
} from '../../src/domain/feedback'
import type { PitchAttemptRecord, SessionRecord } from '../../src/domain/types'

function session(id: string): SessionRecord {
  return {
    id,
    startedAt: '2026-12-01T10:00:00.000Z',
    endedAt: '2026-12-01T10:20:00.000Z',
    phaseId: 'pitch',
    status: 'completed',
    healthFlags: [],
    warmupCompleted: true,
    focusCompleted: true,
    songCompleted: true,
    feedbackMode: 'continuous',
  }
}

function attempt(
  sessionId: string,
  onTargetMs: number,
  voicedMs: number,
): PitchAttemptRecord {
  return {
    id: `${sessionId}-a`,
    sessionId,
    createdAt: '2026-12-01T10:10:00.000Z',
    targetMidi: 60,
    summary: {
      voicedMs,
      onTargetMs,
      unusable: voicedMs < 1000,
    },
  }
}

describe('feedback', () => {
  it('shows live pitch in continuous mode and hides it in end mode', () => {
    expect(showLivePitch('continuous', 0.2)).toBe(true)
    expect(showLivePitch('end', 0.2)).toBe(false)
    expect(showLivePitch('reduced', 0.2)).toBe(true)
    expect(showLivePitch('reduced', 0.8)).toBe(false)
  })

  it('proposes leaving continuous when 70% of voiced time is on target', () => {
    const sessions = [session('1'), session('2'), session('3')]
    const attempts = [
      attempt('1', 800, 1000),
      attempt('2', 700, 1000),
      attempt('3', 700, 1000),
    ]
    expect(hasBasicPrecision(sessions, attempts)).toBe(true)
    expect(proposeFeedbackStep('continuous', sessions, attempts)).toBe('reduced')
  })

  it('does not propose a step below the 70% rule', () => {
    const sessions = [session('1'), session('2'), session('3')]
    const attempts = [
      attempt('1', 600, 1000),
      attempt('2', 600, 1000),
      attempt('3', 600, 1000),
    ]
    expect(hasBasicPrecision(sessions, attempts)).toBe(false)
    expect(proposeFeedbackStep('continuous', sessions, attempts)).toBe(null)
  })

  it('proposes end after reduced when precision holds', () => {
    const sessions = [session('1'), session('2'), session('3')]
    const attempts = [
      attempt('1', 800, 1000),
      attempt('2', 800, 1000),
      attempt('3', 800, 1000),
    ]
    expect(proposeFeedbackStep('reduced', sessions, attempts)).toBe('end')
  })
})
