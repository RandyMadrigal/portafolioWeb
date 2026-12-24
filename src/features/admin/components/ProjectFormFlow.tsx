import { useFormContext, useWatch } from 'react-hook-form'
import { RoughArrow } from '../../../components/ui/RoughArrow'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughDiamond } from '../../../components/ui/RoughDiamond'
import { RoughOval } from '../../../components/ui/RoughOval'
import { RoughTextarea } from '../../../components/ui/RoughTextarea'
import { LIMITES, PASOS_FLUJO, type ProjectFormValues } from '../lib/projectSchema'
import { Apartado } from './Apartado'

/** Cada etapa lleva la forma con la que se dibujará en el detalle. */
function Etiqueta({ clave, texto }: { clave: string; texto: string }) {
  const comun = 'h-11 w-36 shrink-0'

  if (clave === 'decision') {
    return (
      <RoughDiamond id={`flujo-${clave}`} className="h-16 w-36 shrink-0">
        {texto}
      </RoughDiamond>
    )
  }

  if (clave === 'result') {
    return (
      <RoughOval id={`flujo-${clave}`} variant="end" size="tag" className={comun}>
        {texto}
      </RoughOval>
    )
  }

  return (
    <RoughBox
      id={`flujo-${clave}`}
      className={comun}
      contentClassName="flex h-full items-center justify-center px-2"
    >
      <span className="font-marker text-red text-base">{texto}</span>
    </RoughBox>
  )
}

export function ProjectFormFlow() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProjectFormValues>()

  // La decisión es la única con tope: va dentro de un rombo.
  const decision = useWatch({ control, name: 'flow.decision' }) ?? ''

  return (
    <Apartado
      numero={4}
      titulo="Flujo del proyecto"
      ayuda="Se dibuja en el detalle como inicio → problema → decisión → solución → resultado → fin."
    >
      {PASOS_FLUJO.map(({ clave, etiqueta }, indice) => (
        <div key={clave} className="flex flex-col gap-2">
          {indice > 0 && (
            <RoughArrow id={`flujo-arrow-${clave}`} direction="down" className="ml-16 h-6 w-8" />
          )}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <Etiqueta clave={clave} texto={etiqueta} />
            <div className="flex w-full flex-col gap-1">
              <RoughTextarea
                id={`flow.${clave}`}
                rows={2}
                invalid={Boolean(errors.flow)}
                {...register(`flow.${clave}`)}
              />
              {clave === 'decision' && (
                <span
                  className={`font-daughter text-right text-base ${
                    decision.length > LIMITES.decision.max ? 'text-red' : 'text-soft'
                  }`}
                >
                  {decision.length} / {LIMITES.decision.max} · cabe en el rombo
                </span>
              )}
            </div>
          </div>
        </div>
      ))}

      {errors.flow && (
        <p role="alert" className="font-daughter text-red text-base">
          · {errors.flow.message}
        </p>
      )}
    </Apartado>
  )
}
