import { RoughOval } from './RoughOval'

interface TagProps {
  children: string
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <RoughOval
      id={`tag-${children}`}
      size="tag"
      className={`h-9 w-auto min-w-20 ${className ?? ''}`}
    >
      {children}
    </RoughOval>
  )
}
