import { canStartWarmup } from './health'
import type { FeedbackMode, PhaseId, SessionState } from './types'

export function createSession(phaseId: PhaseId, feedbackMode: FeedbackMode): SessionState {
  return {
    id: crypto.randomUUID(),
    startedAt: new Date().toISOString(),
    phaseId,
    feedbackMode,
    status: 'idle',
    healthFlags: [],
    warmupCompleted: false,
    focusCompleted: false,
    songCompleted: false,
    recordStatus: null,
  }
}

export function canStartSong(session: SessionState): boolean {
  return session.status === 'focus' && session.warmupCompleted && session.focusCompleted
}

export function canCompleteSession(session: SessionState): boolean {
  return (
    session.status !== 'stopped_health' &&
    session.warmupCompleted &&
    session.focusCompleted &&
    session.songCompleted
  )
}

export type SessionAction =
  | { type: 'begin_health' }
  | { type: 'submit_health'; flags: string[] }
  | { type: 'complete_warmup' }
  | { type: 'start_focus' }
  | { type: 'complete_focus' }
  | { type: 'start_song' }
  | { type: 'complete_song' }
  | {
      type: 'close'
      pain: boolean
      hoarseness: boolean
      effort: boolean
      fatigue: boolean
    }
  | { type: 'stop_health' }
  | { type: 'abandon' }

export function reduceSession(session: SessionState, action: SessionAction): SessionState {
  if (session.status === 'stopped_health') return session

  switch (action.type) {
    case 'begin_health':
      if (session.status !== 'idle') return session
      return { ...session, status: 'health' }
    case 'submit_health': {
      if (session.status !== 'health') return session
      if (!canStartWarmup(action.flags)) {
        return {
          ...session,
          healthFlags: action.flags,
          status: 'stopped_health',
          recordStatus: 'stopped_health',
        }
      }
      return { ...session, healthFlags: [], status: 'warmup' }
    }
    case 'complete_warmup':
      if (session.status !== 'warmup') return session
      return { ...session, warmupCompleted: true, status: 'focus' }
    case 'start_focus':
      if (session.status !== 'focus' || !session.warmupCompleted) return session
      return session
    case 'complete_focus':
      if (session.status !== 'focus' || !session.warmupCompleted) return session
      return { ...session, focusCompleted: true }
    case 'start_song':
      if (!canStartSong(session)) return session
      return { ...session, status: 'song' }
    case 'complete_song':
      if ((session.status !== 'song' && session.status !== 'focus') || !session.focusCompleted) {
        return session
      }
      return { ...session, songCompleted: true, status: 'closing' }
    case 'close': {
      if (session.status !== 'closing') return session
      if (action.pain || action.hoarseness) {
        return {
          ...session,
          status: 'stopped_health',
          recordStatus: 'stopped_health',
        }
      }
      if (!canCompleteSession(session)) return session
      return { ...session, status: 'idle', recordStatus: 'completed' }
    }
    case 'stop_health':
      if (
        session.status === 'health' ||
        session.status === 'warmup' ||
        session.status === 'focus' ||
        session.status === 'song' ||
        session.status === 'closing'
      ) {
        return { ...session, status: 'stopped_health', recordStatus: 'stopped_health' }
      }
      return session
    case 'abandon':
      return { ...session, status: 'idle', recordStatus: 'abandoned' }
    default:
      return session
  }
}
