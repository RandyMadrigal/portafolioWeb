import { describe, expect, it } from 'vitest'
import { nombreCanonico } from './technologies'

/**
 * Los nombres de aquí están escritos a mano a propósito, no sacados de la
 * constante del módulo: un test que lee la misma lista que vigila no prueba
 * nada (ya pasó con `projectSchema.test.ts`).
 */
describe('nombreCanonico', () => {
  it('respeta las mayúsculas propias de cada tecnología', () => {
    expect(nombreCanonico('react')).toBe('React')
    expect(nombreCanonico('typescript')).toBe('TypeScript')
    expect(nombreCanonico('mongodb')).toBe('MongoDB')
    expect(nombreCanonico('jwt')).toBe('JWT')
    expect(nombreCanonico('postgresql')).toBe('PostgreSQL')
  })

  it('no distingue cómo se escribió el original', () => {
    for (const variante of ['mongoDB', 'MONGODB', 'MongoDb', ' mongodb ']) {
      expect(nombreCanonico(variante)).toBe('MongoDB')
    }
  })

  it('ignora puntos y espacios al comparar', () => {
    expect(nombreCanonico('nodejs')).toBe('Node.js')
    expect(nombreCanonico('node.js')).toBe('Node.js')
    expect(nombreCanonico('Node JS')).toBe('Node.js')
    expect(nombreCanonico('tailwindcss')).toBe('Tailwind')
    expect(nombreCanonico('Tailwind CSS')).toBe('Tailwind')
  })

  it('deja igual lo que ya estaba bien escrito', () => {
    for (const nombre of ['React', 'TypeScript', 'Vite', 'Express', 'Cloudinary']) {
      expect(nombreCanonico(nombre)).toBe(nombre)
    }
  })

  it('pone la primera letra en mayúscula si la tecnología no está en la lista', () => {
    expect(nombreCanonico('svelte')).toBe('Svelte')
    expect(nombreCanonico('  deno  ')).toBe('Deno')
  })

  it('no toca el resto del nombre de una tecnología desconocida', () => {
    expect(nombreCanonico('nestJS')).toBe('NestJS')
    expect(nombreCanonico('pnpm workspaces')).toBe('Pnpm workspaces')
  })

  it('es idempotente: aplicarlo dos veces da lo mismo', () => {
    for (const entrada of ['react', 'mongoDB', 'svelte', 'node.js']) {
      expect(nombreCanonico(nombreCanonico(entrada))).toBe(nombreCanonico(entrada))
    }
  })

  it('respeta las siglas y los nombres en minúscula de la lista', () => {
    // Sin estas entradas, la regla de «primera letra en mayúscula» daría
    // «Html», «Css» y «Bcrypt», que no es como se escriben.
    expect(nombreCanonico('html')).toBe('HTML')
    expect(nombreCanonico('Html')).toBe('HTML')
    expect(nombreCanonico('css')).toBe('CSS')
    expect(nombreCanonico('Bcrypt')).toBe('bcrypt')
    expect(nombreCanonico('react hook form')).toBe('React Hook Form')
    expect(nombreCanonico('react-hook-form')).toBe('React Hook Form')
  })

  it('aguanta la cadena vacía sin romperse', () => {
    expect(nombreCanonico('')).toBe('')
    expect(nombreCanonico('   ')).toBe('')
  })
})
