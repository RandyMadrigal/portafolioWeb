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
const TEXTO_OSCURO = '#1f2a44'
/**
 * Fondo para las marcas que son negro puro (Vercel, Express, JWT). Con su
 * color real la pastilla se confunde con el relleno de la tarjeta en modo
 * oscuro y el badge desaparece: queda el logo flotando. Este gris se despega
 * tanto del papel claro como de la tarjeta oscura.
 */
const NEUTRO = '#3d4759'
const TEXTO_CLARO = '#ffffff'
/**
 * Umbral de luminancia relativa por encima del cual el color se considera
 * claro. 0.45 y no el 0.179 del cálculo de contraste de la WCAG: aquí no se
 * compara contra negro puro sino contra `#1f2a44`, que ya es bastante oscuro.
 */
const UMBRAL_CLARO = 0.45

/** Luminancia relativa (WCAG 2.1, 1.4.3) de un color `#rrggbb`. */
function luminancia(hex: string): number {
  const canales = [0, 2, 4].map((inicio) => {
    const valor = parseInt(hex.slice(inicio, inicio + 2), 16) / 255
    return valor <= 0.03928 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * canales[0]! + 0.7152 * canales[1]! + 0.0722 * canales[2]!
}

/**
 * Logo y colores de una tecnología, o `null` si no tiene logo conocido.
 *
 * El color del texto se calcula y no se escribe a mano porque las marcas van
 * del amarillo al negro: con blanco fijo, `Tailwind` (#06B6D4) o `React`
 * (#61DAFB) no llegarían al contraste mínimo.
 */
export function iconoDeTecnologia(nombre: string): TechIcon | null {
  const icono = LOGOS[nombre]
  if (!icono) return null

  const color = luminancia(icono.hex) < 0.02 ? NEUTRO : `#${icono.hex}`
  return {
    path: icono.path,
    color,
    textColor: luminancia(color.slice(1)) > UMBRAL_CLARO ? TEXTO_OSCURO : TEXTO_CLARO,
  }
}
