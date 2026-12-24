import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSession } from '../hooks/useSession'

/**
 * Comodidad, no seguridad: esto solo evita que se vea una pantalla vacía sin
 * sesión. Quien protege los datos de verdad es RLS en Supabase, que rechaza
 * cualquier escritura que no venga del usuario de admin aunque alguien llame a
 * la API saltándose la interfaz.
 */
export function ProtectedRoute() {
  const { session, cargando } = useSession()
  const location = useLocation()

  // Sin esto se vería un parpadeo al login antes de leer la sesión guardada.
  if (cargando) {
    return <p className="font-daughter text-soft">Comprobando la sesión…</p>
  }

  if (!session) {
    const destino = `${location.pathname}${location.search}`
    return <Navigate to={`/admin/login?next=${encodeURIComponent(destino)}`} replace />
  }

  return <Outlet />
}
