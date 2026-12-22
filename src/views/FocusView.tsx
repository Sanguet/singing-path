import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { playTargetNote, stopMelodyModel } from '../audio/model'
import { noteName } from '../audio/notes'
import { summarizePitch } from '../audio/pitch'
import { useAppState } from '../app/app-state-context'
import { PitchMeter } from '../components/PitchMeter'
import { SessionSteps } from '../components/SessionSteps'
import { StopButton } from '../components/StopButton'
import { FOCUS_COPY } from '../content/copy'
import { showLivePitch } from '../domain/feedback'
import { usePitchMonitor } from '../hooks/usePitchMonitor'

export function FocusView() {
  const { ready, profile, session, dispatchSession, persistAttempt } = useAppState()
  const navigate = useNavigate()
  const [attempting, setAttempting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<string | null>(null)
  const targetMidi = useMemo(() => {
    if (!profile) return 60
    return Math.round((profile.rangeLowMidi + profile.rangeHighMidi) / 2)
  }, [profile])
  const live = Boolean(
    attempting && profile && session && profile.phaseId === 'pitch' && showLivePitch(profile.feedbackMode, progress),
  )
  const monitor = usePitchMonitor(attempting && profile?.phaseId === 'pitch')

  if (!ready || !profile) return <p>Cargando…</p>
  if (!profile.onboardingCompletedAt) return <Navigate to="/" replace />
  if (!session) return <Navigate to="/hoy" replace />
  if (session.status === 'stopped_health') return <Navigate to="/parada" replace />
  if (session.status !== 'focus') return <Navigate to="/hoy" replace />

  const copy = FOCUS_COPY[profile.phaseId]

  return (
    <section className="page">
      <SessionSteps current="Un foco" />
      <p className="kicker">Sesión de hoy</p>
      <h1>Un foco: {copy.title}</h1>
      <p>{copy.text}</p>
      {profile.phaseId === 'pitch' && (
        <>
          <p>Nota objetivo, dentro del rango en uso.</p>
          <p className="melody-line">Nota objetivo: {noteName(targetMidi)}</p>
          <button
            type="button"
            disabled={attempting}
            onClick={() => void playTargetNote(targetMidi)}
          >
            Oír la nota objetivo
          </button>
          <button
            type="button"
            onClick={() => {
              stopMelodyModel()
              setAttempting(true)
              setProgress(0)
              setResult(null)
              window.setTimeout(() => setProgress(0.6), 1500)
            }}
          >
            Empezar el intento
          </button>
          {live && <PitchMeter hz={monitor.hz} targetMidi={targetMidi} />}
          {attempting && !live && profile.feedbackMode === 'end' && (
            <p>En este modo no ves el indicador mientras cantas.</p>
          )}
          {monitor.error && <p role="alert">{monitor.error}</p>}
          <button
            type="button"
            disabled={!attempting}
            onClick={() => {
              const summary = summarizePitch(monitor.samples.current, targetMidi)
              setAttempting(false)
              if (session) {
                void persistAttempt({
                  id: crypto.randomUUID(),
                  sessionId: session.id,
                  createdAt: new Date().toISOString(),
                  targetMidi,
                  summary,
                })
              }
              if (summary.unusable) {
                setResult('No se detecta tono usable. No hay un porcentaje inventado.')
              } else {
                const ratio = Math.round((summary.onTargetMs / summary.voicedMs) * 100)
                setResult(
                  `Resultado simple de tono: ${ratio}% del tiempo con tono detectado estuvo cerca de la nota. Mide tono, no técnica ni salud.`,
                )
              }
            }}
          >
            Terminar el intento
          </button>
          {result && <p>{result}</p>}
        </>
      )}
      {profile.phaseId !== 'pitch' && (
        <p>En este foco el indicador de tono no juzga la técnica. Confirma tú que hiciste el ejercicio.</p>
      )}
      <StopButton
        onStop={() => {
          setAttempting(false)
          void dispatchSession({ type: 'stop_health' }).then(() => navigate('/parada'))
        }}
      />
      <button
        type="button"
        onClick={() => {
          void dispatchSession({ type: 'complete_focus' }).then(() => navigate('/sesion/cancion'))
        }}
      >
        Pasar a la melodía
      </button>
    </section>
  )
}
