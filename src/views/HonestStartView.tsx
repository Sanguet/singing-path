import { Navigate, useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { HONEST_START } from '../content/copy'

export function HonestStartView() {
  const { profile, continueHonestStart } = useAppState()
  const navigate = useNavigate()
  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  return (
    <section className="page">
      <p className="kicker">Sin veredicto</p>
      <h1>{HONEST_START.title}</h1>
      <p>{HONEST_START.frequent}</p>
      <p>{HONEST_START.noVerdict}</p>
      <p>{HONEST_START.amusia}</p>
      <button
        type="button"
        onClick={() => {
          void continueHonestStart().then(() => navigate('/linea-de-base'))
        }}
      >
        Continuar
      </button>
    </section>
  )
}
