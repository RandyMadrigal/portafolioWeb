/*
 * Genera public/favicon.svg: el rombo de decisión del sitio, dibujado con el
 * mismo Rough.js y los mismos tokens que todo lo demás.
 *
 *   npm run favicon
 *
 * Por qué un script y no un SVG escrito a mano: el trazo irregular lo calcula
 * Rough.js, igual que las formas de las páginas. Un path inventado a mano se
 * notaría distinto al lado del resto. Con `SEED` fijo, volver a ejecutarlo da
 * un archivo idéntico al byte, así que el repo no cambia sin motivo.
 *
 * Por qué el rombo: es la forma que define el sitio (una decisión en un
 * diagrama de flujo) y la única cuya silueta se reconoce a 16 px, donde un
 * óvalo y una caja se convierten los dos en una mancha.
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import rough from '../node_modules/roughjs/bundled/rough.esm.js'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const DESTINO = join(RAIZ, 'public', 'favicon.svg')

/** Tokens de src/styles/index.css. Si cambian allí, cambian aquí. */
const HL = '#FFE45C'
const INK_CLARO = '#1F2A44'
const INK_OSCURO = '#EDEBE4'

const LADO = 64
/**
 * Margen para que el temblor del trazo no se corte por los bordes. Ajustado a
 * ojo mirando el icono a 16 px: con 8 el rombo quedaba pequeño y perdido
 * dentro del cuadro, que es el tamaño al que de verdad se ve en la pestaña.
 */
const MARGEN = 5
/*
 * 4 y no 3: en un viewBox de 64, un trazo de 3 se queda en 0,75 px al pintarse
 * a 16, y el borde desaparecía. El rombo se veía como una mancha amarilla sin
 * contorno.
 */
const GROSOR = 4
/** Fija el dibujo: sin esto, cada ejecución daría un trazo distinto. */
const SEED = 7

const centro = LADO / 2
const punta = centro - MARGEN

const generador = rough.generator()
const rombo = generador.polygon(
  [
    [centro, centro - punta],
    [centro + punta, centro],
    [centro, centro + punta],
    [centro - punta, centro],
  ],
  { seed: SEED, roughness: 1.2, bowing: 1, strokeWidth: GROSOR, fill: HL, fillStyle: 'solid' },
)

const relleno = rombo.sets.find((s) => s.type === 'fillPath')
const trazo = rombo.sets.find((s) => s.type === 'path')

if (!relleno || !trazo) {
  console.error('Rough.js no devolvió relleno y trazo. ¿Cambió la versión?')
  process.exit(1)
}

/*
 * El trazo cambia con el tema del sistema, no con el del sitio: la pestaña la
 * pinta el navegador y no sabe nada del interruptor de la página. El amarillo
 * se queda fijo porque se ve bien sobre las dos barras.
 */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LADO} ${LADO}">
  <title>Randy Madrigal</title>
  <style>
    .trazo { stroke: ${INK_CLARO} }
    @media (prefers-color-scheme: dark) { .trazo { stroke: ${INK_OSCURO} } }
  </style>
  <path d="${generador.opsToPath(relleno)}" fill="${HL}" />
  <path
    class="trazo"
    d="${generador.opsToPath(trazo)}"
    fill="none"
    stroke-width="${GROSOR}"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>
`

writeFileSync(DESTINO, svg)

const kb = Buffer.byteLength(svg) / 1024
console.log(`favicon.svg: ${LADO}x${LADO}, ${kb.toFixed(1)} KB`)

/*
 * Un favicon que pesa más que la página no tiene sentido. Rough.js genera
 * muchos puntos si se le deja, y aquí el aviso salta antes de que el archivo
 * crezca sin que nadie lo mire.
 */
if (kb > 8) {
  console.error(`Demasiado grande para un favicon (${kb.toFixed(1)} KB). Baja la rugosidad.`)
  process.exit(1)
}
