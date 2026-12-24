import { useEffect, useId, useRef, type ReactNode } from 'react'

interface BottomSheetProps {
  open: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

/**
 * Hoja que sube desde abajo, para opciones que en móvil no caben en la página.
 *
 * Usa <dialog> nativo por lo mismo que ConfirmDialog: el foco queda dentro,
 * Escape y el gesto «atrás» de Android la cierran, y al cerrar el foco vuelve
 * al botón que la abrió. `onClose` salta en todos esos casos, así que el estado
 * de quien la usa nunca se desfasa.
 */
export function BottomSheet({ open, title, onClose, children }: BottomSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Tocar fuera también cierra. El fondo cuenta como el propio <dialog>, y su
  // contenido lo llena entero, así que un toque dentro nunca cae aquí.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const alTocar = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close()
    }
    dialog.addEventListener('click', alTocar)
    return () => dialog.removeEventListener('click', alTocar)
  }, [])

  return (
    <dialog
      ref={dialogRef}
      data-sheet
      aria-labelledby={titleId}
      onClose={onClose}
      className="bg-card text-ink border-ink mt-auto mb-0 max-h-[85dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl border-t-3 transition-transform duration-300 backdrop:bg-black/50 motion-reduce:transition-none starting:open:translate-y-full"
    >
      <div className="flex flex-col gap-4 px-5 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-marker pt-2 text-2xl leading-tight">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="focus-ring font-marker flex h-11 w-11 shrink-0 items-center justify-center text-2xl"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
