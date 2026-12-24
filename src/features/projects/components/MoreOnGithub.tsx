import { Button } from '../../../components/ui/Button'
import { RoughBox } from '../../../components/ui/RoughBox'
import { PROFILE } from '../../../data/profile'

const TEXTS = PROFILE.projectsPage.notFoundHere

/** Cierre de /proyectos: no es un proyecto, así que ocupa una franja y no una tarjeta. */
export function MoreOnGithub() {
  return (
    <RoughBox
      id="projects-not-found-here"
      className="h-auto w-full"
      contentClassName="flex flex-col items-start gap-3 p-6 text-left md:flex-row md:items-center md:gap-6"
    >
      <h2 className="font-marker text-xl">{TEXTS.question}</h2>
      <p className="font-daughter text-soft text-base">{TEXTS.text}</p>
      <Button
        id="projects-github-cta"
        variant="secondary"
        href={PROFILE.contactLinks.github}
        className="md:ml-auto"
      >
        Ver GitHub
      </Button>
    </RoughBox>
  )
}
