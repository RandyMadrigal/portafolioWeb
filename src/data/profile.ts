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
  projectsPage: {
    intro: 'Elige una tecnología y sigue el flujo hasta los proyectos que la usan.',
    filterQuestion: '¿qué tecnología te interesa?',
    filterOptions: ['React', 'TypeScript', 'Express', 'MongoDB'],
    notFoundHere: {
      question: '¿no está aquí?',
      text: 'Hay más repos públicos en GitHub. Mira el resto allí.',
    },
    practice: {
      title: 'Proyectos de práctica',
      intro: 'Los primeros pasos con React, cada uno con su demo.',
      pseudoFilename: 'práctica.pseudo',
      items: [
        { name: 'Lorem Previewer', comment: 'Lorem ipsum dolor sit amet.' },
        { name: 'Ipsum Machine', comment: 'Consectetur adipiscing elit.' },
        { name: 'Dolor Timer', comment: 'Sed do eiusmod tempor incididunt.' },
      ],
    },
  },
  about: {
    // PENDIENTE: textos reales.
    paragraphs: [
      'Soy Randy, desarrollador full stack. Me gusta empezar cada proyecto con papel y lápiz: dibujar las pantallas, pensar qué necesita la persona que lo va a usar y después escribir el código.',
      'He hecho desde catálogos para negocios locales hasta apps que mandan correos cada mañana. Ahora busco un equipo donde seguir construyendo productos útiles.',
    ],
    placeholderNote: '(Texto de ejemplo: aquí va tu historia.)',
    photoCaption: 'tu foto aquí',
    howIWork: {
      title: 'Cómo trabajo',
      start: 'idea',
      sketch: { title: 'boceto', detail: 'pantallas en papel' },
      build: { title: 'construir', detail: 'React + Node.js' },
      question: '¿funciona bien?',
      fix: { title: 'probar y corregir', detail: 'otra vuelta, sin prisa' },
      backNote: 'vuelve a construir',
      end: 'publicar',
    },
  },
  /** PENDIENTE: subir el CV a public/cv.pdf y poner aquí '/cv.pdf'. */
  cvPath: null as string | null,
  notFound: {
    search: { title: 'buscar(ruta)' },
    question: '¿existe la página?',
    notTaken: { title: 'mostrar(página)', detail: 'este camino no se tomó' },
    eyebrow: 'proceso: página no encontrada',
    title: 'Esta página no existe o cambió de lugar.',
    help: 'Revisa la dirección o vuelve a un camino conocido.',
    end: 'fin: de vuelta al inicio',
    note: 'el flujo se perdió aquí, pero tiene salida',
    pseudoFilename: '404.pseudo',
    pseudocode: `si página == nada entonces
  mostrar(404)
  sugerir(inicio, proyectos)
fin si`,
  },
  contactQuestion: '¿tienes un proyecto o una vacante?',
  contactLinks: {
    github: 'https://github.com/RandyMadrigal',
    linkedin: null as string | null,
  },
  whatsappMessage: 'Hola Randy, quiero contarte sobre un proyecto.',
} as const
