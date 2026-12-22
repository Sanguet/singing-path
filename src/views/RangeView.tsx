import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { noteName } from '../audio/notes'
import { useAppState } from '../app/app-state-context'
import { RANGE_COPY } from '../content/copy'
import { BEGINNER_NOTE_CHOICES } from '../domain/range'

export function RangeView() {
  const { profile, saveRange, skipRangeMeasure } = useAppState()
  const [low, setLow] = useState(57)
  const [high, setHigh] = useState(64)
  const navigate = useNavigate()
  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  return (
    <section>
      <h1>{RANGE_COPY.title}</h1>
      <p>{RANGE_COPY.ask}</p>
      <p>{RANGE_COPY.warn}</p>
      <label>
        Nota más grave
        <select value={low} onChange={(event) => setLow(Number(event.target.value))}>
          {BEGINNER_NOTE_CHOICES.map((midi) => (
            <option key={midi} value={midi}>
              {noteName(midi)}
            </option>
          ))}
        </select>
      </label>
      <label>
        Nota más aguda
        <select value={high} onChange={(event) => setHigh(Number(event.target.value))}>
          {BEGINNER_NOTE_CHOICES.map((midi) => (
            <option key={midi} value={midi}>
              {noteName(midi)}
            </option>
          ))}
        </select>
      </label>
      <div className="button-row">
        <button
          type="button"
          disabled={low >= high}
          onClick={() => {
            void saveRange(low, high).then(() => navigate('/hoy'))
          }}
        >
          Guardar rango
        </button>
        <button
          type="button"
          onClick={() => {
            void skipRangeMeasure().then(() => navigate('/hoy'))
          }}
        >
          {RANGE_COPY.skip}
        </button>
      </div>
    </section>
  )
}
