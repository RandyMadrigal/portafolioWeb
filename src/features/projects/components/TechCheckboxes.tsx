import { RoughCheckbox } from '../../../components/ui/RoughCheckbox'
import { PROFILE } from '../../../data/profile'
import { alternar } from '../lib/tech-filter'

interface TechCheckboxesProps {
  /** Las casillas se pintan dos veces, en la página y en la hoja: sus ids no pueden repetirse. */
  idPrefix: string
  selected: string[]
  onChange: (selected: string[]) => void
}

export function TechCheckboxes({ idPrefix, selected, onChange }: TechCheckboxesProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="sr-only">Filtrar por tecnología</legend>
      {PROFILE.projectsPage.filterOptions.map((tech) => (
        <RoughCheckbox
          key={tech}
          id={`${idPrefix}-${tech}`}
          label={tech}
          checked={selected.includes(tech)}
          onChange={() => onChange(alternar(selected, tech))}
        />
      ))}
      <RoughCheckbox
        id={`${idPrefix}-all`}
        label="Todas"
        checked={selected.length === 0}
        onChange={() => onChange([])}
      />
    </fieldset>
  )
}
