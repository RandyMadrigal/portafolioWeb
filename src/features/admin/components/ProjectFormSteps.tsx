import { useFormContext } from 'react-hook-form'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import type { ProjectFormValues } from '../lib/projectSchema'

/** Qué campos vigila cada paso, para saber cuál marcar en rojo. */
const PASOS: { numero: number; titulo: string; campos: (keyof ProjectFormValues)[] }[] = [
  {
    numero: 1,
    titulo: 'Datos básicos',
    campos: ['name', 'slug', 'summary', 'description', 'technologies', 'visible', 'featured'],
  },
  { numero: 2, titulo: 'Enlaces', campos: ['repo', 'demo', 'demo_mode'] },
  { numero: 3, titulo: 'Captura o GIF', campos: ['image_path'] },
  { numero: 4, titulo: 'Flujo', campos: ['flow'] },
  { numero: 5, titulo: 'Pseudocódigo', campos: ['pseudocode'] },
]

/**
 * El formulario contado como diagrama, igual que el resto del sitio. Marca en
 * rojo el apartado que tiene errores y lleva hasta él al pulsarlo.
 *
 * El diseño dibuja además una flecha curva de vuelta desde el rombo al paso
 * que falla. Se deja fuera: su posición depende de cuál falle, y la insignia
 * roja ya dice lo mismo sin geometría dinámica.
 */
export function ProjectFormSteps({ className }: { className?: string }) {
  const {
    formState: { errors },
  } = useFormContext<ProjectFormValues>()

  const irA = (numero: number) =>
    document.getElementById(`paso-${numero}`)?.scrollIntoView({ behavior: 'smooth' })

  const hayAlgunError = Object.keys(errors).length > 0

  return (
    <nav
      aria-label="Apartados del formulario"
      className={`flex flex-col items-start ${className ?? ''}`}
    >
      <RoughOval id="pasos-inicio" className="h-12 w-28">
        inicio
      </RoughOval>

      {PASOS.map(({ numero, titulo, campos }) => {
        const falla = campos.some((campo) => errors[campo])

        return (
          <div key={numero} className="flex flex-col items-start">
            <RoughArrow id={`pasos-flecha-${numero}`} direction="down" className="ml-8 h-7 w-8" />
            <button type="button" onClick={() => irA(numero)} className="focus-ring w-48 text-left">
              <RoughBox
                id={`pasos-caja-${numero}`}
                variant={falla ? 'invalid' : 'default'}
                className="h-12 w-full"
                contentClassName="flex h-full items-center justify-between gap-2 px-3"
              >
                <span className="font-daughter text-base">
                  <span className="text-red">{numero}</span> {titulo}
                </span>
                {falla && <span className="font-marker text-red text-lg">!</span>}
              </RoughBox>
            </button>
          </div>
        )
      })}

      <RoughArrow id="pasos-flecha-fin" direction="down" className="ml-8 h-7 w-8" />
      <RoughDiamond id="pasos-decision" className="h-28 w-48">
        ¿todo válido?
      </RoughDiamond>

      <div className="flex items-center gap-1 pl-8">
        <span className="font-marker text-red text-[19px]">{hayAlgunError ? 'no' : 'sí'}</span>
        <RoughArrow id="pasos-flecha-guardar" direction="down" className="h-8 w-8" />
      </div>

      <RoughOval id="pasos-fin" variant="end" className="h-12 w-40">
        fin: guardar
      </RoughOval>
    </nav>
  )
}
