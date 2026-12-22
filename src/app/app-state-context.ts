import { createContext, useContext } from 'react'
import type { SessionAction } from '../domain/session'
import type {
  ExternalPracticeRecord,
  PitchAttemptRecord,
  Profile,
  RecordingRecord,
  RoadmapRecord,
  RoadmapStepId,
  SessionRecord,
  SessionState,
} from '../domain/types'

export type HealthContext = 'onboarding' | 'session' | 'real_song'

export interface AppStateValue {
  ready: boolean
  profile: Profile | null
  sessions: SessionRecord[]
  recordings: RecordingRecord[]
  attempts: PitchAttemptRecord[]
  practices: ExternalPracticeRecord[]
  roadmap: RoadmapRecord | null
  session: SessionState | null
  healthContext: HealthContext | null
  realSongUnlocked: boolean
  lastHealthFlags: string[]
  refresh: () => Promise<void>
  acceptDisclaimer: () => Promise<void>
  setHealthContext: (context: HealthContext | null) => void
  submitHealth: (flags: string[]) => Promise<'ok' | 'stopped'>
  continueHonestStart: () => Promise<void>
  saveBaseline: (recording: RecordingRecord) => Promise<void>
  saveRange: (low: number, high: number) => Promise<void>
  skipRangeMeasure: () => Promise<void>
  startDailySession: () => void
  dispatchSession: (action: SessionAction) => Promise<void>
  persistRecording: (recording: RecordingRecord) => Promise<void>
  persistAttempt: (attempt: PitchAttemptRecord) => Promise<void>
  closeDailySession: (input: {
    pain: boolean
    hoarseness: boolean
    effort: boolean
    fatigue: boolean
  }) => Promise<{ stopped: boolean; proposeFeedback: boolean; proposePhase: boolean }>
  confirmFeedback: (accepted: boolean) => Promise<void>
  confirmPhase: (accepted: boolean) => Promise<void>
  markRoadmapStep: (stepId: RoadmapStepId) => Promise<void>
  savePractice: (practice: ExternalPracticeRecord) => Promise<void>
  unlockRealSong: () => void
  lockRealSong: () => void
  deleteAll: () => Promise<void>
}

export const AppStateContext = createContext<AppStateValue | null>(null)

export function useAppState(): AppStateValue {
  const value = useContext(AppStateContext)
  if (!value) throw new Error('AppState missing')
  return value
}
