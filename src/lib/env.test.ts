import { describe, expect, it } from 'vitest'
import { validarEnv } from './env'

const VALIDO = {
  VITE_SUPABASE_URL: 'https://abcdefgh.supabase.co',
  VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc123',
  VITE_WHATSAPP_NUMBER: '18095550123',
}

describe('validarEnv', () => {
  it('acepta una configuración completa y correcta', () => {
    const r = validarEnv(VALIDO)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.env.VITE_WHATSAPP_NUMBER).toBe('18095550123')
  })

  it('acepta que falte el número de WhatsApp', () => {
    expect(validarEnv({ ...VALIDO, VITE_WHATSAPP_NUMBER: undefined }).ok).toBe(true)
    expect(validarEnv({ ...VALIDO, VITE_WHATSAPP_NUMBER: '' }).ok).toBe(true)
  })

  /*
   * La comprobación que de verdad importa: la clave secreta se salta RLS y no
   * puede acabar en el bundle. Si esto deja de fallar, cualquiera con el sitio
   * abierto puede escribir en la base.
   */
  it('rechaza la clave secreta de Supabase', () => {
    const r = validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_abc123' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errores[0]).toMatch(/clave secreta/)
  })

  it('rechaza una URL que no lo es', () => {
    for (const url of ['no-es-una-url', '', 'abcdefgh.supabase.co']) {
      expect(validarEnv({ ...VALIDO, VITE_SUPABASE_URL: url }).ok).toBe(false)
    }
  })

  it('rechaza que falte la clave pública', () => {
    expect(validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: '' }).ok).toBe(false)
    expect(validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: undefined }).ok).toBe(false)
  })

  it('rechaza un número de WhatsApp con + o espacios', () => {
    for (const n of ['+18095550123', '1809 555 0123', '123', 'abcdefgh', '1234567890123456']) {
      expect(validarEnv({ ...VALIDO, VITE_WHATSAPP_NUMBER: n }).ok).toBe(false)
    }
  })

  /*
   * Los errores salen todos juntos. Antes, con Zod, también: quien configura el
   * proyecto los arregla de una vez en lugar de uno por recarga.
   */
  it('informa de los tres fallos a la vez', () => {
    const r = validarEnv({
      VITE_SUPABASE_URL: 'mal',
      VITE_SUPABASE_PUBLISHABLE_KEY: '',
      VITE_WHATSAPP_NUMBER: '+1',
    })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errores).toHaveLength(3)
  })

  it('nombra la variable en cada mensaje', () => {
    const r = validarEnv({})
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errores.join('\n')).toContain('VITE_SUPABASE_URL')
      expect(r.errores.join('\n')).toContain('VITE_SUPABASE_PUBLISHABLE_KEY')
    }
  })

  /*
   * Las claves de los proyectos antiguos son JWT, no cadenas con prefijo. Mirar
   * solo `sb_secret_` dejaba pasar la que más daño hace, porque
   * `service_role` se salta RLS entero y acabaría dentro del bundle.
   */
  describe('clave secreta en formato JWT (proyectos antiguos)', () => {
    const jwtCon = (rol: string) => {
      const b64 = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, '')
      return `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ role: rol })}.firma-de-mentira`
    }

    it('rechaza un JWT que declara service_role', () => {
      const r = validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: jwtCon('service_role') })
      expect(r.ok).toBe(false)
      if (!r.ok) expect(r.errores.join('')).toContain('clave secreta')
    })

    it('acepta el JWT anon, que es el público de esos proyectos', () => {
      const r = validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: jwtCon('anon') })
      expect(r.ok).toBe(true)
    })

    it('no se atraganta con una clave que no es un JWT', () => {
      for (const clave of ['sb_publishable_abc123', 'a.b.c', '...', 'eyJ-roto']) {
        expect(validarEnv({ ...VALIDO, VITE_SUPABASE_PUBLISHABLE_KEY: clave }).ok).toBe(true)
      }
    })
  })
})
