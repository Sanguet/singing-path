import { Link, Navigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { CLASS_NOTICE, FEEDBACK_LABELS, PHASE4_CLOSE } from '../content/copy'
import { PHASE_LABELS } from '../domain/phases'
import { currentStage, STAGE_LABELS } from '../domain/roadmap'

export function ProgressView() {
  const { ready, profile, sessions, roadmap } = useAppState()
  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />

  const completed = sessions.filter((session) => session.status === 'completed').length
  const stopped = sessions.filter((session) => session.status === 'stopped_health').length

  return (
    <section className="page">
      <p className="kicker">Registro, no una nota</p>
      <h1>Progreso</h1>
      <div className="stat-grid">
        <p className="stat">
          Fase actual: <strong>{PHASE_LABELS[profile.phaseId]}</strong>
        </p>
        <p className="stat">
          Sesiones completadas: <strong>{completed}</strong>
        </p>
        <p className="stat">
          Sesiones interrumpidas por salud: <strong>{stopped}</strong>
        </p>
        <p className="stat">
          Modo de feedback: <strong>{FEEDBACK_LABELS[profile.feedbackMode]}</strong>
        </p>
      </div>
      <p>
        Para proponer el avance hacen falta 4 sesiones completadas de la fase, y que la última no se
        haya detenido por salud. Esa cifra es una regla de esta app, no un estudio.
      </p>
      <p>{CLASS_NOTICE}</p>
      {profile.phase4Closed && <p>{PHASE4_CLOSE}</p>}
      {roadmap && <p>Etapa actual del camino: {STAGE_LABELS[currentStage(roadmap)]}</p>}
      <p>
        <Link to="/camino">Abrir el camino</Link>
      </p>
      <p>
        <Link to="/antes-y-despues">Antes y después</Link>
      </p>
    </section>
  )
}
