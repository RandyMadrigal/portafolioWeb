import { useParams } from 'react-router-dom'

function ProjectFormPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <section>
      <h1 className="font-marker text-4xl">Admin: proyecto {id}</h1>
      <p className="font-daughter mt-4">
        Formulario del proyecto, con subida de captura o GIF (pendiente).
      </p>
    </section>
  )
}

export default ProjectFormPage
