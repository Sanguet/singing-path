import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { SessionSteps } from '../components/SessionSteps'
import { StopButton } from '../components/StopButton'
import { WARMUP_DURATION, WARMUP_STEPS } from '../content/copy'

export function WarmupView() {
  const { ready, session, dispatchSession } = useAppState()
  const [done, setDone] = useState<string[]>([])
  const navigate = useNavigate()

  if (!ready) return <p>Cargando…</p>
  if (!session) return <Navigate to="/hoy" replace />
  if (session.status === 'stopped_health') return <Navigate to="/parada" replace />
  if (session.status !== 'warmup') return <Navigate to="/hoy" replace />

  const allDone = WARMUP_STEPS.every((step) => done.includes(step.id))

  return (
    <section className="page">
      <SessionSteps current="Calentamiento" />
      <p className="kicker">Sesión de hoy</p>
      <h1>Calentamiento</h1>
      <p>Corto y suave. Sin volumen alto, sin agudos y sin esfuerzo.</p>
      <p>{WARMUP_DURATION}</p>
      {WARMUP_STEPS.map((step) => (
        <article key={step.id} className="card">
          <h2>{step.title}</h2>
          <p>{step.text}</p>
          <button
            type="button"
            disabled={done.includes(step.id)}
            onClick={() => setDone((current) => [...current, step.id])}
          >
            {done.includes(step.id) ? 'Hecho' : 'Marcar este tramo'}
          </button>
        </article>
      ))}
      <StopButton
        onStop={() => {
          void dispatchSession({ type: 'stop_health' }).then(() => navigate('/parada'))
        }}
      />
      <button
        type="button"
        disabled={!allDone}
        onClick={() => {
          void dispatchSession({ type: 'complete_warmup' }).then(() => navigate('/sesion/foco'))
        }}
      >
        Pasar al foco
      </button>
    </section>
  )
}
