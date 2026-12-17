import { useEffect, useRef, useState } from 'react'
import rough from 'roughjs'
import type { RoughSVG } from 'roughjs/bin/svg'

type DrawFn = (rc: RoughSVG, width: number, height: number, svg: SVGSVGElement) => void

/**
 * Dibuja una forma de Rough.js dentro de un <svg>, redibujándola cuando
 * cambia el tamaño (ResizeObserver) o el tema (.dark en <html>).
 * `draw` debe venir memoizado con useCallback por el componente que lo usa.
 */
export function useRoughShape(draw: DrawFn) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [themeVersion, setThemeVersion] = useState(0)

  useEffect(() => {
    const el = svgRef.current
    if (!el) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const { width, height } = entry.contentRect
      setSize({ width, height })
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new MutationObserver(() => setThemeVersion((version) => version + 1))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = svgRef.current
    if (!el || size.width === 0 || size.height === 0) return

    while (el.firstChild) el.removeChild(el.firstChild)

    const rc = rough.svg(el)
    draw(rc, size.width, size.height, el)
  }, [size.width, size.height, themeVersion, draw])

  return svgRef
}
