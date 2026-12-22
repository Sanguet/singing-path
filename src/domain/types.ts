export type FeedbackMode = 'continuous' | 'reduced' | 'end'

export type PhaseId =
  | 'breath_stable'
  | 'pitch'
  | 'resonance_registers'
  | 'passaggio'

export type SessionStatus = 'completed' | 'stopped_health' | 'abandoned'

export type SessionMachineStatus =
  | 'idle'
  | 'health'
  | 'warmup'
  | 'focus'
  | 'song'
  | 'closing'
  | 'stopped_health'

export type RecordingKind = 'baseline' | 'after' | 'session_song' | 'external_practice'

export type RoadmapStageId = 'beginner' | 'intermediate' | 'advanced'

export type RoadmapStepId =
  | 'app_purpose'
  | 'when_to_stop'
  | 'hydration_tired_voice'
  | 'when_to_consult'
  | 'stop_during_session'
  | 'pitch_not_verdict'
  | 'record_baseline'
  | 'hear_baseline'
  | 'comfortable_range'
  | 'posture'
  | 'breath_no_stiffness'
  | 'gentle_exercise'
  | 'warmup_before_song'
  | 'one_focus'
  | 'easy_sound'
  | 'one_thing'
  | 'short_melody'
  | 'see_pitch'
  | 'hold_note'
  | 'few_notes'
  | 'keep_pitching'
  | 'hear_model_optional'
  | 'where_sound'
  | 'two_registers'
  | 'keep_registers'
  | 'comfortable_pass'
  | 'if_it_breaks'
  | 'keep_pass'
  | 'sing_melody'
  | 'comfortable_key'
  | 'melody_not_enough'
  | 'record_closing'
  | 'less_help'
  | 'result_at_end'
  | 'hear_myself'
  | 'note_effort'
  | 'brief_again'
  | 'before_after'
  | 'real_song_optional'
  | 'health_still_first'
  | 'keep_sequence'
  | 'mix_later'
  | 'style_later'
  | 'interpretation_later'
  | 'belt_not_goal'
  | 'no_brand_method'
  | 'real_song_health'
  | 'seek_help'
  | 'path_does_not_close'

export type OnboardingStep =
  | 'disclaimer'
  | 'health'
  | 'honest_start'
  | 'baseline'
  | 'range'
  | 'done'

export interface Profile {
  id: 'local'
  disclaimerAcceptedAt: string | null
  onboardingCompletedAt: string | null
  onboardingStep: OnboardingStep
  rangeLowMidi: number
  rangeHighMidi: number
  rangeMeasured: boolean
  phaseId: PhaseId
  phase4Closed: boolean
  feedbackMode: FeedbackMode
  baselineRecordingId: string | null
}

export interface SessionRecord {
  id: string
  startedAt: string
  endedAt: string
  phaseId: PhaseId
  status: SessionStatus
  healthFlags: string[]
  warmupCompleted: boolean
  focusCompleted: boolean
  songCompleted: boolean
  feedbackMode: FeedbackMode
}

export interface PitchSummary {
  voicedMs: number
  onTargetMs: number
  unusable: boolean
}

export interface PitchAttemptRecord {
  id: string
  sessionId: string
  createdAt: string
  targetMidi: number
  summary: PitchSummary
}

export interface RecordingRecord {
  id: string
  kind: RecordingKind
  melodyId: string
  createdAt: string
  mimeType: string
  blob: Blob
  pitchSummary: PitchSummary | null
}

export interface ExternalPracticeRecord {
  id: string
  createdAt: string
  songName: string
  externalAppName: string
  scoreText: string | null
  recordingId: string
}

export interface RoadmapStepState {
  id: RoadmapStepId
  stageId: RoadmapStageId
  optional: boolean
  availableAt: string | null
  completedAt: string | null
  daysTaken: number | null
}

export interface RoadmapRecord {
  id: 'local'
  steps: RoadmapStepState[]
}

export interface MelodyNote {
  midi: number
  beats: number
}

export interface Melody {
  id: string
  name: string
  notes: MelodyNote[]
}

export interface SessionState {
  id: string
  startedAt: string
  phaseId: PhaseId
  feedbackMode: FeedbackMode
  status: SessionMachineStatus
  healthFlags: string[]
  warmupCompleted: boolean
  focusCompleted: boolean
  songCompleted: boolean
  recordStatus: SessionStatus | null
}

export interface ActiveSessionRecord {
  id: 'local'
  session: SessionState
  healthContext: 'onboarding' | 'session' | 'real_song' | null
  lastHealthFlags: string[]
  realSongUnlocked: boolean
}
