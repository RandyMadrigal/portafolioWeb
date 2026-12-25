/**
 * Nombres canónicos de las tecnologías.

 */
const NOMBRES_CANONICOS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Vite',
  'Tailwind',
  'Motion',
  'Node.js',
  'Express',
  'JWT',
  'Zod',
  'MongoDB',
  'PostgreSQL',
  'Supabase',
  'Vercel',
  'Railway',
  'Resend',
  'Cloudinary',
  'HTML',
  'CSS',
  'bcrypt',
  'React Hook Form',
]

/**
 * Clave de comparación: solo letras y números en minúscula, para que
 * `node.js`, `Node.JS` y `nodejs` lleguen al mismo nombre.
 */
function clave(nombre: string): string {
  return nombre.toLowerCase().replace(/[^a-z0-9]/g, '')
}

/**
 * Formas de escribir que no caen solas en su nombre canónico al quitarles
 * símbolos y mayúsculas. `tailwindcss` no se reduce a `tailwind`, hay que
 * decirlo a mano.
 */
const ALIAS: Record<string, string> = {
  tailwindcss: 'Tailwind',
}

const POR_CLAVE = new Map([
  ...NOMBRES_CANONICOS.map((nombre): [string, string] => [clave(nombre), nombre]),
  ...Object.entries(ALIAS).map(([escrito, nombre]): [string, string] => [clave(escrito), nombre]),
])

/**
 * Devuelve el nombre canónico de una tecnología. Si no está en la lista, al
 * menos le pone la primera letra en mayúscula, que es la regla general.
 */
export function nombreCanonico(tecnologia: string): string {
  const limpio = tecnologia.trim()
  if (limpio === '') return limpio

  const conocido = POR_CLAVE.get(clave(limpio))
  if (conocido !== undefined) return conocido

  return limpio[0].toUpperCase() + limpio.slice(1)
}

/**
 * Tecnologías que nunca se ofrecen como filtro, aunque los proyectos las usen.
 *
 * No es una lista de lo que se incluye —esa envejecería sola, que es justo el
 * problema que el filtro derivado viene a resolver— sino de lo que se descarta.
 * `HTML` y `CSS` están en casi todo y no separan nada; `Vercel` y `Render` son
 * dónde se despliega, no con qué está hecho. Nadie busca un portafolio
 * filtrando por «HTML», y estas cuatro seguirán siendo malos filtros dentro de
 * un año: por eso esta lista sí se puede fijar sin que caduque.
 */
const NO_FILTRABLES = new Set(['html', 'css', 'vercel', 'render'])

/** Si la tecnología sirve para filtrar proyectos. Ver [NO_FILTRABLES]. */
export function esFiltrable(tecnologia: string): boolean {
  return !NO_FILTRABLES.has(tecnologia.toLowerCase())
}
