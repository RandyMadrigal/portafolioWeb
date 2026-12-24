import {
  siBun,
  siCss,
  siExpress,
  siFramer,
  siGit,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siNodedotjs,
  siPostgresql,
  siReact,
  siReacthookform,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siZod,
  siMongoose,
  type SimpleIcon,
} from 'simple-icons'

/**
 * Logotipo y color de marca de cada tecnología, del paquete `simple-icons`
 * (CC0). Las claves son los nombres canónicos de `technologies.ts`: si añades
 * uno allí, añádelo aquí o su etiqueta saldrá sin logo, que es una caída
 * prevista y no un error.
 *
 * `Motion` usa el logo de Framer porque antes se llamaba Framer Motion y
 * `simple-icons` no trae el nuevo. `bcrypt`, `Resend`, `Cloudinary` y
 * `Railway` se quedan sin logo a propósito: o no están, o su marca es un
 * cuadrado negro que no se distingue del resto.
 */
const LOGOS: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Vite: siVite,
  Tailwind: siTailwindcss,
  Motion: siFramer,
  'Node.js': siNodedotjs,
  Express: siExpress,
  JWT: siJsonwebtokens,
  Zod: siZod,
  MongoDB: siMongodb,
  Mongoose: siMongoose,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Vercel: siVercel,
  Git: siGit,
  HTML: siHtml5,
  CSS: siCss,
  'React Hook Form': siReacthookform,
  Bun: siBun,
}

export interface TechIcon {
  /** Contenido del atributo `d` del logo, en un lienzo de 24 × 24. */
  path: string
  /** Color de marca, en `#rrggbb`. */
  color: string
  /** Blanco o casi negro, el que contraste con el color de marca. */
  textColor: string
}

/** Texto sobre un color claro; el mismo `ink` que usa el resto del sitio. */
const TEXTO_OSCURO = '1f2a44'
/**
 * Fondo para las marcas que son negro puro (Vercel, Express, JWT). Con su
 * color real la pastilla se confunde con el relleno de la tarjeta en modo
 * oscuro y el badge desaparece: queda el logo flotando. Este gris se despega
 * tanto del papel claro como de la tarjeta oscura.
 */
const NEUTRO = '3d4759'
const TEXTO_CLARO = 'ffffff'

/** Contraste mínimo para texto normal (WCAG 2.1, 1.4.3). */
export const CONTRASTE_MINIMO = 4.5

/**
 * Cuánto se puede oscurecer un color de marca antes de que deje de parecerse a
 * sí mismo. No se ha llegado nunca a este tope: el peor caso de hoy, MongoDB,
 * necesita un 18 %.
 */
const MAXIMA_REDUCCION = 40

/** Luminancia relativa (WCAG 2.1, 1.4.3) de un color `rrggbb`, sin almohadilla. */
function luminancia(hex: string): number {
  const canales = [0, 2, 4].map((inicio) => {
    const valor = parseInt(hex.slice(inicio, inicio + 2), 16) / 255
    return valor <= 0.03928 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * canales[0]! + 0.7152 * canales[1]! + 0.0722 * canales[2]!
}

/** Razón de contraste entre dos colores, de 1 (iguales) a 21 (blanco y negro). */
export function contraste(unHex: string, otroHex: string): number {
  const [claro, oscuro] = [luminancia(unHex), luminancia(otroHex)].sort((a, b) => b - a)
  return (claro! + 0.05) / (oscuro! + 0.05)
}

/** El mejor de los dos colores de texto para un fondo dado. */
function textoPara(fondo: string): string {
  return contraste(fondo, TEXTO_CLARO) >= contraste(fondo, TEXTO_OSCURO)
    ? TEXTO_CLARO
    : TEXTO_OSCURO
}

function oscurecer(hex: string, factor: number): string {
  return [0, 2, 4]
    .map((inicio) =>
      Math.round(parseInt(hex.slice(inicio, inicio + 2), 16) * factor)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
}

/**
 * El color de marca, oscurecido lo justo para que algún color de texto llegue
 * al mínimo.
 *
 * Hay marcas de luminancia media —Git, Zod, MongoDB— donde NI el blanco NI el
 * `ink` llegan a 4.5: están demasiado lejos de los dos extremos. Para esas no
 * basta con elegir mejor el texto, hay que mover el fondo.
 *
 * Se calcula en vez de escribirse a mano para que un logo añadido mañana quede
 * cubierto solo, y para que no envejezca si simple-icons cambia un color.
 */
function fondoLegible(hex: string): string {
  for (let reduccion = 0; reduccion <= MAXIMA_REDUCCION; reduccion += 1) {
    const candidato = reduccion === 0 ? hex : oscurecer(hex, 1 - reduccion / 100)
    if (contraste(candidato, textoPara(candidato)) >= CONTRASTE_MINIMO) return candidato
  }
  return oscurecer(hex, 1 - MAXIMA_REDUCCION / 100)
}

/** Los nombres que tienen logo. Lo usa la prueba de contraste. */
export const TECNOLOGIAS_CON_LOGO = Object.keys(LOGOS)

export function iconoDeTecnologia(nombre: string): TechIcon | null {
  const icono = LOGOS[nombre]
  if (!icono) return null

  // En minúsculas siempre: simple-icons los da en mayúsculas y `oscurecer`
  // en minúsculas, así que sin esto la salida dependía de si hubo ajuste.
  const base = (luminancia(icono.hex) < 0.02 ? NEUTRO : icono.hex).toLowerCase()
  const fondo = fondoLegible(base)
  return {
    path: icono.path,
    color: `#${fondo}`,
    textColor: `#${textoPara(fondo)}`,
  }
}
