import { useState, type KeyboardEvent } from 'react'
import { RoughBox } from '../../../components/ui/RoughBox'
import { RoughOval } from '../../../components/ui/RoughOval'
import { LIMITES } from '../lib/projectSchema'

interface TechnologiesFieldProps {
  value: string[]
  onChange: (tecnologias: string[]) => void
  invalid?: boolean
}

/**
 * Etiquetas que se añaden con Enter y se quitan con su ×. Guarda un array,
 * que es lo que espera la columna `technologies` (text[]).
 */
export function TechnologiesField({ value, onChange, invalid = false }: TechnologiesFieldProps) {
  const [borrador, setBorrador] = useState('')

  const lleno = value.length >= LIMITES.tecnologias.max

  const añadir = () => {
    const limpia = borrador.trim()
    if (!limpia || lleno) return

    // Si ya estaba, se limpia igual: el objetivo del usuario ya se cumple, y
    // dejar el texto parecería que la tecla no hizo nada.
    if (value.includes(limpia)) {
      setBorrador('')
      return
    }

    onChange([...value, limpia])
    setBorrador('')
  }

  const alTeclear = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === 'Enter') {
      // Si no, Enter enviaría el formulario entero.
      evento.preventDefault()
      añadir()
      return
    }
    // Retroceso con el campo vacío quita la última, como en cualquier campo de etiquetas.
    if (evento.key === 'Backspace' && borrador === '' && value.length > 0) {
      onChange(value.slice(0, -1))
    }
  }

  return (
    <RoughBox
      id="tecnologias"
      variant={invalid ? 'invalid' : 'default'}
      className="h-auto w-full"
      contentClassName="flex flex-wrap items-center gap-2 p-3"
    >
      {value.map((tecnologia) => (
        <span key={tecnologia} className="relative inline-flex">
          <RoughOval id={`tec-${tecnologia}`} size="tag" className="h-9 w-auto min-w-24 pr-6">
            {tecnologia}
          </RoughOval>
          <button
            type="button"
            onClick={() => onChange(value.filter((otra) => otra !== tecnologia))}
            aria-label={`Quitar ${tecnologia}`}
            className="font-daughter text-soft hover:text-red focus-ring absolute top-1/2 right-2 -translate-y-1/2 text-base"
          >
            ×
          </button>
        </span>
      ))}

      <input
        id="technologies"
        value={borrador}
        onChange={(evento) => setBorrador(evento.target.value)}
        onKeyDown={alTeclear}
        onBlur={añadir}
        disabled={lleno}
        placeholder={lleno ? `Máximo ${LIMITES.tecnologias.max}` : 'añadir y pulsar Enter…'}
        className="font-daughter focus-ring placeholder:text-soft min-w-40 flex-1 bg-transparent py-2 text-lg"
      />
    </RoughBox>
  )
}
