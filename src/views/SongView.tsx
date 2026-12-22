import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { playMelodyModel, stopMelodyModel } from '../audio/model'
import { noteName } from '../audio/notes'
import { summarizePitch } from '../audio/pitch'
import { useAppState } from '../app/app-state-context'
import { PitchMeter } from '../components/PitchMeter'
import { SessionSteps } from '../components/SessionSteps'
import { StopButton } from '../components/StopButton'
import { melodyById } from '../content/melodies'
import { canStartSong } from '../domain/session'
import { transposeMelody } from '../domain/transpose'
import { showLivePitch } from '../domain/feedback'
import { usePitchMonitor } from '../hooks/usePitchMonitor'

export function SongView() {
  const { ready, profile, session, dispatchSession, persistAttempt } = useAppState()
  const navigate = useNavigate()
  const [singing, setSinging] = useState(false)
  const melody = useMemo(() => {
    if (!profile) return melodyById('melodia-corta')
    return transposeMelody(melodyById('melodia-corta'), profile.rangeLowMidi, profile.rangeHighMidi)
  }, [profile])
  const targetMidi = melody.notes[0]?.midi ?? 60
  const live = Boolean(singing && profile && showLivePitch(profile.feedbackMode, 0.2))
  const monitor = usePitchMonitor(singing)

  if (!ready || !profile) return <p>Cargando…</p>
  if (!profile.onboardingCompletedAt) return <Navigate to="/" replace />
  if (!session) return <Navigate to="/hoy" replace />
  if (session.status === 'stopped_health') return <Navigate to="/parada" replace />

  const allowed = canStartSong({ ...session, status: 'focus' }) && session.warmupCompleted && session.focusCompleted

  return (
    <section className="page">
      <SessionSteps current="Canción cómoda" />
      <p className="kicker">Sesión de hoy</p>
      <h1>Canción cómoda</h1>
      <p>Melodía corta propia de Singing Path, dentro del rango en uso. No es una canción comercial.</p>
      <p className="melody-line">{melody.notes.map((note) => noteName(note.midi)).join(' · ')}</p>
      {!allowed && (
        <p role="alert">
          No puedes empezar la melodía si el calentamiento o el foco de esta sesión no están completos.
        </p>
      )}
      <button
        type="button"
        disabled={!allowed || singing}
        onClick={() => void playMelodyModel(melody)}
      >
        Oír el modelo
      </button>
      <button
        type="button"
        disabled={!allowed}
        onClick={() => {
          stopMelodyModel()
          void dispatchSession({ type: 'start_song' })
          setSinging(true)
        }}
      >
        Cantar la melodía
      </button>
      {live && <PitchMeter hz={monitor.hz} targetMidi={targetMidi} />}
      {singing && profile.feedbackMode === 'end' && (
        <p>En este modo no ves el indicador mientras cantas.</p>
      )}
      <StopButton
        onStop={() => {
          setSinging(false)
          void dispatchSession({ type: 'stop_health' }).then(() => navigate('/parada'))
        }}
      />
      <button
        type="button"
        disabled={!allowed || !singing}
        onClick={() => {
          const summary = summarizePitch(monitor.samples.current, targetMidi)
          setSinging(false)
          if (session) {
            void persistAttempt({
              id: crypto.randomUUID(),
              sessionId: session.id,
              createdAt: new Date().toISOString(),
              targetMidi,
              summary,
            })
          }
          void dispatchSession({ type: 'complete_song' }).then(() => navigate('/sesion/cierre'))
        }}
      >
        Terminar la melodía
      </button>
    </section>
  )
}
