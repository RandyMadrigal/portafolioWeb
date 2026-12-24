import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog, DialogHighlight } from '../../components/ui/ConfirmDialog'
import { PseudocodeBlock } from '../../components/ui/PseudocodeBlock'
import { RedNote } from '../../components/ui/RedNote'
import { RoughArrow } from '../../components/ui/RoughArrow'
import { RoughBox } from '../../components/ui/RoughBox'
import { RoughOval } from '../../components/ui/RoughOval'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { Toast } from '../../components/ui/Toast'
import { PROFILE } from '../../data/profile'
import { ProjectRow } from '../../features/admin/components/ProjectRow'
import { ProjectRowSkeleton } from '../../features/admin/components/ProjectRowSkeleton'
import {
  useAdminProjects,
  useDeleteProject,
  useReorderProjects,
  useUpdateProject,
} from '../../features/admin/hooks/useAdminProjects'
import { contar, moverEntreVisibles, type Direccion } from '../../features/admin/lib/reordenar'
import { useConteoProyectos } from '../../hooks/useConteoProyectos'
import { renderWithHighlight } from '../../components/ui/Highlight'
import type { Project } from '../../types/project'

const PANEL = PROFILE.admin.panel

interface Aviso {
  variant: 'success' | 'error'
  message: string
  highlight?: string
}

function Dashboard() {
  const { data: proyectos, isLoading, isError, error, refetch } = useAdminProjects()

  /*
   * Filas del esqueleto: tantas como proyectos hubo la última vez. Estaba
   * clavado en 3 mientras la lista ya iba por diez, así que al cargar aparecían
   * siete filas de golpe.
   */
  const cuantos = useConteoProyectos('panel', proyectos?.length)
  const reordenar = useReorderProjects()
  const actualizar = useUpdateProject()
  const eliminar = useDeleteProject()

  const [aviso, setAviso] = useState<Aviso | null>(null)
  const [porEliminar, setPorEliminar] = useState<Project | null>(null)

  const ocupado = reordenar.isPending || actualizar.isPending || eliminar.isPending
  const lista = proyectos ?? []
  const visibles = lista.filter((proyecto) => proyecto.visible)
  const ocultos = lista.filter((proyecto) => !proyecto.visible)
  const { visibles: nVisibles, ocultos: nOcultos, destacados } = contar(lista)

  const fallo = (message: string) => setAviso({ variant: 'error', message })

  const mover = (project: Project, direccion: Direccion) => {
    const orden = moverEntreVisibles(lista, project.id, direccion)
    if (!orden) return
    reordenar.mutate(orden, {
      onSuccess: () => setAviso({ variant: 'success', message: 'Orden actualizado' }),
      onError: (e) => fallo(e.message),
    })
  }

  const alternarVisible = (project: Project) => {
    actualizar.mutate(
      { id: project.id, cambios: { visible: !project.visible } },
      {
        onSuccess: () =>
          setAviso({
            variant: 'success',
            message: project.visible ? 'Ya no se ve en el sitio:' : 'Visible en el sitio:',
            highlight: project.name,
          }),
        onError: (e) => fallo(e.message),
      },
    )
  }

  const confirmarBorrado = () => {
    if (!porEliminar) return
    const nombre = porEliminar.name
    eliminar.mutate(porEliminar.id, {
      onSuccess: () =>
        setAviso({ variant: 'success', message: 'Proyecto eliminado:', highlight: nombre }),
      onError: (e) => fallo(e.message),
    })
    setPorEliminar(null)
  }

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-10">
        <div className="flex flex-col items-start gap-4 xl:flex-1">
          <p className="font-daughter text-soft text-lg">{PANEL.eyebrow}</p>
          <h1 className="font-marker text-4xl md:text-6xl">{PANEL.title}</h1>
          <p className="font-daughter max-w-[55ch] text-[19px] leading-relaxed">
            {renderWithHighlight(PANEL.lead, PANEL.leadHighlight)}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button id="admin-nuevo" to="/admin/proyectos/nuevo">
              + Nuevo proyecto
            </Button>
            <p className="font-daughter text-soft text-base">
              {nVisibles} {nVisibles === 1 ? 'visible' : 'visibles'} · {nOcultos}{' '}
              {nOcultos === 1 ? 'oculto' : 'ocultos'} · {destacados}{' '}
              {destacados === 1 ? 'destacado' : 'destacados'}
            </p>
          </div>
        </div>

        <PseudocodeBlock
          id="panel-pseudocode"
          filename={PANEL.pseudoFilename}
          code={PANEL.pseudocode}
          className="w-full xl:w-80"
        />
      </section>

      {isLoading && (
        <section className="flex flex-col gap-4">
          {Array.from({ length: cuantos }).map((_, index) => (
            <ProjectRowSkeleton key={index} index={index} />
          ))}
          <output className="sr-only">Cargando tus proyectos…</output>
        </section>
      )}

      {isError && (
        <RoughBox
          id="admin-error"
          className="h-auto w-full"
          contentClassName="flex flex-col items-start gap-3 p-6"
        >
          <p className="font-daughter">{error.message}</p>
          <Button id="admin-reintentar" variant="secondary" onClick={() => refetch()}>
            Reintentar
          </Button>
        </RoughBox>
      )}

      {!isLoading && !isError && (
        <>
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <SectionTitle>{PANEL.publicados}</SectionTitle>
              {visibles.length > 1 && <RedNote>{PANEL.note}</RedNote>}
            </div>

            {visibles.length === 0 ? (
              <p className="font-daughter text-soft">
                Todavía no hay ningún proyecto publicado. Crea el primero.
              </p>
            ) : (
              <>
                <RoughOval id="admin-inicio" className="h-12 w-48">
                  {PANEL.start}
                </RoughOval>

                {visibles.map((project, indice) => (
                  <div key={project.id} className="flex flex-col gap-2">
                    <RoughArrow
                      id={`admin-arrow-${project.id}`}
                      direction="down"
                      className="ml-14 h-8 w-8"
                    />
                    <ProjectRow
                      project={project}
                      posicion={indice + 1}
                      puedeSubir={indice > 0}
                      puedeBajar={indice < visibles.length - 1}
                      ocupado={ocupado}
                      onMover={(direccion) => mover(project, direccion)}
                      onAlternarVisible={() => alternarVisible(project)}
                      onEliminar={() => setPorEliminar(project)}
                    />
                  </div>
                ))}

                <RoughArrow id="admin-arrow-fin" direction="down" className="ml-14 h-8 w-8" />
                <RoughOval id="admin-fin" variant="end" className="h-12 w-52">
                  {PANEL.end}
                </RoughOval>
              </>
            )}
          </section>

          {ocultos.length > 0 && (
            <section className="flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <SectionTitle>{PANEL.ocultos}</SectionTitle>
                <p className="font-daughter text-soft text-base">{PANEL.ocultosNota}</p>
              </div>

              {ocultos.map((project) => (
                <ProjectRow
                  key={project.id}
                  project={project}
                  posicion={null}
                  puedeSubir={false}
                  puedeBajar={false}
                  ocupado={ocupado}
                  onMover={() => undefined}
                  onAlternarVisible={() => alternarVisible(project)}
                  onEliminar={() => setPorEliminar(project)}
                />
              ))}
            </section>
          )}
        </>
      )}

      {aviso && (
        <Toast
          variant={aviso.variant}
          message={aviso.message}
          highlight={aviso.highlight}
          onClose={() => setAviso(null)}
        />
      )}

      <ConfirmDialog
        open={porEliminar !== null}
        eyebrow="decisión: eliminar proyecto"
        question={
          <>
            ¿eliminar <DialogHighlight>{porEliminar?.name}</DialogHighlight> para siempre?
          </>
        }
        description="Se borran sus datos y su captura. Si solo quieres que no se vea, mejor ocúltalo."
        cancelLabel="No, cancelar"
        confirmLabel="Sí, eliminar"
        onCancel={() => setPorEliminar(null)}
        onConfirm={confirmarBorrado}
      />
    </div>
  )
}

export default Dashboard
