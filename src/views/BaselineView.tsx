import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { decodeRecordingMono } from '../audio/decode'
import {
  BASELINE_BPM,
  compareSungNotesToMelody,
  type MelodyComparison,
} from '../audio/melody-compare'
import { melodyDurationMs, playMelodyModel, stopMelodyModel } from '../audio/model'
import { requestMicrophone, stopStream } from '../audio/mic'
import { noteName } from '../audio/notes'
import { useAppState } from '../app/app-state-context'
import { RecordingPlayer } from '../components/RecordingPlayer'
import { BASELINE_MELODY_ID, melodyById } from '../content/melodies'
import { transposeMelody } from '../domain/transpose'
import { useRecorder } from '../hooks/useRecorder'

const COUNT_IN_WORDS = ['uno', 'dos', 'tres', 'cuatro'] as const

type TakePhase = 'idle' | 'count-in' | 'recording' | 'analyzing' | 'ready'

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function BaselineView() {
  const { profile, saveBaseline } = useAppState()
  const recorder = useRecorder()
  const [heard, setHeard] = useState(false)
  const [phase, setPhase] = useState<TakePhase>('idle')
  const [countWord, setCountWord] = useState<string | null>(null)
  const [currentMidi, setCurrentMidi] = useState<number | null>(null)
  const [comparison, setComparison] = useState<MelodyComparison | null>(null)
  const [micError, setMicError] = useState<string | null>(null)
  const navigate = useNavigate()
  const runIdRef = useRef(0)
  const stopAll = recorder.stopAll

  const melody = useMemo(() => {
    if (!profile) return melodyById(BASELINE_MELODY_ID)
    return transposeMelody(melodyById(BASELINE_MELODY_ID), profile.rangeLowMidi, profile.rangeHighMidi)
  }, [profile])

  useEffect(() => {
    return () => {
      runIdRef.current += 1
      stopMelodyModel()
      stopAll()
    }
  }, [stopAll])

  if (!profile?.disclaimerAcceptedAt) return <Navigate to="/aviso" replace />

  const isBusy = phase === 'count-in' || phase === 'recording' || phase === 'analyzing'

  async function followMelodyOnScreen(runId: number) {
    const beatMs = (60 / BASELINE_BPM) * 1000
    for (const note of melody.notes) {
      if (runId !== runIdRef.current) return
      setCurrentMidi(note.midi)
      await wait(note.beats * beatMs)
    }
    if (runId === runIdRef.current) setCurrentMidi(null)
  }

  async function beginTake() {
    const runId = runIdRef.current + 1
    runIdRef.current = runId
    stopMelodyModel()
    recorder.reset()
    setHeard(false)
    setComparison(null)
    setMicError(null)
    setCountWord(null)
    setCurrentMidi(null)
    setPhase('count-in')

    try {
      const stream = await requestMicrophone()
      stopStream(stream)
    } catch {
      if (runId !== runIdRef.current) return
      setPhase('idle')
      setMicError(
        `No se pudo usar el micrófono. ${recorder.explanation} Si el permiso fue denegado, la toma no se guarda.`,
      )
      return
    }

    const beatMs = (60 / BASELINE_BPM) * 1000
    for (const word of COUNT_IN_WORDS) {
      if (runId !== runIdRef.current) return
      setCountWord(word)
      await wait(beatMs)
    }
    if (runId !== runIdRef.current) return

    setCountWord(null)
    setPhase('recording')
    const started = await recorder.start()
    if (runId !== runIdRef.current) {
      recorder.stopAll()
      return
    }
    if (!started) {
      setPhase('idle')
      return
    }

    await followMelodyOnScreen(runId)
    if (runId !== runIdRef.current) return

    const blob = await recorder.stop()
    if (runId !== runIdRef.current) return
    if (!blob) {
      setPhase('idle')
      return
    }

    setPhase('analyzing')
    const decoded = await decodeRecordingMono(blob)
    if (runId !== runIdRef.current) return
    const nextComparison = decoded
      ? compareSungNotesToMelody(decoded.buffer, decoded.sampleRate, melody, BASELINE_BPM)
      : compareSungNotesToMelody(new Float32Array(), 44100, melody, BASELINE_BPM)
    setComparison(nextComparison)
    setPhase('ready')
  }

  function repeatTake() {
    runIdRef.current += 1
    stopMelodyModel()
    recorder.reset()
    setHeard(false)
    setComparison(null)
    setMicError(null)
    setCountWord(null)
    setCurrentMidi(null)
    setPhase('idle')
  }

  return (
    <section className="page">
      <p className="kicker">El antes</p>
      <h1>Línea de base</h1>
      <p>
        Vas a ver una cuenta: uno, dos, tres, cuatro. Después empieza la grabación. La melodía queda
        en pantalla y no suena, para que el micrófono no la grabe. Esa toma queda como “antes”.
        Puedes repetirla. No es una nota.
      </p>
      <p>{recorder.explanation}</p>
      <p className="melody-line">
        Melodía: {melody.notes.map((note) => noteName(note.midi)).join(' · ')}. Se usa el rango en
        uso; si aún no mediste el rango, es el conservador.
      </p>
      {countWord && (
        <p className="count-in" aria-live="assertive">
          {countWord}
        </p>
      )}
      {phase === 'recording' && (
        <p className="status-banner" aria-live="polite">
          Canta siguiendo las notas en pantalla.
          {currentMidi != null ? ` Nota actual: ${noteName(currentMidi)}.` : ''} El modelo no suena
          durante la toma.
        </p>
      )}
      {phase === 'analyzing' && <p>Revisando la toma…</p>}
      <div className="button-row">
        <button
          type="button"
          className="secondary"
          disabled={isBusy}
          onClick={() => void playMelodyModel(melody, BASELINE_BPM)}
        >
          Oír el modelo
        </button>
        <button type="button" disabled={isBusy} onClick={() => void beginTake()}>
          Empezar la toma
        </button>
        <button type="button" className="secondary" onClick={() => repeatTake()}>
          Repetir
        </button>
      </div>
      {(micError || recorder.error) && <p role="alert">{micError ?? recorder.error}</p>}
      {recorder.blob && <RecordingPlayer blob={recorder.blob} onPlay={() => setHeard(true)} />}
      {comparison && (
        <div className="card">
          <p>
            Esto muestra qué tan cerca o lejos estuvo la voz de cada nota. No es una calificación ni
            dice si puedes cantar.
          </p>
          {comparison.unusable && (
            <p>No hay un tono usable en esta toma. No se inventa un resultado.</p>
          )}
          <ol className="note-closeness">
            {comparison.notes.map((note) => (
              <li key={note.index}>
                {noteName(note.targetMidi)}: {note.label}
              </li>
            ))}
          </ol>
        </div>
      )}
      <button
        type="button"
        disabled={!recorder.blob || isBusy}
        onClick={() => {
          if (!recorder.blob) return
          void saveBaseline({
            id: crypto.randomUUID(),
            kind: 'baseline',
            melodyId: BASELINE_MELODY_ID,
            createdAt: new Date().toISOString(),
            mimeType: recorder.mimeType,
            blob: recorder.blob,
            pitchSummary: comparison
              ? {
                  voicedMs: comparison.voicedMs,
                  onTargetMs: comparison.onTargetMs,
                  unusable: comparison.unusable,
                }
              : null,
          }).then(() => navigate('/rango'))
        }}
      >
        Aceptar esta toma
      </button>
      {heard && <p>Oíste la toma. Puedes aceptarla o repetirla.</p>}
      <p className="muted">Duración de la toma: unos {Math.round(melodyDurationMs(melody) / 1000)} segundos.</p>
    </section>
  )
}
