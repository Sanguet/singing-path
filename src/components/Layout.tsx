import { Link, Outlet, useLocation } from 'react-router-dom'
import { APP_NAME } from '../content/copy'

export function Layout() {
  const location = useLocation()
  const hideHelp = location.pathname === '/aviso'

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">
          {APP_NAME}
        </Link>
        {!hideHelp && (
          <nav className="app-nav" aria-label="Ayuda y secciones">
            <Link to="/hoy">Hoy</Link>
            <Link to="/camino">Camino</Link>
            <Link to="/progreso">Progreso</Link>
            <Link to="/ayuda">Ayuda</Link>
            <Link to="/ajustes">Ajustes</Link>
          </nav>
        )}
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
