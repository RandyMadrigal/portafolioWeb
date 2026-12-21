import { renderWithHighlight } from './Highlight'
import { RoughBox } from './RoughBox'

const INDENT_PX_PER_LEVEL = 20
const SPACES_PER_INDENT_LEVEL = 2

interface PseudocodeBlockProps {
  id: string
  /** Nombre de archivo que se muestra como título, p. ej. "inicio.pseudo". */
  filename: string
  /** Código con saltos de línea; la sangría se calcula a partir de los espacios iniciales de cada línea. */
  code: string
  /** Una palabra o frase exacta que se resalta con el color `hl` (como máximo una por bloque). */
  highlight?: string
  /** "compact" = texto más chico, para notas flotantes pequeñas (p. ej. junto al hero). */
  size?: 'default' | 'compact'
  className?: string
}

export function PseudocodeBlock({
  id,
  filename,
  code,
  highlight,
  size = 'default',
  className,
}: PseudocodeBlockProps) {
  const lines = code.split('\n')
  const codeTextSize = size === 'compact' ? 'text-md' : 'text-[17px]'
  const padding = size === 'compact' ? 'p-3' : 'p-4'

  return (
    <RoughBox
      id={id}
      className={className}
      contentClassName={`flex h-full flex-col ${padding} text-left`}
    >
      {/* Marker rojo a 14px no llega a 4.5:1 de contraste (regla de "Colores"): se deja en ink. */}
      <p className="font-marker text-ink text-sm">{filename}</p>
      <div className={`font-daughter flex flex-col leading-relaxed ${codeTextSize}`}>
        {lines.map((line, index) => {
          const leadingSpaces = line.match(/^ */)?.[0].length ?? 0
          const level = Math.floor(leadingSpaces / SPACES_PER_INDENT_LEVEL)
          return (
            <p key={index} style={{ paddingLeft: level * INDENT_PX_PER_LEVEL }}>
              {renderWithHighlight(line.trim(), highlight)}
            </p>
          )
        })}
      </div>
    </RoughBox>
  )
}
