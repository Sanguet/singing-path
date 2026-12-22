import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { stopMelodyModel } from '../audio/model'
import { useAppState } from '../app/app-state-context'
import { RecordingPlayer } from '../components/RecordingPlayer'
import { StopButton } from '../components/StopButton'
import { PHASE4_CLOSE } from '../content/copy'
import { BASELINE_MELODY_ID } from '../content/melodies'
import { useRecorder } from '../hooks/useRecorder'

export function ClosingView() {
  const {
    ready,
    profile,
    session,
    persistRecording,
    closeDailySession,
    confirmFeedback,
    confirmPhase,
    dispatchSession,
  } = useAppState()
  const recorder = useRecorder()
  const navigate = useNavigate()
  const [pain, setPain] = useState(false)
  const [hoarseness, setHoarseness] = useState(false)
  const [effort, setEffort] = useState(false)
  const [fatigue, setFatigue] = useState(false)
  const [proposal, setProposal] = useState<'feedback' | 'phase' | null>(null)
  const [closedText, setClosedText] = useState<string | null>(null)

  if (!ready || !profile) return <p>Cargando…</p>
  if (!profile.onboardingCompletedAt) return <Navigate to="/" replace />
  if (!session) return <Navigate to="/hoy" replace />
  if (session.status === 'stopped_health') return <Navigate to="/parada" replace />
  if (session.status !== 'closing') return <Navigate to="/hoy" replace />

  return (
    <section className="page">
      <p className="kicker">Fin de la sesión</p>
      <h1>Cierre</h1>
      <p>Puedes grabar la melodía y oírla. La grabación no es una nota de canto.</p>
      <p>{recorder.explanation}</p>
      <div className="button-row">
        {recorder.status !== 'recording' ? (
          <button
            type="button"
            onClick={() => {
              stopMelodyModel()
              void recorder.start()
            }}
          >
            Grabar la melodía
          </button>
        ) : (
          <button type="button" onClick={() => void recorder.stop()}>
            Detener
          </button>
        )}
      </div>
      {recorder.error && <p role="alert">{recorder.error}</p>}
      {recorder.blob && <RecordingPlayer blob={recorder.blob} />}
      <button
        type="button"
        disabled={!recorder.blob}
        onClick={() => {
          if (!recorder.blob) return
          void persistRecording({
            id: crypto.randomUUID(),
            kind: 'after',
            melodyId: BASELINE_MELODY_ID,
            createdAt: new Date().toISOString(),
            mimeType: recorder.mimeType,
            blob: recorder.blob,
            pitchSummary: null,
          })
        }}
      >
        Guardar como toma posterior
      </button>
      <fieldset>
        <legend>¿Hubo dolor, esfuerzo o fatiga?</legend>
        <label className="check-row">
          <input type="checkbox" checked={pain} onChange={(event) => setPain(event.target.checked)} />
          Dolor
        </label>
        <label className="check-row">
          <input
            type="checkbox"
            checked={hoarseness}
            onChange={(event) => setHoarseness(event.target.checked)}
          />
          Ronquera
        </label>
        <label className="check-row">
          <input type="checkbox" checked={effort} onChange={(event) => setEffort(event.target.checked)} />
          Esfuerzo
        </label>
        <label className="check-row">
          <input
            type="checkbox"
            checked={fatigue}
            onChange={(event) => setFatigue(event.target.checked)}
          />
          Fatiga
        </label>
      </fieldset>
      <StopButton
        onStop={() => {
          recorder.stopAll()
          void dispatchSession({ type: 'stop_health' }).then(() => navigate('/parada'))
        }}
      />
      {!proposal && (
        <button
          type="button"
          onClick={() => {
            void closeDailySession({ pain, hoarseness, effort, fatigue }).then((result) => {
              if (result.stopped) {
                navigate('/parada')
                return
              }
              if (result.proposeFeedback) setProposal('feedback')
              else if (result.proposePhase) setProposal('phase')
              else {
                setClosedText('La sesión quedó registrada. Completarla no significa que ya sepas cantar.')
              }
            })
          }}
        >
          Cerrar la sesión
        </button>
      )}
      {proposal === 'feedback' && (
        <div className="card">
          <p>Hay una precisión básica según la regla de esta app. ¿Quieres pasar al modo siguiente de ayuda?</p>
          <button
            type="button"
            onClick={() => {
              void confirmFeedback(true).then(() => setProposal(null))
            }}
          >
            Aceptar
          </button>
          <button
            type="button"
            onClick={() => {
              void confirmFeedback(false).then(() => setProposal(null))
            }}
          >
            Seguir como ahora
          </button>
        </div>
      )}
      {proposal === 'phase' && (
        <div className="card">
          <p>
            Completaste 4 sesiones de esta fase y la última no se detuvo por salud. Esa cifra es una
            regla de esta app, no un estudio. ¿Pasamos a la fase siguiente?
          </p>
          {profile.phaseId === 'passaggio' && <p>{PHASE4_CLOSE}</p>}
          <button
            type="button"
            onClick={() => {
              void confirmPhase(true).then(() => navigate('/hoy'))
            }}
          >
            Aceptar
          </button>
          <button
            type="button"
            onClick={() => {
              void confirmPhase(false).then(() => navigate('/hoy'))
            }}
          >
            Seguir como ahora
          </button>
        </div>
      )}
      {closedText && (
        <p>
          {closedText} <a href="/hoy">Volver al plan de hoy</a>
        </p>
      )}
    </section>
  )
}
