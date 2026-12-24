import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ThemeToggle } from '../../../components/layout/ThemeToggle'
import { Highlight } from '../../../components/ui/Highlight'
import { RoughOval } from '../../../components/ui/RoughOval'
import { useSession } from '../hooks/useSession'
import { signOut } from '../services/authService'

const ENLACE = 'font-daughter text-ink hover:text-red focus-ring flex min-h-11 items-center text-lg'

/**
 * Marco de /admin: cabecera propia, sin la navegación ni el pie del sitio
 * público. Los enlaces de gestión solo aparecen con sesión abierta, que es lo
 * que distingue la cabecera del login de la del panel en el diseño.
 */
export function AdminLayout() {
  const { session } = useSession()
  const navigate = useNavigate()

  const salir = async () => {
    await signOut()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="text-ink flex min-h-screen flex-col">
      <header>
        <div className="mx-auto flex max-w-320 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 lg:px-17.5">
          <div className="flex items-center gap-3">
            <Link to={session ? '/admin' : '/'} className="focus-ring font-marker text-xl">
              Randy Madrigal
            </Link>
            <RoughOval id="admin-badge" size="tag" className="h-8 w-32 shrink-0">
              panel admin
            </RoughOval>
          </div>

          <nav className="flex items-center gap-5" aria-label="Panel">
            {session && (
              <NavLink to="/admin" end className={ENLACE}>
                {({ isActive }) => (isActive ? <Highlight>Proyectos</Highlight> : 'Proyectos')}
              </NavLink>
            )}

            <Link to="/" className={`${ENLACE} decoration-red underline underline-offset-4`}>
              {session ? 'Ver el sitio ↗' : '← Ver el sitio'}
            </Link>

            {session && (
              <button type="button" onClick={salir} className={ENLACE}>
                Salir
              </button>
            )}

            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-320 flex-1 px-5 py-6 lg:px-17.5">
        <Outlet />
      </main>
    </div>
  )
}
