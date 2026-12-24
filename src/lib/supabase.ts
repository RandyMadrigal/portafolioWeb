import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'
import { ENV } from './env'

const RECORDAR_KEY = 'portafolio.recordar-sesion'

/** localStorage salvo que el login haya dicho que no recuerde la sesión. */
function almacen(): Storage {
  try {
    return window.localStorage.getItem(RECORDAR_KEY) === '0'
      ? window.sessionStorage
      : window.localStorage
  } catch {
    return window.sessionStorage
  }
}

const almacenDeSesion = {
  getItem: (clave: string) => almacen().getItem(clave),
  setItem: (clave: string, valor: string) => almacen().setItem(clave, valor),
  removeItem: (clave: string) => {
    // Se limpia en los dos: si la casilla cambió, puede quedar rastro en el otro.
    window.localStorage.removeItem(clave)
    window.sessionStorage.removeItem(clave)
  },
}

/**
 * El único sitio del proyecto que crea el cliente de Supabase. Ningún
 * componente ni página lo importa: el acceso a datos pasa por los services/
 * de cada feature y se expone con hooks de TanStack Query.
 */
export const supabase = createClient<Database>(
  ENV.VITE_SUPABASE_URL,
  ENV.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { storage: almacenDeSesion, persistSession: true, autoRefreshToken: true } },
)

/**
 * "Recordarme" del login. Supabase guarda la sesión en el `storage` que se le
 * dé al crear el cliente, así que para que la casilla sea real y no un adorno,
 * el adaptador de arriba elige entre localStorage (sobrevive al cierre del
 * navegador) y sessionStorage (muere con la pestaña).
 *
 * Se llama ANTES de signIn, para que la sesión se escriba donde toca.
 */
export function setRecordarSesion(recordar: boolean) {
  try {
    window.localStorage.setItem(RECORDAR_KEY, recordar ? '1' : '0')
  } catch {
    // Modo privado o almacenamiento bloqueado: se queda en el valor por defecto.
  }
}
