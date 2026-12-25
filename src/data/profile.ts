export const PROFILE = {
  name: 'Randy Madrigal',
  brand: 'Rmadrigal.Dev',
  heroEyebrow: 'proceso: conocer a',
  heroDescription:
    'Desarrollador Full Stack. Transformo ideas en flujos claros y los convierto en aplicaciones funcionales.',
  heroHighlight: 'full stack',
  /*
   * Las cuatro que cuentan la historia completa de «full stack»: interfaz,
   * lenguaje, servidor y base de datos. Va en el hero porque «Desarrollador
   * Full Stack» dice el rol pero no las herramientas, y hasta ahora no se veía
   * ni una sin bajar: quien te evalúa decide en dos segundos.
   *
   * **Escritas a mano, no sacadas de los proyectos como el filtro**, por dos
   * razones. Es una afirmación profesional tuya, no un inventario de lo que
   * usaste. Y derivarlas obligaría al hero a esperar a Supabase para pintar
   * una línea de texto: un salto de layout en lo primero que se ve.
   */
  heroStack: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
  heroPseudocode: {
    filename: 'inicio.pseudo',
    code: `si: necesitas una web entonces
  diseñar
  construir
  publicar
fin: si
devolver app.lista`,
    highlight: 'app.lista',
  },
  decisionQuestion: '¿buscas un dev full stack?',
  notTakenBox: 'mira los proyectos de todas formas',
  featuredProjectsQuestion: '¿qué quieres ver?',
  featuredProjectsNote: 'cada caja es un proceso terminado y publicado',
  /**
   * Se añade al nombre del proyecto dentro del enlace, en `sr-only`, para que
   * un lector de pantalla anuncie «Encrypt, ver el detalle del proyecto» y no
   * un nombre suelto que no dice a dónde lleva. La flecha que lo acompaña es
   * decorativa y va `aria-hidden`: dicha en voz alta solo estorba.
   */
  verDetalleProyecto: 'ver el detalle del proyecto',
  skills: {
    pseudoFilename: 'stack.pseudo',
    intro: 'Las herramientas que uso en cada paso del proceso, de la interfaz al despliegue.',
    layers: {
      interfaz: ['React', 'TypeScript', 'Tailwind', 'Motion'],
      servidor: ['Node.js', 'Express', 'JWT', 'Zod'],
      datos: ['MongoDB', 'Mongoose', 'PostgreSQL'],
      deploy: ['Vercel', 'Railway', 'Git'],
    },
    enfoque:
      'Cada solución es diseñada a medida, porque cada cliente y cada proyecto tienen necesidades diferentes.',
  },
  projectsPage: {
    intro: 'Elige una tecnología y sigue el flujo hasta los proyectos que la usan.',
    filterQuestion: '¿qué tecnología te interesa?',
    notFoundHere: {
      question: '¿no está aquí?',
      text: 'Hay más repos públicos en GitHub. Mira el resto allí.',
      cta: 'Ver GitHub',
    },
    /*
     * Solo los textos fijos de la sección. Los proyectos salen de Supabase:
     * son los que no tienen marcada la casilla «Destacado» en el panel.
     */
    practice: {
      title: 'Otros proyectos',
      intro: 'Más pequeños, pero cada uno con su demo y su código a la vista.',
      empty: 'Todavía no hay proyectos en esta lista.',
      showMore: 'Ver más',
    },
  },
  about: {
    paragraphs: [
      'Soy Randy Madrigal, desarrollador full stack. Me gusta entender el problema antes de empezar a programar: plasmar ideas, diseñar flujos, pensar en las personas que usarán el producto y convertir todo eso en soluciones funcionales',
      'He trabajado en proyectos que van desde plataformas de catálogos para negocios locales hasta aplicaciones con procesos automatizados. Disfruto involucrarme en cada etapa del desarrollo, desde la idea inicial hasta su implementación. Ahora busco aportar y seguir construyendo productos que resuelvan problemas reales',
    ],
    photoCaption: 'Randy Madrigal',
    howIWork: {
      title: 'Flujo de trabajo',
      start: 'idea',
      sketch: { title: 'boceto', detail: 'Diseño' },
      build: { title: 'construir', detail: 'Stack tecnológico' },
      question: '¿funciona bien?',
      fix: { title: 'probar y corregir', detail: 'otra vuelta, sin prisa' },
      backNote: 'vuelve a construir',
      end: 'publicar',
    },
  },
  /**
   * El CV, servido desde `public/`. El enlace de descarga aparece solo en el
   * contacto de Inicio cuando esto no es `null` (ver 'Contacto' en CLAUDE.md).
   */
  cvPath: '/cv.pdf' as string | null,
  /**
   * La pantalla que sale cuando algo revienta de verdad (`ErrorBoundary`), no
   * cuando una dirección no existe: para eso está `notFound`.
   *
   * El texto no dice qué falló a propósito. El mensaje técnico va a la consola
   * en desarrollo.
   */
  error: {
    eyebrow: 'proceso: algo se rompió',
    title: 'Esta parte del sitio dejó de responder.',
    help: 'No es culpa tuya. Suele arreglarse volviendo a empezar; si vuelve a pasar, escríbeme.',
    end: 'fin: volver a empezar',
    note: 'si ves esto, algo se me escapó',
    pseudoFilename: 'error.pseudo',
    pseudocode: `intentar
  pintar(página)
si algo falla entonces
  mostrar(esta caja)
fin si`,
  },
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
  admin: {
    login: {
      eyebrow: 'proceso: iniciar sesión',
      title: 'Entrar al panel',
      lead: 'Solo para Randy. Desde aquí se crean, ordenan y publican los proyectos del portafolio.',
      visitar: { title: 'visitar(/admin)', detail: 'la ruta está protegida' },
      question: '¿hay una sesión abierta?',
      notTaken: { title: 'ir(panel)', detail: 'hoy no hay sesión' },
      end: 'fin: al panel',
      note: 'tras 5 intentos, espera un minuto',
      pseudoFilename: 'login.pseudo',
      pseudocode: `si credenciales válidas entonces
  ir(next o /admin)
si no
  mostrar(error)
  limpiar(clave)
fin si`,
    },
    panel: {
      eyebrow: 'proceso: administrar proyectos',
      title: 'Mis proyectos',
      lead: 'El orden de esta lista es el orden del sitio. Lo que ocultes deja de verse al instante.',
      leadHighlight: 'orden del sitio',
      publicados: 'Publicados',
      ocultos: 'Ocultos',
      ocultosNota: 'no aparecen en el sitio, pero no se pierden',
      note: '↑ ↓ para reordenar',
      start: 'inicio del sitio',
      end: 'fin: sitio al día',
      pseudoFilename: 'panel.pseudo',
      pseudocode: `para cada proyecto en lista
  si visible entonces
    mostrar(en este orden)
  fin si
fin para`,
    },
  },
  contactQuestion: '¿tienes un proyecto en mente?',
  contactText: 'Cuéntame qué necesitas  y vemos cómo puedo ayudarte.',
  contactLinks: {
    github: 'https://github.com/RandyMadrigal',
    email: 'rmadrigal.dev@gmail.com',
  },
  whatsappMessage: 'Hola Randy, quiero contarte sobre un proyecto.',
} as const
