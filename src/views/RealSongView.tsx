import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { stopMelodyModel } from '../audio/model'
import { useAppState } from '../app/app-state-context'
import { RecordingPlayer } from '../components/RecordingPlayer'
import { StopButton } from '../components/StopButton'
import { KARAFUN_LIMITS } from '../content/copy'
import { buildExternalPractice } from '../domain/external-practice'
import { useRecorder } from '../hooks/useRecorder'

export function RealSongView() {
  const {
    ready,
    profile,
    practices,
    recordings,
    realSongUnlocked,
    savePractice,
    persistRecording,
    setHealthContext,
    lockRealSong,
  } = useAppState()
  const recorder = useRecorder()
  const navigate = useNavigate()
  const [songName, setSongName] = useState('')
  const [appName, setAppName] = useState('KaraFun')
  const [scoreText, setScoreText] = useState('')
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (profile?.onboardingCompletedAt && !realSongUnlocked) setHealthContext('real_song')
  }, [profile?.onboardingCompletedAt, realSongUnlocked, setHealthContext])

  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />
  if (!realSongUnlocked) return <Navigate to="/salud" replace />

  return (
    <section className="page">
      <p className="kicker">Fuera de la secuencia diaria</p>
      <h1>Canción real (opcional)</h1>
      <p>
        Esta práctica queda fuera de la secuencia diaria. No sustituye salud, calentamiento, foco ni
        la melodía corta.
      </p>
      <p>
        Para una canción real, sobre todo en inglés o en japonés, la recomendación es KaraFun, como
        apoyo externo. No hay integración.
      </p>
      <ul>
        {KARAFUN_LIMITS.map((limit) => (
          <li key={limit}>{limit}</li>
        ))}
      </ul>
      <p>
        Si grabas mientras suena la pista, el archivo puede incluir esa pista. Singing Path no importa
        el audio de KaraFun: solo guarda lo que captó el micrófono en esta toma.
      </p>
      <p>{recorder.explanation}</p>
      <div className="button-row">
        {recorder.status !== 'recording' ? (
          <button
            type="button"
            onClick={() => {
              stopMelodyModel()
              void recorder.start()
            }}
          >
            Grabar en Singing Path
          </button>
        ) : (
          <button type="button" onClick={() => void recorder.stop()}>
            Detener
          </button>
        )}
        <button type="button" className="secondary" onClick={() => recorder.reset()}>
          Repetir
        </button>
      </div>
      {recorder.error && <p role="alert">{recorder.error}</p>}
      {recorder.blob && <RecordingPlayer blob={recorder.blob} />}
      <label>
        Nombre de la canción
        <input value={songName} onChange={(event) => setSongName(event.target.value)} />
      </label>
      <label>
        App externa
        <input value={appName} onChange={(event) => setAppName(event.target.value)} />
      </label>
      <label>
        Puntaje opcional
        <input value={scoreText} onChange={(event) => setScoreText(event.target.value)} />
      </label>
      <StopButton
        onStop={() => {
          recorder.stopAll()
          lockRealSong()
          navigate('/parada')
        }}
      />
      <button
        type="button"
        onClick={() => {
          if (!recorder.blob || !songName.trim()) {
            setMessage('Hace falta la grabación hecha aquí y el nombre de la canción.')
            return
          }
          const recordingId = crypto.randomUUID()
          void persistRecording({
            id: recordingId,
            kind: 'external_practice',
            melodyId: 'external-local',
            createdAt: new Date().toISOString(),
            mimeType: recorder.mimeType,
            blob: recorder.blob,
            pitchSummary: null,
          }).then(() =>
            savePractice(
              buildExternalPractice({
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                songName,
                externalAppName: appName,
                scoreText,
                recordingId,
              }),
            ),
          )
          setMessage('Práctica guardada. Un puntaje vacío no es un cero ni un fallo.')
        }}
      >
        Guardar práctica
      </button>
      {message && <p>{message}</p>}
      <h2>Prácticas guardadas</h2>
      <ul>
        {practices.map((practice) => {
          const recording = recordings.find((item) => item.id === practice.recordingId)
          return (
            <li key={practice.id}>
              {practice.songName} · {practice.externalAppName}
              {practice.scoreText ? ` · puntaje anotado: ${practice.scoreText}` : ' · sin puntaje'}
              {recording && <RecordingPlayer blob={recording.blob} />}
            </li>
          )
        })}
      </ul>
      <p>
        <Link to="/hoy">Volver al plan de hoy</Link>
      </p>
    </section>
  )
}
