import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppStateProvider } from './app/AppState'
import { Layout } from './components/Layout'
import { BaselineView } from './views/BaselineView'
import { BeforeAfterView } from './views/BeforeAfterView'
import { ClosingView } from './views/ClosingView'
import { DisclaimerView } from './views/DisclaimerView'
import { FocusView } from './views/FocusView'
import { HealthView } from './views/HealthView'
import { HelpView } from './views/HelpView'
import { HonestStartView } from './views/HonestStartView'
import { ProgressView } from './views/ProgressView'
import { RangeView } from './views/RangeView'
import { RealSongView } from './views/RealSongView'
import { RoadmapView } from './views/RoadmapView'
import { SettingsView } from './views/SettingsView'
import { SongView } from './views/SongView'
import { StartView } from './views/StartView'
import { StopView } from './views/StopView'
import { TodayView } from './views/TodayView'
import { WarmupView } from './views/WarmupView'

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<StartView />} />
            <Route path="/aviso" element={<DisclaimerView />} />
            <Route path="/salud" element={<HealthView />} />
            <Route path="/parada" element={<StopView />} />
            <Route path="/inicio-honesto" element={<HonestStartView />} />
            <Route path="/linea-de-base" element={<BaselineView />} />
            <Route path="/rango" element={<RangeView />} />
            <Route path="/hoy" element={<TodayView />} />
            <Route path="/sesion/calentamiento" element={<WarmupView />} />
            <Route path="/sesion/foco" element={<FocusView />} />
            <Route path="/sesion/cancion" element={<SongView />} />
            <Route path="/sesion/cierre" element={<ClosingView />} />
            <Route path="/progreso" element={<ProgressView />} />
            <Route path="/antes-y-despues" element={<BeforeAfterView />} />
            <Route path="/ayuda" element={<HelpView />} />
            <Route path="/ajustes" element={<SettingsView />} />
            <Route path="/cancion-real" element={<RealSongView />} />
            <Route path="/camino" element={<RoadmapView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  )
}
