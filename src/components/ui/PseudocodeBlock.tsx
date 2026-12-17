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
  className?: string
}

function renderLineWithHighlight(line: string, highlight?: string) {
  if (!highlight || !line.includes(highlight)) return line

  const [before, after] = line.split(highlight)
  return (
    <>
      {before}
      <span className="decoration-hl underline decoration-4 underline-offset-4">{highlight}</span>
      {after}
    </>
  )
}

export function PseudocodeBlock({
  id,
  filename,
  code,
  highlight,
  className,
}: PseudocodeBlockProps) {
  const lines = code.split('\n')

  return (
    <RoughBox
      id={id}
      className={className}
      contentClassName="flex h-full flex-col gap-2 p-4 text-left"
    >
      <p className="font-marker text-red text-sm">{filename}</p>
      <div className="font-daughter flex flex-col gap-1 text-[17px] leading-relaxed">
        {lines.map((line, index) => {
          const leadingSpaces = line.match(/^ */)?.[0].length ?? 0
          const level = Math.floor(leadingSpaces / SPACES_PER_INDENT_LEVEL)
          return (
            <p key={index} style={{ paddingLeft: level * INDENT_PX_PER_LEVEL }}>
              {renderLineWithHighlight(line.trim(), highlight)}
            </p>
          )
        })}
      </div>
    </RoughBox>
  )
}
