import type { ComponentPropsWithRef, ReactNode } from 'react'
import { RoughBox } from './RoughBox'

interface RoughInputProps extends ComponentPropsWithRef<'input'> {
  /** Id único y estable: lo usa la etiqueta y de él sale la seed del trazo. */
  id: string
  /** Pinta el trazo en rojo. Lo decide FormField a partir del error. */
  invalid?: boolean
  /** Acción a la derecha dentro del campo, como el "mostrar" de la contraseña. */
  action?: ReactNode
}

/** Campo de texto dentro de una caja dibujada. */
export function RoughInput({ id, invalid = false, action, className, ...props }: RoughInputProps) {
  return (
    <RoughBox
      id={`input-${id}`}
      variant={invalid ? 'invalid' : 'default'}
      className={`h-13 w-full ${className ?? ''}`}
      contentClassName="flex h-full items-center gap-3 px-4"
    >
      <input
        id={id}
        aria-invalid={invalid || undefined}
        /*
          `h-full`: sin esto el input solo ocupa su línea de texto (28 px) y
          pulsar el resto de la caja dibujada no enfoca nada. El área táctil
          pasa a ser los 52 px de la caja, que es lo que pide la regla de 44 px.
          No se ve el cambio: el fondo es transparente.
        */
        className="font-daughter focus-ring text-ink placeholder:text-soft h-full min-w-0 flex-1 bg-transparent text-xl"
        {...props}
      />
      {action}
    </RoughBox>
  )
}
