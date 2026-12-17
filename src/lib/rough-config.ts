import type { Options } from 'roughjs/bin/core'

export const ROUGH_BASE_OPTIONS: Options = {
  roughness: 1.2,
  bowing: 1,
  fillStyle: 'solid',
}

/** Sobre el resaltador `hl` el texto va siempre en este color, también en modo oscuro. */
export const HL_TEXT_COLOR = '#1f2a44'

export const STROKE_WIDTH = {
  box: 2.8,
  diamond: 3,
  oval: 2.5,
  arrow: 2.6,
  notTaken: 2.5,
  group: 2.5,
} as const

export function getThemeColor(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim()
}

export function seedFromId(id: string): number {
  let hash = 0
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash << 5) - hash + id.charCodeAt(index)
    hash |= 0
  }
  return Math.abs(hash) || 1
}
