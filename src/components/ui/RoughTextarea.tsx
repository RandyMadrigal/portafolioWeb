import type { ComponentPropsWithRef } from 'react'
import { RoughBox } from './RoughBox'

interface RoughTextareaProps extends ComponentPropsWithRef<'textarea'> {
  /** Id único y estable: lo usa la etiqueta y de él sale la seed del trazo. */
  id: string
  /** Pinta el trazo en rojo. Lo decide FormField a partir del error. */
  invalid?: boolean
}

/** Área de texto para descripciones y pseudocódigo, en caja dibujada. */
export function RoughTextarea({
  id,
  invalid = false,
  className,
  rows = 4,
  ...props
}: RoughTextareaProps) {
  return (
    <RoughBox
      id={`textarea-${id}`}
      variant={invalid ? 'invalid' : 'default'}
      className={`h-auto w-full ${className ?? ''}`}
      contentClassName="flex p-3"
    >
      <textarea
        id={id}
        rows={rows}
        aria-invalid={invalid || undefined}
        className="font-daughter focus-ring text-ink placeholder:text-soft w-full resize-y bg-transparent text-lg leading-relaxed"
        {...props}
      />
    </RoughBox>
  )
}
