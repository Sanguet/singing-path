import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { APP_NAME } from '../content/copy'
import { OnboardingProgress } from './OnboardingProgress'

const NAV_ITEMS = [
  { to: '/hoy', label: 'Hoy' },
  { to: '/camino', label: 'Camino' },
  { to: '/progreso', label: 'Progreso' },
  { to: '/ayuda', label: 'Ayuda' },
  { to: '/ajustes', label: 'Ajustes' },
] as const

export function Layout() {
  const location = useLocation()
  const { profile } = useAppState()
  const onboardingDone = Boolean(profile?.onboardingCompletedAt)
  const showNav = onboardingDone && location.pathname !== '/aviso'

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="app-header">
        <NavLink to="/" className="brand">
          {APP_NAME}
          <small>Práctica en este equipo</small>
        </NavLink>
        {showNav && (
          <nav className="app-nav" aria-label="Ayuda y secciones">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main className="app-main" id="contenido">
        {!onboardingDone && <OnboardingProgress pathname={location.pathname} />}
        <Outlet />
      </main>
      <footer className="app-footer">
        Práctica local. Los datos no salen de este equipo.
      </footer>
    </div>
  )
}
