import { Suspense } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ErrorBoundary } from '../../../components/layout/ErrorBoundary'
import { ErrorFallback } from '../../../components/layout/ErrorFallback'
import { SkipLink } from '../../../components/layout/SkipLink'
import { ThemeToggle } from '../../../components/layout/ThemeToggle'
import { Highlight } from '../../../components/ui/Highlight'
import { RoughOval } from '../../../components/ui/RoughOval'
import { Skeleton } from '../../../components/ui/Skeleton'
import { PROFILE } from '../../../data/profile'
import { useSesionCaducada } from '../hooks/useSesionCaducada'
import { useSession } from '../hooks/useSession'
import { signOut } from '../services/authService'

const ENLACE = 'font-daughter text-ink hover:text-red focus-ring flex min-h-11 items-center text-lg'

/**
 * Hueco mientras llega el archivo de la página. No se parece a ninguna en
 * concreto —son un listado y un formulario, muy distintos—, así que solo marca
 * el título y un bloque de contenido, que es lo que las dos comparten.
 */
function CargandoPagina() {
  return (
    <div className="flex flex-col gap-6">
      <output className="sr-only">Cargando la página del panel</output>
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}

/**
 * Marco de /admin: cabecera propia, sin la navegación ni el pie del sitio
 * público. Los enlaces de gestión solo aparecen con sesión abierta, que es lo
 * que distingue la cabecera del login de la del panel en el diseño.
 */
export function AdminLayout() {
  const { session } = useSession()
  const navigate = useNavigate()

  // Si la sesión caduca mientras se trabaja, al login en vez de a una pantalla
  // llena de errores. Va aquí porque envuelve tanto el login como el panel.
  useSesionCaducada()

  const salir = async () => {
    await signOut()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="text-ink flex min-h-screen flex-col">
      <SkipLink />
      <header>
        <div className="mx-auto flex max-w-320 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 lg:px-17.5">
          <div className="flex items-center gap-3">
            <Link to={session ? '/admin' : '/'} className="focus-ring font-marker text-xl">
              {PROFILE.brand}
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

      {/* tabIndex -1: destino de SkipLink. Sin esto el foco no se mueve. */}
      <main
        id="contenido"
        tabIndex={-1}
        className="focus-ring mx-auto w-full max-w-320 flex-1 px-5 py-6 lg:px-17.5"
      >
        {/*
          Las páginas del panel llegan en su propio archivo (ver App.tsx), así
          que hay un instante sin nada que pintar. La cabecera de arriba ya está
          puesta, de modo que esto solo reserva el sitio del contenido.
        */}
        {/*
          Dentro del <main> y no envolviendo el layout entero: así un fallo de
          una página del panel deja la cabecera en pie, con sus enlaces y el
          botón de salir. Si envolviera todo, un error en el formulario te
          dejaría sin forma de cerrar sesión.
        */}
        <ErrorBoundary
          fallback={
            <ErrorFallback
              destino="/admin"
              destinoLabel="Volver al panel"
              idPrefijo="admin-error"
            />
          }
        >
          <Suspense fallback={<CargandoPagina />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  )
}
