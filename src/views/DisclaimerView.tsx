import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { ROLE_NOTICE } from '../content/copy'

export function DisclaimerView() {
  const { acceptDisclaimer } = useAppState()
  const [confirmed, setConfirmed] = useState(false)
  const navigate = useNavigate()

  return (
    <section className="page">
      <p className="kicker">Antes de practicar</p>
      <h1>{ROLE_NOTICE.title}</h1>
      <div className="notice-list">
        <p>{ROLE_NOTICE.companion}</p>
        <p>{ROLE_NOTICE.limits}</p>
        <p>{ROLE_NOTICE.pitchLimits}</p>
      </div>
      <label className="check-row">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(event) => setConfirmed(event.target.checked)}
        />
        {ROLE_NOTICE.confirm}
      </label>
      <button
        type="button"
        disabled={!confirmed}
        onClick={() => {
          void acceptDisclaimer().then(() => navigate('/salud'))
        }}
      >
        Continuar
      </button>
    </section>
  )
}
