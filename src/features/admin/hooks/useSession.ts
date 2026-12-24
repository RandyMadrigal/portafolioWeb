import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { getSession, onAuthChange } from '../services/authService'

/**
 * La sesión de Supabase, al día. `cargando` evita el parpadeo que haría
 * ProtectedRoute si diera por buena la ausencia de sesión antes de haberla
 * leído de localStorage.
 */
export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let montado = true

    getSession()
      .then((inicial) => {
        if (!montado) return
        setSession(inicial)
        setCargando(false)
      })
      .catch(() => {
        if (montado) setCargando(false)
      })

    const dejarDeEscuchar = onAuthChange((nueva) => {
      if (!montado) return
      setSession(nueva)
      setCargando(false)
    })

    return () => {
      montado = false
      dejarDeEscuchar()
    }
  }, [])

  return { session, cargando }
}
