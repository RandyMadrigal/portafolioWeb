import { useState } from 'react'
import { BottomSheet } from '../../../components/ui/BottomSheet'
import { Button } from '../../../components/ui/Button'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { PROFILE } from '../../../data/profile'
import { contarProyectos, resumenSeleccion } from '../lib/tech-filter'
import { TechCheckboxes } from './TechCheckboxes'

interface MobileTechFilterProps {
  /** Las tecnologías que se ofrecen, ya ordenadas. Salen de los proyectos. */
  opciones: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  /** Cuántos proyectos deja ver el filtro, o undefined mientras cargan. */
  count: number | undefined
  total: number | undefined
}

/** El filtro de /proyectos en móvil: una línea en la página y las casillas en una hoja. */
export function MobileTechFilter({
  opciones,
  selected,
  onChange,
  count,
  total,
}: MobileTechFilterProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className="flex flex-col gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-haspopup="dialog"
          className="focus-ring w-full text-left"
        >
          <RoughBox
            id="projects-mobile-filter"
            className="w-full"
            contentClassName="flex min-h-14 items-center justify-between gap-3 px-4 text-lg"
          >
            <span>Tecnología: {resumenSeleccion(selected)}</span>
            <RoughArrow id="projects-mobile-filter-arrow" direction="down" className="h-6 w-6" />
          </RoughBox>
        </button>

        {/* <output> lo lee en voz alta un lector de pantalla cada vez que cambia. */}
        <output className="font-daughter text-soft min-h-6 text-base">
          {count !== undefined &&
            total !== undefined &&
            (count === total
              ? `${contarProyectos(total)} en total`
              : `${count} de ${contarProyectos(total)}`)}
        </output>
      </div>

      {/* Fuera del `md:hidden`: si giras el celular con la hoja abierta, un
          <dialog> dentro de algo oculto dejaría la página bloqueada sin verse. */}
      <BottomSheet
        open={isOpen}
        title={PROFILE.projectsPage.filterQuestion}
        onClose={() => setIsOpen(false)}
      >
        <TechCheckboxes
          idPrefix="sheet-filter"
          opciones={opciones}
          selected={selected}
          onChange={onChange}
        />
        <Button id="projects-sheet-apply" onClick={() => setIsOpen(false)} className="w-full">
          {count === undefined ? 'Ver proyectos' : `Ver ${contarProyectos(count)}`}
        </Button>
      </BottomSheet>
    </>
  )
}
