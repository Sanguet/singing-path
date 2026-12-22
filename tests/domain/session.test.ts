import { describe, expect, it } from 'vitest'
import {
  canCompleteSession,
  canStartSong,
  createSession,
  reduceSession,
} from '../../src/domain/session'

describe('session machine', () => {
  it('does not enter warmup when health has a stop signal', () => {
    const started = reduceSession(createSession('breath_stable', 'continuous'), {
      type: 'begin_health',
    })
    const blocked = reduceSession(started, {
      type: 'submit_health',
      flags: ['hoarseness'],
    })
    expect(blocked.status).toBe('stopped_health')
    expect(blocked.warmupCompleted).toBe(false)
  })

  it('cannot start the song without warmup', () => {
    let session = reduceSession(createSession('breath_stable', 'continuous'), {
      type: 'begin_health',
    })
    session = reduceSession(session, { type: 'submit_health', flags: [] })
    expect(canStartSong(session)).toBe(false)
    const skipped = reduceSession(session, { type: 'start_song' })
    expect(skipped.status).toBe('warmup')
  })

  it('cannot complete a session without the focus', () => {
    let session = reduceSession(createSession('breath_stable', 'continuous'), {
      type: 'begin_health',
    })
    session = reduceSession(session, { type: 'submit_health', flags: [] })
    session = reduceSession(session, { type: 'complete_warmup' })
    session = { ...session, songCompleted: true, status: 'closing' }
    expect(canCompleteSession(session)).toBe(false)
    const closed = reduceSession(session, {
      type: 'close',
      pain: false,
      hoarseness: false,
      effort: false,
      fatigue: false,
    })
    expect(closed.recordStatus).not.toBe('completed')
  })

  it('records a health stop without counting a completed session', () => {
    let session = reduceSession(createSession('pitch', 'continuous'), {
      type: 'begin_health',
    })
    session = reduceSession(session, { type: 'submit_health', flags: [] })
    session = reduceSession(session, { type: 'complete_warmup' })
    session = reduceSession(session, { type: 'start_focus' })
    session = reduceSession(session, { type: 'stop_health' })
    expect(session.status).toBe('stopped_health')
    expect(session.recordStatus).toBe('stopped_health')
    expect(canCompleteSession(session)).toBe(false)
  })
})
