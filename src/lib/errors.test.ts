import { describe, expect, it } from 'vitest'
import { AppError, esErrorDeSesion, esReintentable, mapDbError } from './errors'

describe('esErrorDeSesion', () => {
  it('reconoce el token caducado de PostgREST', () => {
    expect(esErrorDeSesion(new AppError('x', 'PGRST301'))).toBe(true)
  })

  it('reconoce el 401 de Storage', () => {
    expect(esErrorDeSesion(new AppError('x', '401'))).toBe(true)
  })

  /*
   * El caso que importa: 42501 es "la sesión vale pero esta fila no es tuya".
   * Si cerrara sesión por esto, un error de RLS echaría al admin de su panel.
   */
  it('NO cierra sesión por un error de permisos (42501)', () => {
    expect(esErrorDeSesion(new AppError('x', '42501'))).toBe(false)
  })

  it('NO cierra sesión por errores de validación ni de datos', () => {
    for (const code of ['23505', '23514', '23502', 'PGRST116']) {
      expect(esErrorDeSesion(new AppError('x', code))).toBe(false)
    }
  })

  it('ignora lo que no sea un AppError', () => {
    expect(esErrorDeSesion(new Error('PGRST301'))).toBe(false)
    expect(esErrorDeSesion('PGRST301')).toBe(false)
    expect(esErrorDeSesion(null)).toBe(false)
    expect(esErrorDeSesion(undefined)).toBe(false)
  })
})

describe('mapDbError', () => {
  it('traduce la sesión caducada a un mensaje que dice qué hacer', () => {
    const error = mapDbError({ code: 'PGRST301' })
    expect(error.code).toBe('PGRST301')
    expect(error.message).toMatch(/sesión/i)
  })

  it('no reintenta una sesión caducada: insistir no la revive', () => {
    expect(esReintentable(mapDbError({ code: 'PGRST301' }))).toBe(false)
  })

  it('sí reintenta un fallo sin código, que suele ser de red', () => {
    expect(esReintentable(mapDbError({}))).toBe(true)
  })
})
