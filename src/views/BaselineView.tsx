import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { playMelodyModel } from '../audio/model'
import { useAppState } from '../app/app-state-context'
import { BASELINE_MELODY_ID, melodyById } from '../content/melodies'
import { transposeMelody } from '../domain/transpose'
import { useRecorder } from '../hooks/useRecorder'
import { noteName } from '../audio/notes'

export function BaselineView() {
  const { profile, saveBaseline } = useAppState()
  const recorder = useRecorder()
  const [heard, setHeard] = useState(false)
  const navigate = useNavigate()
  const melody = useMemo(() => {
    if (!profile) return melodyById(BASELINE_MELODY_ID)
    return transposeMelody(melodyById(BASELINE_MELODY_ID), profile.rangeLowMidi, profile.rangeHighMidi)
  }, [profile])

  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  const audioUrl = recorder.blob ? URL.createObjectURL(recorder.blob) : null

  return (
    <section>
      <h1>Línea de base</h1>
      <p>
        Graba una melodía sencilla. Esa toma queda como “antes”. Puedes repetirla. No es una nota.
      </p>
      <p>{recorder.explanation}</p>
      <p>
        Melodía: {melody.notes.map((note) => noteName(note.midi)).join(' · ')}. Se usa el rango en
        uso; si aún no mediste el rango, es el conservador.
      </p>
      <div className="button-row">
        <button type="button" onClick={() => void playMelodyModel(melody)}>
          Oír el modelo
        </button>
        {recorder.status !== 'recording' ? (
          <button type="button" onClick={() => void recorder.start()}>
            Grabar
          </button>
        ) : (
          <button type="button" onClick={() => void recorder.stop()}>
            Detener
          </button>
        )}
        <button type="button" onClick={() => recorder.reset()}>
          Repetir
        </button>
      </div>
      {recorder.error && <p role="alert">{recorder.error}</p>}
      {audioUrl && (
        <audio
          controls
          src={audioUrl}
          onPlay={() => setHeard(true)}
        >
          Tu navegador no puede reproducir esta grabación.
        </audio>
      )}
      <button
        type="button"
        disabled={!recorder.blob}
        onClick={() => {
          if (!recorder.blob) return
          void saveBaseline({
            id: crypto.randomUUID(),
            kind: 'baseline',
            melodyId: BASELINE_MELODY_ID,
            createdAt: new Date().toISOString(),
            mimeType: recorder.mimeType,
            blob: recorder.blob,
            pitchSummary: null,
          }).then(() => navigate('/rango'))
        }}
      >
        Aceptar esta toma
      </button>
      {heard && <p>Oíste la toma. Puedes aceptarla o repetirla.</p>}
    </section>
  )
}
