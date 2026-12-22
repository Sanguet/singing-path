import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  AppStateContext,
  type AppStateValue,
  type HealthContext,
} from './app-state-context'
import { confirmFeedbackStep, proposeFeedbackStep } from '../domain/feedback'
import { canStartPractice } from '../domain/health'
import { confirmPhaseAdvance, proposePhaseAdvance, shouldClosePhase4 } from '../domain/phases'
import { createProfile, localDateString } from '../domain/profile'
import { skippedRange } from '../domain/range'
import { completeRoadmapStep, createRoadmap } from '../domain/roadmap'
import {
  createSession,
  reduceSession,
  type SessionAction,
} from '../domain/session'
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
import {
  clearAllData,
  clearActiveSession,
  loadActiveSession,
  loadExternalPractices,
  loadPitchAttempts,
  loadProfile,
  loadRecordings,
  loadRoadmap,
  loadSessions,
  saveActiveSession,
  saveExternalPractice,
  savePitchAttempt,
  saveProfile,
  saveRecording,
  saveRoadmap,
  saveSession,
} from '../storage/db'

async function readAll() {
  const [profile, sessions, recordings, attempts, practices, roadmap, activeSession] =
    await Promise.all([
      loadProfile(),
      loadSessions(),
      loadRecordings(),
      loadPitchAttempts(),
      loadExternalPractices(),
      loadRoadmap(),
      loadActiveSession(),
    ])
  return { profile, sessions, recordings, attempts, practices, roadmap, activeSession }
}

function shouldKeepActiveSession(session: SessionState | null): boolean {
  if (!session) return false
  return session.recordStatus !== 'completed' && session.recordStatus !== 'abandoned'
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [sessions, setSessions] = useState<SessionRecord[]>([])
  const [recordings, setRecordings] = useState<RecordingRecord[]>([])
  const [attempts, setAttempts] = useState<PitchAttemptRecord[]>([])
  const [practices, setPractices] = useState<ExternalPracticeRecord[]>([])
  const [roadmap, setRoadmap] = useState<RoadmapRecord | null>(null)
  const [session, setSession] = useState<SessionState | null>(null)
  const [healthContext, setHealthContext] = useState<HealthContext | null>(null)
  const [realSongUnlocked, setRealSongUnlocked] = useState(false)
  const [lastHealthFlags, setLastHealthFlags] = useState<string[]>([])

  const refresh = useCallback(async () => {
    const data = await readAll()
    setProfile(data.profile)
    setSessions(data.sessions)
    setRecordings(data.recordings)
    setAttempts(data.attempts)
    setPractices(data.practices)
    setRoadmap(data.roadmap)
    if (data.activeSession && shouldKeepActiveSession(data.activeSession.session)) {
      setSession(data.activeSession.session)
      setHealthContext(data.activeSession.healthContext)
      setLastHealthFlags(data.activeSession.lastHealthFlags)
      setRealSongUnlocked(data.activeSession.realSongUnlocked)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    void readAll()
      .then((data) => {
        if (cancelled) return
        setProfile(data.profile)
        setSessions(data.sessions)
        setRecordings(data.recordings)
        setAttempts(data.attempts)
        setPractices(data.practices)
        setRoadmap(data.roadmap)
        if (data.activeSession && shouldKeepActiveSession(data.activeSession.session)) {
          setSession(data.activeSession.session)
          setHealthContext(data.activeSession.healthContext)
          setLastHealthFlags(data.activeSession.lastHealthFlags)
          setRealSongUnlocked(data.activeSession.realSongUnlocked)
        }
      })
      .finally(() => {
        if (!cancelled) setReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    if (!shouldKeepActiveSession(session)) {
      void clearActiveSession()
      return
    }
    if (!session) return
    void saveActiveSession({
      id: 'local',
      session,
      healthContext,
      lastHealthFlags,
      realSongUnlocked,
    })
  }, [healthContext, lastHealthFlags, ready, realSongUnlocked, session])

  const persistProfile = useCallback(async (next: Profile) => {
    await saveProfile(next)
    setProfile(next)
  }, [])

  const acceptDisclaimer = useCallback(async () => {
    const next = {
      ...(profile ?? createProfile()),
      disclaimerAcceptedAt: new Date().toISOString(),
      onboardingStep: 'health' as const,
    }
    await persistProfile(next)
    setHealthContext('onboarding')
  }, [persistProfile, profile])

  const submitHealth = useCallback(
    async (flags: string[]) => {
      setLastHealthFlags(flags)
      if (!canStartPractice(flags)) {
        if (healthContext === 'session' && session) {
          const stopped = reduceSession(session, { type: 'submit_health', flags })
          setSession(stopped)
          await saveSession({
            id: stopped.id,
            startedAt: stopped.startedAt,
            endedAt: new Date().toISOString(),
            phaseId: stopped.phaseId,
            status: 'stopped_health',
            healthFlags: flags,
            warmupCompleted: stopped.warmupCompleted,
            focusCompleted: stopped.focusCompleted,
            songCompleted: stopped.songCompleted,
            feedbackMode: stopped.feedbackMode,
          })
          await refresh()
        }
        setRealSongUnlocked(false)
        return 'stopped'
      }

      if (healthContext === 'onboarding' && profile) {
        await persistProfile({ ...profile, onboardingStep: 'honest_start' })
      }
      if (healthContext === 'session' && session) {
        setSession(reduceSession(session, { type: 'submit_health', flags: [] }))
      }
      if (healthContext === 'real_song') setRealSongUnlocked(true)
      return 'ok'
    },
    [healthContext, persistProfile, profile, refresh, session],
  )

  const continueHonestStart = useCallback(async () => {
    if (!profile) return
    await persistProfile({ ...profile, onboardingStep: 'baseline' })
  }, [persistProfile, profile])

  const saveBaseline = useCallback(
    async (recording: RecordingRecord) => {
      if (!profile) return
      await saveRecording(recording)
      await persistProfile({
        ...profile,
        baselineRecordingId: recording.id,
        onboardingStep: 'range',
      })
      await refresh()
    },
    [persistProfile, profile, refresh],
  )

  const finishOnboarding = useCallback(
    async (nextProfile: Profile) => {
      const completedAt = new Date().toISOString()
      const done = {
        ...nextProfile,
        onboardingCompletedAt: completedAt,
        onboardingStep: 'done' as const,
      }
      await persistProfile(done)
      const nextRoadmap = createRoadmap(localDateString(), true)
      await saveRoadmap(nextRoadmap)
      setRoadmap(nextRoadmap)
    },
    [persistProfile],
  )

  const saveRange = useCallback(
    async (low: number, high: number) => {
      if (!profile) return
      await finishOnboarding({
        ...profile,
        rangeLowMidi: low,
        rangeHighMidi: high,
        rangeMeasured: true,
      })
    },
    [finishOnboarding, profile],
  )

  const skipRangeMeasure = useCallback(async () => {
    if (!profile) return
    await finishOnboarding({ ...profile, ...skippedRange() })
  }, [finishOnboarding, profile])

  const startDailySession = useCallback(() => {
    if (!profile) return
    const next = reduceSession(createSession(profile.phaseId, profile.feedbackMode), {
      type: 'begin_health',
    })
    setSession(next)
    setHealthContext('session')
  }, [profile])

  const dispatchSession = useCallback(
    async (action: SessionAction) => {
      if (!session) return
      const next = reduceSession(session, action)
      setSession(next)
      if (next.recordStatus === 'stopped_health') {
        await saveSession({
          id: next.id,
          startedAt: next.startedAt,
          endedAt: new Date().toISOString(),
          phaseId: next.phaseId,
          status: 'stopped_health',
          healthFlags: lastHealthFlags,
          warmupCompleted: next.warmupCompleted,
          focusCompleted: next.focusCompleted,
          songCompleted: next.songCompleted,
          feedbackMode: next.feedbackMode,
        })
        await refresh()
      }
    },
    [lastHealthFlags, refresh, session],
  )

  const persistRecording = useCallback(
    async (recording: RecordingRecord) => {
      await saveRecording(recording)
      await refresh()
    },
    [refresh],
  )

  const persistAttempt = useCallback(
    async (attempt: PitchAttemptRecord) => {
      await savePitchAttempt(attempt)
      await refresh()
    },
    [refresh],
  )

  const closeDailySession = useCallback(
    async (input: {
      pain: boolean
      hoarseness: boolean
      effort: boolean
      fatigue: boolean
    }) => {
      if (!session || !profile) {
        return { stopped: false, proposeFeedback: false, proposePhase: false }
      }
      const next = reduceSession(session, { type: 'close', ...input })
      setSession(next)
      if (next.recordStatus === 'stopped_health') {
        await saveSession({
          id: next.id,
          startedAt: next.startedAt,
          endedAt: new Date().toISOString(),
          phaseId: next.phaseId,
          status: 'stopped_health',
          healthFlags: input.pain ? ['pain'] : ['hoarseness'],
          warmupCompleted: next.warmupCompleted,
          focusCompleted: next.focusCompleted,
          songCompleted: next.songCompleted,
          feedbackMode: next.feedbackMode,
        })
        await refresh()
        return { stopped: true, proposeFeedback: false, proposePhase: false }
      }
      if (next.recordStatus !== 'completed') {
        return { stopped: false, proposeFeedback: false, proposePhase: false }
      }
      await saveSession({
        id: next.id,
        startedAt: next.startedAt,
        endedAt: new Date().toISOString(),
        phaseId: next.phaseId,
        status: 'completed',
        healthFlags: [],
        warmupCompleted: true,
        focusCompleted: true,
        songCompleted: true,
        feedbackMode: next.feedbackMode,
      })
      const nextSessions = [...sessions, {
        id: next.id,
        startedAt: next.startedAt,
        endedAt: new Date().toISOString(),
        phaseId: next.phaseId,
        status: 'completed' as const,
        healthFlags: [],
        warmupCompleted: true,
        focusCompleted: true,
        songCompleted: true,
        feedbackMode: next.feedbackMode,
      }]
      const proposeFeedback = proposeFeedbackStep(profile.feedbackMode, nextSessions, attempts) !== null
      const proposePhase =
        proposePhaseAdvance(profile.phaseId, nextSessions) ||
        shouldClosePhase4(profile.phaseId, nextSessions)
      await refresh()
      return { stopped: false, proposeFeedback, proposePhase }
    },
    [attempts, profile, refresh, session, sessions],
  )

  const confirmFeedback = useCallback(
    async (accepted: boolean) => {
      if (!profile) return
      const proposed = proposeFeedbackStep(profile.feedbackMode, sessions, attempts)
      await persistProfile({
        ...profile,
        feedbackMode: confirmFeedbackStep(profile.feedbackMode, proposed, accepted),
      })
    },
    [attempts, persistProfile, profile, sessions],
  )

  const confirmPhase = useCallback(
    async (accepted: boolean) => {
      if (!profile) return
      if (profile.phaseId === 'passaggio' && accepted) {
        await persistProfile({ ...profile, phase4Closed: true })
        return
      }
      await persistProfile({
        ...profile,
        phaseId: confirmPhaseAdvance(profile.phaseId, accepted),
      })
    },
    [persistProfile, profile],
  )

  const markRoadmapStep = useCallback(
    async (stepId: RoadmapStepId) => {
      if (!roadmap) return
      const next = completeRoadmapStep(roadmap, stepId, localDateString(), {
        hasSoundModel: true,
      })
      await saveRoadmap(next)
      setRoadmap(next)
    },
    [roadmap],
  )

  const savePractice = useCallback(
    async (practice: ExternalPracticeRecord) => {
      await saveExternalPractice(practice)
      await refresh()
    },
    [refresh],
  )

  const deleteAll = useCallback(async () => {
    await clearAllData()
    setProfile(null)
    setSessions([])
    setRecordings([])
    setAttempts([])
    setPractices([])
    setRoadmap(null)
    setSession(null)
    setHealthContext(null)
    setRealSongUnlocked(false)
    await clearActiveSession()
  }, [])

  const value = useMemo<AppStateValue>(
    () => ({
      ready,
      profile,
      sessions,
      recordings,
      attempts,
      practices,
      roadmap,
      session,
      healthContext,
      realSongUnlocked,
      lastHealthFlags,
      refresh,
      acceptDisclaimer,
      setHealthContext,
      submitHealth,
      continueHonestStart,
      saveBaseline,
      saveRange,
      skipRangeMeasure,
      startDailySession,
      dispatchSession,
      persistRecording,
      persistAttempt,
      closeDailySession,
      confirmFeedback,
      confirmPhase,
      markRoadmapStep,
      savePractice,
      unlockRealSong: () => setRealSongUnlocked(true),
      lockRealSong: () => setRealSongUnlocked(false),
      deleteAll,
    }),
    [
      acceptDisclaimer,
      attempts,
      closeDailySession,
      confirmFeedback,
      confirmPhase,
      continueHonestStart,
      deleteAll,
      dispatchSession,
      healthContext,
      lastHealthFlags,
      markRoadmapStep,
      persistAttempt,
      persistRecording,
      practices,
      profile,
      ready,
      realSongUnlocked,
      recordings,
      refresh,
      roadmap,
      saveBaseline,
      savePractice,
      saveRange,
      session,
      sessions,
      skipRangeMeasure,
      startDailySession,
      submitHealth,
    ],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}
