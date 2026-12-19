import type { ReactNode } from 'react'

interface HighlightProps {
  children: ReactNode
  className?: string
}

/** Resalta una palabra o frase con el color `hl`, como subrayado (no relleno). */
export function Highlight({ children, className }: HighlightProps) {
  return (
    <span className={`decoration-hl underline decoration-4 underline-offset-4 ${className ?? ''}`}>
      {children}
    </span>
  )
}

/** Busca `term` dentro de `text` y lo envuelve en <Highlight>; como máximo un término por bloque. */
export function renderWithHighlight(text: string, term?: string): ReactNode {
  if (!term || !text.includes(term)) return text

  const [before, after] = text.split(term)
  return (
    <>
      {before}
      <Highlight>{term}</Highlight>
      {after}
    </>
  )
}
