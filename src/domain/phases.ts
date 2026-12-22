import type { PhaseId, SessionRecord } from './types'

export const PHASE_ORDER: PhaseId[] = [
  'breath_stable',
  'pitch',
  'resonance_registers',
  'passaggio',
]

export const PHASE_LABELS: Record<PhaseId, string> = {
  breath_stable: 'Aire y emisión estable',
  pitch: 'Afinación',
  resonance_registers: 'Resonancia y registros',
  passaggio: 'Paso entre pecho y cabeza',
}

export const SESSIONS_TO_ADVANCE = 4

export function nextPhaseId(phaseId: PhaseId): PhaseId | null {
  const index = PHASE_ORDER.indexOf(phaseId)
  if (index < 0 || index === PHASE_ORDER.length - 1) return null
  return PHASE_ORDER[index + 1]
}

export function proposePhaseAdvance(phaseId: PhaseId, sessions: SessionRecord[]): boolean {
  if (phaseId === 'passaggio') {
    const completed = sessions.filter(
      (session) => session.phaseId === 'passaggio' && session.status === 'completed',
    )
    if (completed.length < SESSIONS_TO_ADVANCE) return false
    const last = [...sessions].sort((a, b) => a.endedAt.localeCompare(b.endedAt)).at(-1)
    return last?.status !== 'stopped_health'
  }

  const phaseSessions = sessions.filter((session) => session.phaseId === phaseId)
  const completed = phaseSessions.filter((session) => session.status === 'completed')
  if (completed.length < SESSIONS_TO_ADVANCE) return false
  const last = [...sessions]
    .filter((session) => session.phaseId === phaseId)
    .sort((a, b) => a.endedAt.localeCompare(b.endedAt))
    .at(-1)
  return last?.status === 'completed'
}

export function confirmPhaseAdvance(phaseId: PhaseId, accepted: boolean): PhaseId {
  if (!accepted) return phaseId
  return nextPhaseId(phaseId) ?? phaseId
}

export function shouldClosePhase4(phaseId: PhaseId, sessions: SessionRecord[]): boolean {
  return phaseId === 'passaggio' && proposePhaseAdvance('passaggio', sessions)
}
