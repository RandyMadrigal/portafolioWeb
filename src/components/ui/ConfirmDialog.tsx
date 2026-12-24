import { useEffect, useRef, type ReactNode } from 'react'
import { Button } from './Button'
import { RoughArrow } from './RoughArrow'
import { RoughBox } from './RoughBox'
import { RoughDiamond } from './RoughDiamond'

interface ConfirmDialogProps {
  open: boolean
  /** Línea pequeña de arriba: "decisión: eliminar proyecto". */
  eyebrow: string
  /**
   * La pregunta que va dentro del rombo. Es un nodo y no un texto porque el
   * nombre del proyecto va resaltado en medio de la frase, no al final:
   * `<>¿eliminar <DialogHighlight>Encrypt</DialogHighlight> para siempre?</>`
   */
  question: ReactNode
  /** Qué implica confirmar, en una o dos líneas. */
  description: string
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
}

function Label({ children }: { children: string }) {
  return <span className="font-marker text-red text-[19px]">{children}</span>
}

/** Resalta un nombre dentro de la pregunta del rombo. */
export function DialogHighlight({ children }: { children: ReactNode }) {
  return <span className="font-marker text-xl">{children}</span>
}

/**
 * Decisión sin vuelta atrás, dibujada como un rombo con sus dos salidas.
 *
 * Usa <dialog> nativo a propósito: trae gratis la trampa de foco, el cierre
 * con Escape y dejar inerte lo que hay detrás. Escribir eso a mano son cien
 * líneas y se hace mal.
 */
export function ConfirmDialog({
  open,
  eyebrow,
  question,

  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      /* "cancel" es la tecla Escape; sin esto el diálogo se cerraría solo y el estado quedaría desfasado. */
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
      className="bg-paper/85 backdrop:bg-paper/85 m-auto w-full max-w-[42rem] bg-transparent p-5"
    >
      <RoughBox
        id="confirm-dialog"
        className="h-auto w-full"
        contentClassName="flex flex-col gap-6 p-6 sm:p-8"
      >
        <p className="font-daughter text-soft text-lg">{eyebrow}</p>

        <div className="grid grid-cols-1 items-center gap-x-3 gap-y-5 sm:grid-cols-[auto_1fr_auto]">
          <Label>no</Label>
          <RoughDiamond id="confirm-dialog-question" className="mx-auto h-40 w-full max-w-md">
            <span className="font-daughter text-lg">{question}</span>
          </RoughDiamond>
          <Label>sí</Label>

          {/* Las flechas solo existen cuando hay tres columnas que conectar. */}
          <RoughArrow
            id="confirm-dialog-arrow-no"
            direction="elbow-down-left"
            className="hidden h-28 w-16 sm:block"
          />
          <p className="font-daughter max-w-[42ch] justify-self-center text-center text-lg leading-relaxed">
            {description}
          </p>
          <RoughArrow
            id="confirm-dialog-arrow-yes"
            direction="elbow-down-right"
            className="hidden h-28 w-16 sm:block"
          />

          <Button id="confirm-dialog-cancel" variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <span className="hidden sm:block" />
          <Button id="confirm-dialog-confirm" variant="secondary" onClick={onConfirm}>
            <span className="text-red">{confirmLabel}</span>
          </Button>
        </div>
      </RoughBox>
    </dialog>
  )
}
