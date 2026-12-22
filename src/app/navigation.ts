import type { Profile, SessionState } from '../domain/types'

export function pendingOnboardingPath(profile: Profile | null): string {
  if (!profile || !profile.disclaimerAcceptedAt) return '/aviso'
  switch (profile.onboardingStep) {
    case 'disclaimer':
      return '/aviso'
    case 'health':
      return '/salud'
    case 'honest_start':
      return '/inicio-honesto'
    case 'baseline':
      return '/linea-de-base'
    case 'range':
      return '/rango'
    default:
      return '/hoy'
  }
}

export function sessionPath(session: SessionState | null): string {
  if (!session) return '/hoy'
  switch (session.status) {
    case 'health':
      return '/salud'
    case 'warmup':
      return '/sesion/calentamiento'
    case 'focus':
      return '/sesion/foco'
    case 'song':
      return '/sesion/cancion'
    case 'closing':
      return '/sesion/cierre'
    case 'stopped_health':
      return '/parada'
    default:
      return '/hoy'
  }
}
