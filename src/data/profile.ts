export const PROFILE = {
  name: 'Randy Madrigal',
  heroEyebrow: 'proceso: conocer a',
  heroDescription:
    'Desarrollador full stack. Convierto ideas en flujos claros y luego en apps web con React, TypeScript y Node.js.',
  heroHighlight: 'full stack',
  heroPseudocode: {
    filename: 'inicio.pseudo',
    code: `si: necesitas una web entonces
  diseñar(boceto)
  construir(react, node)
  publicar(vercel)
fin: si
devolver app.lista`,
    highlight: 'app.lista',
  },
  decisionQuestion: '¿buscas un dev full stack?',
  notTakenBox: 'mira los proyectos de todas formas',
  featuredProjectsQuestion: '¿qué quieres ver?',
  featuredProjectsNote: 'cada caja es un proceso terminado y publicado',
  skills: {
    pseudoFilename: 'stack.pseudo',
    intro: 'Las herramientas que uso en cada paso del proceso, de la interfaz al despliegue.',
    layers: {
      interfaz: ['React', 'TypeScript', 'Tailwind', 'Motion'],
      servidor: ['Node.js', 'Express', 'JWT', 'Zod'],
      datos: ['MongoDB', 'PostgreSQL'],
      deploy: ['Vercel', 'Railway', 'Git'],
    },
  },
  contactQuestion: '¿tienes un proyecto o una vacante?',
  contactLinks: {
    github: 'https://github.com/RandyMadrigal',
    linkedin: null as string | null,
  },
  whatsappMessage: 'Hola Randy, quiero contarte sobre un proyecto.',
} as const
