import { Navigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { RecordingPlayer } from '../components/RecordingPlayer'

export function BeforeAfterView() {
  const { ready, profile, recordings } = useAppState()
  const baseline = recordings.find((item) => item.id === profile?.baselineRecordingId)
  const after = [...recordings]
    .filter((item) => item.kind === 'after' && item.melodyId === baseline?.melodyId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .at(-1)

  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />

  return (
    <section className="page">
      <p className="kicker">Escuchar, no calificar</p>
      <h1>Antes y después</h1>
      <p>Escucha la línea de base y, si existe, una toma posterior de la misma melodía.</p>
      <div className="card">
        <h2>Antes</h2>
        {baseline ? (
          <RecordingPlayer blob={baseline.blob} />
        ) : (
          <p>Todavía no hay grabación de línea de base.</p>
        )}
      </div>
      <div className="card">
        <h2>Después</h2>
        {after ? <RecordingPlayer blob={after.blob} /> : <p>Todavía no hay una toma posterior.</p>}
      </div>
      {(baseline?.pitchSummary || after?.pitchSummary) && (
        <p>Si aparece una cifra de afinación, mide tono, no técnica ni salud.</p>
      )}
      <p>Esta comparación no dice que la voz haya mejorado en calidad.</p>
    </section>
  )
}
