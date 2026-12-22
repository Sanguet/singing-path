import { useMemo } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'

export function BeforeAfterView() {
  const { ready, profile, recordings } = useAppState()
  const baseline = recordings.find((item) => item.id === profile?.baselineRecordingId)
  const after = [...recordings]
    .filter((item) => item.kind === 'after' && item.melodyId === baseline?.melodyId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .at(-1)

  const baselineUrl = useMemo(
    () => (baseline ? URL.createObjectURL(baseline.blob) : null),
    [baseline],
  )
  const afterUrl = useMemo(() => (after ? URL.createObjectURL(after.blob) : null), [after])

  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />

  return (
    <section className="page">
      <p className="kicker">Escuchar, no calificar</p>
      <h1>Antes y después</h1>
      <p>Escucha la línea de base y, si existe, una toma posterior de la misma melodía.</p>
      <div className="card">
        <h2>Antes</h2>
        {baselineUrl ? <audio controls src={baselineUrl} /> : <p>Todavía no hay grabación de línea de base.</p>}
      </div>
      <div className="card">
        <h2>Después</h2>
        {afterUrl ? <audio controls src={afterUrl} /> : <p>Todavía no hay una toma posterior.</p>}
      </div>
      {(baseline?.pitchSummary || after?.pitchSummary) && (
        <p>Si aparece una cifra de afinación, mide tono, no técnica ni salud.</p>
      )}
      <p>Esta comparación no dice que la voz haya mejorado en calidad.</p>
    </section>
  )
}
