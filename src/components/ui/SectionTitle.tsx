interface SectionTitleProps {
  children: string
  id?: string
  className?: string
}

export function SectionTitle({ children, id, className }: SectionTitleProps) {
  /*
   * `w-fit` y no `inline-block`: dentro de un `flex-col` el inline-block se
   * estira a todo el ancho y el subrayado rojo salía mucho más largo que el
   * título. `w-fit` tampoco cambia la alineación si el título va en una fila.
   */
  return (
    <div data-flow-stop className={`w-fit ${className ?? ''}`}>
      <h2 id={id} className="font-marker text-3xl md:text-[40px]">
        {children}
      </h2>
      <svg
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="stroke-red mt-1 h-3 w-full"
        aria-hidden="true"
      >
        <path
          d="M0,6 Q5,0 10,6 T20,6 T30,6 T40,6 T50,6 T60,6 T70,6 T80,6 T90,6 T100,6"
          fill="none"
          strokeWidth={4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
