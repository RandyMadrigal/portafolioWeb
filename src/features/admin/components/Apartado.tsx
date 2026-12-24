import type { ReactNode } from 'react'
import { RoughBox } from '../../../components/ui/RoughBox'

interface ApartadoProps {
  numero: number
  titulo: string
  ayuda: string
  children: ReactNode
}

/** Cada bloque numerado del formulario, con su título y su línea de ayuda. */
export function Apartado({ numero, titulo, ayuda, children }: ApartadoProps) {
  return (
    /* El id es el destino al que salta la barra de pasos; scroll-mt deja sitio a la cabecera. */
    <div id={`paso-${numero}`} className="scroll-mt-24">
      <RoughBox
        id={`apartado-${numero}`}
        className="h-auto w-full"
        contentClassName="flex flex-col gap-4 p-5 sm:p-6"
      >
        <div>
          <h2 className="font-marker text-2xl">
            <span className="text-red">{numero}</span> {titulo}
          </h2>
          <p className="font-daughter text-soft text-base">{ayuda}</p>
        </div>
        {children}
      </RoughBox>
    </div>
  )
}
