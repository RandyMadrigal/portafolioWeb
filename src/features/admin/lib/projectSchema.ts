import { z } from 'zod'
import { nombreCanonico } from '../../../lib/technologies'

/**
 * Espejo en el cliente de los CHECK de la migración de `projects`.
 *
 * Esto NO es la barrera de seguridad: cualquiera puede llamar a la API sin
 * pasar por el formulario, y quien decide de verdad qué entra es Postgres.
 * Sirve para que los errores se vean al instante y no como un rechazo opaco
 * del servidor.
 *
 * Cada regla de aquí tiene su gemela en SQL. Si cambia una, cambia la otra en
 * el mismo commit.
 */

/**
 * El nombre de un repo de GitHub, o su URL entera en el GitHub de Chan. Gemelo
 * del CHECK projects_repo_formato: si cambias uno, cambia el otro en el mismo
 * commit.
 */
export const FORMATO_REPO =
  /^(?:[A-Za-z0-9._-]+|https?:\/\/github\.com\/RandyMadrigal\/[A-Za-z0-9._-]+\/?)$/i

export const LIMITES = {
  nombre: { min: 1, max: 80 },
  resumen: { max: 160 },
  descripcion: { min: 1, max: 2000 },
  repo: { min: 1, max: 100 },
  pseudocodigo: { max: 2000 },
  tecnologias: { min: 1, max: 12 },
  /**
   * La decisión va dentro de un rombo, y su zona segura es el rectángulo
   * inscrito: la mitad del ancho y la mitad del alto. Medido en pantalla, 48
   * caracteres ya se salen por las puntas. No hay CHECK equivalente en
   * Postgres: es un límite de la forma, no del dato.
   */
  decision: { max: 45 },
} as const

/** Igual que el CHECK `slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'`. */
export const PATRON_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** Mismos topes que impone el bucket project-media en la migración. */
export const IMAGEN = {
  tamanoMaximoBytes: 5 * 1024 * 1024,
  tiposPermitidos: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'],
  extensiones: ['png', 'jpg', 'jpeg', 'webp', 'gif'],
} as const

/** Las cuatro etapas que dibuja el detalle, en orden. */
export const PASOS_FLUJO = [
  { clave: 'problem', etiqueta: 'problema' },
  { clave: 'decision', etiqueta: 'decisión' },
  { clave: 'solution', etiqueta: 'solución' },
  { clave: 'result', etiqueta: 'resultado' },
] as const

export const MODOS_DEMO = ['embebida', 'media', 'enlace'] as const

/** Texto opcional: el formulario manda "" y la base de datos quiere null. */
const vacioComoNulo = z
  .string()
  .trim()
  .transform((valor) => (valor === '' ? null : valor))

export const projectSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(LIMITES.nombre.min, 'El título es obligatorio.')
      .max(LIMITES.nombre.max, `Como mucho ${LIMITES.nombre.max} caracteres.`),

    slug: z
      .string()
      .trim()
      .min(1, 'La dirección es obligatoria.')
      .regex(PATRON_SLUG, 'Solo minúsculas, números y guiones. Por ejemplo: life-goes-on.'),

    summary: vacioComoNulo.pipe(
      z
        .string()
        .max(LIMITES.resumen.max, `Como mucho ${LIMITES.resumen.max} caracteres.`)
        .nullable(),
    ),

    description: z
      .string()
      .trim()
      .min(LIMITES.descripcion.min, 'La descripción es obligatoria.')
      .max(LIMITES.descripcion.max, `Como mucho ${LIMITES.descripcion.max} caracteres.`),

    /*
     * El nombre del repo, o su URL entera **en tu propio GitHub**. Las dos
     * formas porque las dos están guardadas: siete proyectos tienen el nombre
     * y tres la URL (medido el 24 dic 2026).
     *
     * Antes aquí solo se miraba la longitud, y `repoUrl()` devolvía tal cual
     * cualquier cosa que empezara por http: un valor equivocado mandaba el
     * botón «Ver código» a otro sitio. Gemelo del CHECK projects_repo_formato.
     */
    repo: z
      .string()
      .trim()
      .min(LIMITES.repo.min, 'El repositorio es obligatorio.')
      .max(LIMITES.repo.max, `Como mucho ${LIMITES.repo.max} caracteres.`)
      .regex(
        FORMATO_REPO,
        'Pon el nombre del repo (life_goes_on) o su dirección en github.com/RandyMadrigal.',
      ),

    demo: vacioComoNulo.pipe(
      z.string().startsWith('https://', 'La dirección debe empezar con https://').nullable(),
    ),

    /*
     * Se guardan con su nombre canónico (ver `lib/technologies.ts`): escritas
     * a mano acababan mezcladas («react» y «React» en proyectos distintos).
     * La normalización va al guardar, no al validar, para que el cardinal se
     * mida sobre lo que escribió Chan.
     */
    technologies: z
      .array(z.string().trim().min(1))
      .min(LIMITES.tecnologias.min, 'Añade al menos una tecnología.')
      .max(LIMITES.tecnologias.max, `Como mucho ${LIMITES.tecnologias.max} tecnologías.`)
      .transform((tecnologias) => tecnologias.map(nombreCanonico)),

    demo_mode: z.enum(MODOS_DEMO),

    pseudocode: vacioComoNulo.pipe(
      z
        .string()
        .max(LIMITES.pseudocodigo.max, `Como mucho ${LIMITES.pseudocodigo.max} caracteres.`)
        .nullable(),
    ),

    /**
     * Gemelo del CHECK projects_flow_shape, que exige las cuatro claves si
     * flow no es nulo. Aquí se va un paso más allá: o se rellenan las cuatro
     * o ninguna, porque una etapa vacía deja un hueco en el diagrama del
     * detalle. Zod puede ser más estricto que Postgres; nunca más laxo.
     */
    flow: z
      .object({
        problem: z.string(),
        decision: z
          .string()
          .max(45, 'La decisión va dentro de un rombo: como mucho 45 caracteres.'),
        solution: z.string(),
        result: z.string(),
      })
      .transform((pasos) => {
        const limpios = {
          problem: pasos.problem.trim(),
          decision: pasos.decision.trim(),
          solution: pasos.solution.trim(),
          result: pasos.result.trim(),
        }
        return Object.values(limpios).every((texto) => texto === '') ? null : limpios
      })
      .refine(
        (flujo) => flujo === null || Object.values(flujo).every((texto) => texto !== ''),
        'Completa las cuatro etapas del flujo, o déjalas todas vacías.',
      ),

    /** Ruta dentro del bucket, no una URL. Gemelo del CHECK projects_image_path_relative. */
    image_path: z
      .string()
      .regex(/^(?![a-z]+:\/\/)(?!.*\.\.).+$/i, 'La ruta de la imagen no es válida.')
      .nullable(),

    featured: z.boolean(),
    visible: z.boolean(),
  })
  // Gemelo del CHECK `demo is not null or demo_mode = 'enlace'`.
  .refine((datos) => datos.demo !== null || datos.demo_mode === 'enlace', {
    path: ['demo_mode'],
    message: 'Sin dirección de demo, la única opción es "Solo enlace".',
  })

export type ProjectFormValues = z.input<typeof projectSchema>
export type ProjectFormOutput = z.output<typeof projectSchema>

/**
 * Validación del archivo antes de subirlo. Comprueba tipo MIME y extensión,
 * no solo uno de los dos: el navegador deduce el MIME del nombre y renombrar
 * un .exe a .png basta para engañarlo. El bucket aplica los mismos límites,
 * que es lo que de verdad protege.
 */
export const imagenSchema = z
  .instanceof(File)
  .refine(
    (archivo) => (IMAGEN.tiposPermitidos as readonly string[]).includes(archivo.type),
    'Solo JPG, PNG, WEBP o GIF.',
  )
  .refine((archivo) => {
    const extension = archivo.name.split('.').pop()?.toLowerCase() ?? ''
    return (IMAGEN.extensiones as readonly string[]).includes(extension)
  }, 'La extensión del archivo no coincide con una imagen.')
  .refine(
    (archivo) => archivo.size <= IMAGEN.tamanoMaximoBytes,
    `La imagen pesa más de ${IMAGEN.tamanoMaximoBytes / 1024 / 1024} MB.`,
  )
