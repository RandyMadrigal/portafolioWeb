export interface Project {
  id: string
  name: string
  slug: string
  summary: string
  repo: string
  demo: string | null
  technologies: string[]
  imagePath: string | null
  featured: boolean
  embedDemo: boolean
  visible: boolean
  sortOrder: number
}
