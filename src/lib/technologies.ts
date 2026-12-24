/**
 * Nombres canónicos de las tecnologías.
 *
 * Las etiquetas se escribían a mano en el panel y acabaron mezcladas:
 * `react` y `React`, `mongodb` y `mongoDB`. El filtro de `/proyectos` compara
 * sin distinguir mayúsculas, así que seguía funcionando, pero en pantalla se
 * veían tres estilos distintos.
 *
 * La lista parte de los nombres que ya usa `src/data/profile.ts` (el filtro y
 * las habilidades), para que la etiqueta de un proyecto y la del filtro se
 * escriban igual.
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
  // Añadidas al cargar los proyectos que faltaban. Sin ellas, la función
  // capitaliza la primera letra y salen «Html», «Css» y «Bcrypt».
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
