import type { Session } from '@supabase/supabase-js'
import { mapAuthError } from '../../../lib/errors'
import { supabase } from '../../../lib/supabase'

/**
 * Único punto de acceso a Supabase Auth. Como el resto de servicios, traduce
 * el error de Supabase a un AppError con mensaje en español.
 */

export async function signIn(email: string, password: string): Promise<Session> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw mapAuthError(error)
  return data.session
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut()
  if (error) throw mapAuthError(error)
}

export async function getSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession()
  return data.session
}

/** Avisa de cada cambio de sesión. Devuelve la función para dejar de escuchar. */
export function onAuthChange(listener: (session: Session | null) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((_evento, session) => listener(session))
  return () => data.subscription.unsubscribe()
}
