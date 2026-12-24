interface PageTitleProps {
  children: string
  className?: string
}

/** h1 de página: 48 px en móvil y 84 px en escritorio, según la escala del diseño. */
export function PageTitle({ children, className }: PageTitleProps) {
  return (
    <h1
      className={`font-marker text-5xl leading-none md:text-6xl lg:text-[84px] ${className ?? ''}`}
    >
      {children}
    </h1>
  )
}
