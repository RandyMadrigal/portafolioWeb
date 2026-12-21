interface RedNoteProps {
  children: string
  /** Grados de rotación, entre -2 y -5 según el diseño. */
  rotation?: number
  className?: string
}

export function RedNote({ children, rotation = -3, className }: RedNoteProps) {
  return (
    <p
      className={`font-marker text-red inline-block text-[19px] ${className ?? ''}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {children}
    </p>
  )
}
