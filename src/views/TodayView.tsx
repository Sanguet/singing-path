import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { FEEDBACK_LABELS, RANGE_COPY, TODAY_SEQUENCE } from '../content/copy'
import { PHASE_LABELS } from '../domain/phases'

export function TodayView() {
  const { ready, profile, startDailySession, setHealthContext } = useAppState()
  const navigate = useNavigate()
  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />

  return (
    <section>
      <h1>Plan de hoy</h1>
      <p>La sesión sigue este orden. La canción de hoy es una melodía corta propia de Singing Path.</p>
      <ol>
        {TODAY_SEQUENCE.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>Foco de hoy: {PHASE_LABELS[profile.phaseId]}</p>
      <p>Fase actual: {PHASE_LABELS[profile.phaseId]}</p>
      <p>Modo de feedback: {FEEDBACK_LABELS[profile.feedbackMode]}</p>
      {!profile.rangeMeasured && <p>{RANGE_COPY.unmeasured}</p>}
      <button
        type="button"
        onClick={() => {
          startDailySession()
          navigate('/salud')
        }}
      >
        Empezar la sesión
      </button>
      <ul className="link-list">
        <li>
          <Link to="/camino">Camino de práctica</Link>
        </li>
        <li>
          <Link
            to="/cancion-real"
            onClick={() => setHealthContext('real_song')}
          >
            Canción real (opcional). No forma parte de la secuencia diaria.
          </Link>
        </li>
        <li>
          <Link to="/progreso">Progreso</Link>
        </li>
        <li>
          <Link to="/antes-y-despues">Antes y después</Link>
        </li>
        <li>
          <Link to="/ayuda">Ayuda</Link>
        </li>
        <li>
          <Link to="/ajustes">Ajustes</Link>
        </li>
      </ul>
    </section>
  )
}
