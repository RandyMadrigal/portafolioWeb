import { Analytics } from '@vercel/analytics/react'
import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/layout/ErrorBoundary'
import { ErrorFallback } from './components/layout/ErrorFallback'
import { PublicLayout } from './components/layout/PublicLayout'
import { AdminLayout } from './features/admin/components/AdminLayout'
import { ProtectedRoute } from './features/admin/components/ProtectedRoute'
import AboutPage from './pages/AboutPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import ProjectsPage from './pages/ProjectsPage'

/*
 * El panel se carga aparte, solo al entrar en /admin.
 *
 * Son tres páginas que usa una sola persona, pero arrastran react-hook-form y
 * Zod. Importadas aquí arriba acababan en el mismo archivo que la página de
 * inicio, así que cada visitante descargaba el formulario de administración
 * para ver un portafolio. La espera la cubre el esqueleto de AdminLayout.
 */
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Login = lazy(() => import('./pages/admin/Login'))
const ProjectFormPage = lazy(() => import('./pages/admin/ProjectFormPage'))

function App() {
  return (
    <>
      {/*
        La red de abajo del todo: envuelve las rutas enteras, así que atrapa
        también lo que falle en un layout o en la navegación, no solo dentro de
        una página. El panel tiene el suyo propio en AdminLayout, para que un
        fallo ahí conserve su cabecera y ofrezca volver al panel, no al sitio.
      */}
      <ErrorBoundary
        fallback={<ErrorFallback destino="/" destinoLabel="Volver al inicio" idPrefijo="error" />}
      >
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
      </ErrorBoundary>

      {/*
        Visitas y páginas más vistas, sin cookies ni datos personales. Solo
        envía algo en producción: en `npm run dev` no hace nada.

        El script sale de va.vercel-scripts.com, que está permitido en
        `script-src` y `connect-src` de la CSP de vercel.json. Si cambias esa
        CSP y lo quitas, Analytics deja de medir sin avisar.
      */}
      <Analytics />
    </>
  )
}

export default App
