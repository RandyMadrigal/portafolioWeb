/*
 * Genera public/favicon.svg: el rombo de decisión del sitio, dibujado con el
 * mismo Rough.js y los mismos tokens que todo lo demás.
 *
 *   npm run favicon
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
 * Margen para que el temblor del trazo no se corte por los bordes.
 */
const MARGEN = 5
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
 * pinta el navegador y no sabe nada del interruptor de la página.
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
