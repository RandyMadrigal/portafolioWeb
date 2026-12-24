import type { ReactNode } from 'react'
import { RoughBox } from './RoughBox'

const VARIANT_CONFIG = {
  step: { title: 'text-ink', body: 'text-soft', box: 'default' },
  stage: { title: 'text-red', body: 'text-ink', box: 'default' },
  'not-taken': { title: 'text-soft', body: 'text-soft', box: 'not-taken' },
} as const

interface FlowCardProps {
  /** Id único y estable: de aquí sale la seed para que el trazo no tiemble entre renders. */
  id: string
  /** Título corto en Marker: "PROBLEMA", "BOCETO", "buscar(ruta)". */
  title: string
  /** Lo que hace ese paso: una línea o un párrafo corto. */
  children: ReactNode
  /**
   * "step" = paso de un proceso (título en `ink`, cuerpo en `soft`).
   * "stage" = etapa del flujo de un proyecto (título en `red`, cuerpo en `ink`).
   * "not-taken" = alternativa descartada: caja discontinua y atenuada.
   */
  variant?: keyof typeof VARIANT_CONFIG
  className?: string
}

/** Caja de proceso con título: la unidad que se repite en los flujos de las páginas. */
export function FlowCard({ id, title, children, variant = 'step', className }: FlowCardProps) {
  const config = VARIANT_CONFIG[variant]

  return (
    <RoughBox
      id={id}
      variant={config.box}
      className={className}
      contentClassName="flex h-full flex-col gap-1 p-4 text-left"
    >
      {/* 19 px es el mínimo del diseño para el rojo: por debajo no llega a 4.5:1 sobre `card`. */}
      <p className={`font-marker text-[19px] ${config.title}`}>{title}</p>
      <div className={`font-daughter text-[17px] leading-relaxed ${config.body}`}>{children}</div>
    </RoughBox>
  )
}
