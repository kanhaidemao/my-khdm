import { Navigate, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import { RouteTransitionProvider } from './components/RouteTransition'
import HomePage from './pages/HomePage'
import ProjectSeriesPage from './pages/ProjectSeriesPage'
import ProjectDetailPage from './pages/ProjectDetailPage'

export default function App() {
  return (
    <RouteTransitionProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/series/:slug" element={<ProjectSeriesPage />} />
        <Route path="/project/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </RouteTransitionProvider>
  )
}
