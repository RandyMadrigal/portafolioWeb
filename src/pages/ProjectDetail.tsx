import { useParams } from 'react-router-dom'

function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()

  return (
    <section>
      <h1 className="font-marker text-4xl">Proyecto: {slug}</h1>
      <p className="font-daughter mt-4">
        Descripción, stack, demo y código, demo embebida, README del repo (pendiente).
      </p>
    </section>
  )
}

export default ProjectDetail
