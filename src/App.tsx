import { Route, Routes } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetail from './pages/ProjectDetail'
import AboutPage from './pages/AboutPage'
import NotFound from './pages/NotFound'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ProjectFormPage from './pages/admin/ProjectFormPage'

function App() {
  return (
    <div className="flex min-h-screen flex-col text-ink">
      <Navbar />
      <main className="mx-auto w-full max-w-285 flex-1 px-5 py-10 lg:px-17.5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/proyectos/:slug" element={<ProjectDetail />} />
          <Route path="/sobre-mi" element={<AboutPage />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/proyectos/:id" element={<ProjectFormPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
