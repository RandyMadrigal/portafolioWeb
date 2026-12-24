import type { ReactNode } from 'react'

interface FormFieldProps {
  /** Debe coincidir con el id del control que envuelve, para que la etiqueta lo active. */
  htmlFor: string
  label: string
  /** El RoughInput, RoughTextarea o control que toque. */
  children: ReactNode
  /**
   * Mensaje de error. Si viene, se muestra en rojo bajo el campo y el control
   * debería recibir `invalid` para que su trazo también se dibuje en rojo.
   */
  error?: string
  /**
   * Pista bajo el campo: la URL que resultará del slug, el contador de
   * caracteres del resumen… Se oculta mientras haya error, para no competir.
   */
  hint?: ReactNode
  className?: string
}

/** Etiqueta + control + error, con la misma estructura en todo el panel. */
export function FormField({ htmlFor, label, children, error, hint, className }: FormFieldProps) {
  const errorId = `${htmlFor}-error`

  return (
    <div className={`flex flex-col gap-1 ${className ?? ''}`}>
      <label htmlFor={htmlFor} className="font-daughter text-soft text-base">
        {label}
      </label>

      {children}

      {error ? (
        /* role="alert" para que un lector de pantalla lo anuncie al aparecer. */
        <p id={errorId} role="alert" className="font-daughter text-red text-base">
          · {error}
        </p>
      ) : (
        hint && <div className="font-daughter text-soft text-base">{hint}</div>
      )}
    </div>
  )
}
