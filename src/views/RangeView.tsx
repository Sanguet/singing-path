import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { noteName } from '../audio/notes'
import { useAppState } from '../app/app-state-context'
import { RANGE_COPY } from '../content/copy'
import { BEGINNER_NOTE_CHOICES, proposeMidiFromHz } from '../domain/range'
import { usePitchMonitor } from '../hooks/usePitchMonitor'

type CaptureTarget = 'low' | 'high' | null

export function RangeView() {
  const { ready, profile, saveRange, skipRangeMeasure } = useAppState()
  const [low, setLow] = useState(57)
  const [high, setHigh] = useState(64)
  const [capture, setCapture] = useState<CaptureTarget>(null)
  const [captureMessage, setCaptureMessage] = useState<string | null>(null)
  const monitor = usePitchMonitor(capture !== null)
  const proposal = capture ? proposeMidiFromHz(monitor.hz) : null
  const navigate = useNavigate()

  if (!ready) return <p>Cargando…</p>
  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  function startCapture(target: CaptureTarget) {
    setCapture(target)
    setCaptureMessage(
      target === 'low'
        ? 'Canta la nota más grave que salga sin esfuerzo. La app propone la nota detectada.'
        : 'Canta la nota más aguda que salga sin esfuerzo. No fuerces el extremo.',
    )
  }

  function confirmProposal() {
    if (proposal == null || !capture) return
    if (capture === 'low') setLow(proposal)
    if (capture === 'high') setHigh(proposal)
    setCapture(null)
    setCaptureMessage(`Nota propuesta confirmada: ${noteName(proposal)}. Puedes corregirla en la lista.`)
  }

  return (
    <section className="page">
      <p className="kicker">Sin forzar</p>
      <h1>{RANGE_COPY.title}</h1>
      <p>{RANGE_COPY.ask}</p>
      <p>{RANGE_COPY.warn}</p>
      <p>
        Puedes cantar cada nota y confirmar la propuesta, o elegirla en la lista acotada si no hay
        tono usable.
      </p>
      <div className="button-row">
        <button type="button" onClick={() => startCapture('low')}>
          Cantar la nota grave
        </button>
        <button type="button" onClick={() => startCapture('high')}>
          Cantar la nota aguda
        </button>
        {capture && (
          <button type="button" onClick={() => setCapture(null)}>
            Dejar de escuchar
          </button>
        )}
      </div>
      {captureMessage && <p>{captureMessage}</p>}
      {monitor.error && <p role="alert">{monitor.error}</p>}
      {capture && (
        <p role="status">
          {proposal == null
            ? 'Sin tono usable todavía. Puedes esperar, o elegir la nota en la lista.'
            : `La app propone ${noteName(proposal)}. Confirma o corrige.`}
        </p>
      )}
      {capture && proposal != null && (
        <button type="button" onClick={confirmProposal}>
          Confirmar nota propuesta
        </button>
      )}
      <label>
        Nota más grave
        <select value={low} onChange={(event) => setLow(Number(event.target.value))}>
          {BEGINNER_NOTE_CHOICES.includes(low) ? null : (
            <option value={low}>{noteName(low)}</option>
          )}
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
          {BEGINNER_NOTE_CHOICES.includes(high) ? null : (
            <option value={high}>{noteName(high)}</option>
          )}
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
          className="secondary"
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
