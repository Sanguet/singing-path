import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { SETTINGS_COPY } from '../content/copy'

export function SettingsView() {
  const { deleteAll } = useAppState()
  const [confirming, setConfirming] = useState(false)
  const navigate = useNavigate()

  return (
    <section className="page">
      <p className="kicker">Solo en este equipo</p>
      <h1>{SETTINGS_COPY.title}</h1>
      <p>{SETTINGS_COPY.local}</p>
      <p>{SETTINGS_COPY.warning}</p>
      {!confirming ? (
        <button type="button" onClick={() => setConfirming(true)}>
          {SETTINGS_COPY.delete}
        </button>
      ) : (
        <div className="card">
          <p>{SETTINGS_COPY.confirm}</p>
          <button
            type="button"
            onClick={() => {
              void deleteAll().then(() => navigate('/aviso'))
            }}
          >
            Confirmar borrado
          </button>
          <button type="button" className="secondary" onClick={() => setConfirming(false)}>
            Cancelar
          </button>
        </div>
      )}
    </section>
  )
}
