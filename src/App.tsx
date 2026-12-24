import { Route, Routes } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { AdminLayout } from './features/admin/components/AdminLayout'
import { ProtectedRoute } from './features/admin/components/ProtectedRoute'
import AboutPage from './pages/AboutPage'
import Dashboard from './pages/admin/Dashboard'
import Login from './pages/admin/Login'
import ProjectFormPage from './pages/admin/ProjectFormPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import ProjectsPage from './pages/ProjectsPage'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/proyectos" element={<ProjectsPage />} />
        <Route path="/proyectos/:slug" element={<ProjectDetail />} />
        <Route path="/sobre-mi" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path="/admin/login" element={<Login />} />

        {/* Comodidad en el cliente; la seguridad real es RLS. */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/proyectos/:id" element={<ProjectFormPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
