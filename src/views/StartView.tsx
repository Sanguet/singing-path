import { Navigate } from 'react-router-dom'
import { pendingOnboardingPath } from '../app/navigation'
import { useAppState } from '../app/app-state-context'

export function StartView() {
  const { ready, profile } = useAppState()
  if (!ready) return <p className="page">Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to={pendingOnboardingPath(profile)} replace />
  return <Navigate to="/hoy" replace />
}
