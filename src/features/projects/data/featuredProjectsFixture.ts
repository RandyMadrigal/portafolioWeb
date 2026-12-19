import type { Project } from '../types'

/**
 * DATOS DE PRUEBA (lorem ipsum) — el proyecto de Supabase todavía no existe
 * debe leer de ahí en vez de este archivo; este archivo se borra entonces.
 */
export const FEATURED_PROJECTS_FIXTURE: Project[] = [
  {
    id: 'fixture-1',
    name: 'Lorem Ipsum App',
    slug: 'lorem-ipsum-app',
    summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    repo: 'lorem-ipsum-app',
    demo: 'https://example.com/lorem-ipsum-app',
    technologies: ['React', 'TypeScript', 'Tailwind'],
    imagePath: null,
    featured: true,
    embedDemo: true,
    visible: true,
    sortOrder: 0,
  },
  {
    id: 'fixture-2',
    name: 'Dolor Sit Tracker',
    slug: 'dolor-sit-tracker',
    summary: 'Sed do eiusmod tempor incididunt ut labore et dolore magna.',
    repo: 'dolor-sit-tracker',
    demo: 'https://example.com/dolor-sit-tracker',
    technologies: ['React', 'Express', 'MongoDB'],
    imagePath: null,
    featured: true,
    embedDemo: true,
    visible: true,
    sortOrder: 1,
  },
  {
    id: 'fixture-3',
    name: 'Consectetur Panel',
    slug: 'consectetur-panel',
    summary: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
    repo: 'consectetur-panel',
    demo: 'https://example.com/consectetur-panel',
    technologies: ['React', 'Express', 'PostgreSQL'],
    imagePath: null,
    featured: true,
    embedDemo: true,
    visible: true,
    sortOrder: 2,
  },
  {
    id: 'fixture-4',
    name: 'Adipiscing CLI',
    slug: 'adipiscing-cli',
    summary: 'Duis aute irure dolor in reprehenderit in voluptate velit.',
    repo: 'adipiscing-cli',
    demo: null,
    technologies: ['Node.js', 'bcrypt'],
    imagePath: null,
    featured: true,
    embedDemo: false,
    visible: true,
    sortOrder: 3,
  },
]
