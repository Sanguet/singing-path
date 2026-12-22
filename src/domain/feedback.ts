import type {
  FeedbackMode,
  PitchAttemptRecord,
  SessionRecord,
} from './types'

export const BASIC_PRECISION_RATIO = 0.7
export const USABLE_VOICED_MS = 1000

export function showLivePitch(mode: FeedbackMode, progress: number): boolean {
  if (mode === 'continuous') return true
  if (mode === 'end') return false
  return progress < 0.5
}

export function usableAttemptsForSessions(
  sessions: SessionRecord[],
  attempts: PitchAttemptRecord[],
): PitchAttemptRecord[] {
  const completed = sessions
    .filter((session) => session.status === 'completed')
    .sort((a, b) => a.endedAt.localeCompare(b.endedAt))

  const withMeasurement = completed.filter((session) =>
    attempts.some(
      (attempt) => attempt.sessionId === session.id && !attempt.summary.unusable,
    ),
  )
  const lastThree = withMeasurement.slice(-3)
  const ids = new Set(lastThree.map((session) => session.id))
  return attempts.filter(
    (attempt) => ids.has(attempt.sessionId) && !attempt.summary.unusable,
  )
}

export function hasBasicPrecision(
  sessions: SessionRecord[],
  attempts: PitchAttemptRecord[],
): boolean {
  const usable = usableAttemptsForSessions(sessions, attempts)
  const sessionIds = new Set(usable.map((attempt) => attempt.sessionId))
  if (sessionIds.size < 3) return false
  const voicedMs = usable.reduce((sum, attempt) => sum + attempt.summary.voicedMs, 0)
  const onTargetMs = usable.reduce((sum, attempt) => sum + attempt.summary.onTargetMs, 0)
  if (voicedMs <= 0) return false
  return onTargetMs / voicedMs >= BASIC_PRECISION_RATIO
}

export function proposeFeedbackStep(
  mode: FeedbackMode,
  sessions: SessionRecord[],
  attempts: PitchAttemptRecord[],
): FeedbackMode | null {
  if (!hasBasicPrecision(sessions, attempts)) return null
  if (mode === 'continuous') return 'reduced'
  if (mode === 'reduced') return 'end'
  return null
}

export function confirmFeedbackStep(
  mode: FeedbackMode,
  proposed: FeedbackMode | null,
  accepted: boolean,
): FeedbackMode {
  if (!accepted || !proposed) return mode
  return proposed
}
