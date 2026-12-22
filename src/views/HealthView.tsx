import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { HEALTH_COPY } from '../content/copy'
import { HEALTH_SIGNALS } from '../domain/health'

export function HealthView() {
  const { ready, profile, healthContext, session, submitHealth, setHealthContext } = useAppState()
  const [flags, setFlags] = useState<string[]>([])
  const navigate = useNavigate()

  if (!ready) return <p>Cargando…</p>
  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  const context =
    healthContext ??
    (profile.onboardingCompletedAt ? (session?.status === 'health' ? 'session' : null) : 'onboarding')

  if (!context) return <Navigate to="/hoy" replace />

  function toggle(id: string) {
    setFlags((current) =>
      current.includes(id) ? current.filter((flag) => flag !== id) : [...current, id],
    )
  }

  return (
    <section className="page">
      <p className="kicker">Primero la voz</p>
      <h1>{HEALTH_COPY.title}</h1>
      <p>{HEALTH_COPY.intro}</p>
      <p>{HEALTH_COPY.hydration}</p>
      <p>{HEALTH_COPY.painNotPractice}</p>
      <fieldset>
        <legend>Señales para parar</legend>
        {HEALTH_SIGNALS.map((signal) => (
          <label key={signal.id} className="check-row">
            <input
              type="checkbox"
              checked={flags.includes(signal.id)}
              onChange={() => toggle(signal.id)}
            />
            {signal.label}
          </label>
        ))}
      </fieldset>
      {flags.length === 0 ? (
        <button
          type="button"
          onClick={() => {
            setHealthContext(context)
            void submitHealth([]).then((result) => {
              if (result === 'stopped') navigate('/parada')
              else if (context === 'onboarding') navigate('/inicio-honesto')
              else if (context === 'real_song') navigate('/cancion-real')
              else navigate('/sesion/calentamiento')
            })
          }}
        >
          {HEALTH_COPY.canPractice}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setHealthContext(context)
            void submitHealth(flags).then(() => navigate('/parada'))
          }}
        >
          Ver indicaciones para parar
        </button>
      )}
    </section>
  )
}
