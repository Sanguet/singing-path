import { describe, expect, it } from 'vitest'
import {
  PHASE_ORDER,
  confirmPhaseAdvance,
  nextPhaseId,
  proposePhaseAdvance,
} from '../../src/domain/phases'
import type { SessionRecord } from '../../src/domain/types'

function completed(phaseId: SessionRecord['phaseId'], id: string): SessionRecord {
  return {
    id,
    startedAt: '2026-12-01T10:00:00.000Z',
    endedAt: '2026-12-01T10:20:00.000Z',
    phaseId,
    status: 'completed',
    healthFlags: [],
    warmupCompleted: true,
    focusCompleted: true,
    songCompleted: true,
    feedbackMode: 'continuous',
  }
}

describe('phases', () => {
  it('starts a new person on breath and stable onset', () => {
    expect(PHASE_ORDER[0]).toBe('breath_stable')
  })

  it('proposes advance after 4 completed sessions if the last was not a health stop', () => {
    const sessions = [1, 2, 3, 4].map((n) => completed('breath_stable', String(n)))
    expect(proposePhaseAdvance('breath_stable', sessions)).toBe(true)
  })

  it('does not change phase until the person confirms', () => {
    const sessions = [1, 2, 3, 4].map((n) => completed('breath_stable', String(n)))
    expect(proposePhaseAdvance('breath_stable', sessions)).toBe(true)
    expect(confirmPhaseAdvance('breath_stable', false)).toBe('breath_stable')
    expect(confirmPhaseAdvance('breath_stable', true)).toBe('pitch')
  })

  it('does not propose advance if the last session stopped for health', () => {
    const sessions = [
      completed('breath_stable', '1'),
      completed('breath_stable', '2'),
      completed('breath_stable', '3'),
      completed('breath_stable', '4'),
      {
        ...completed('breath_stable', '5'),
        status: 'stopped_health' as const,
        songCompleted: false,
      },
    ]
    expect(proposePhaseAdvance('breath_stable', sessions)).toBe(false)
  })

  it('advances only to the next phase in order', () => {
    expect(nextPhaseId('breath_stable')).toBe('pitch')
    expect(nextPhaseId('pitch')).toBe('resonance_registers')
    expect(nextPhaseId('resonance_registers')).toBe('passaggio')
    expect(nextPhaseId('passaggio')).toBe(null)
  })
})
