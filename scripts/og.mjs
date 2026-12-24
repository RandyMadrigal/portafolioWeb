/*
 * Genera `public/og.png`, la imagen que se ve al compartir el enlace del
 * sitio, capturando `scripts/og.html` con Chrome.
 *
 *   npm run og
 *
 * Se hace con un script y no con un comando suelto porque Chrome en Windows
 * necesita las DOS rutas absolutas: con `scripts/og.html` cree que es un
 * dominio y falla con ERR_NAME_NOT_RESOLVED, y con `./scripts/og.html`, con
 * ERR_INVALID_URL. Aquí se resuelven solas.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ENTRADA = join(RAIZ, 'scripts', 'og.html')
const SALIDA = join(RAIZ, 'public', 'og.png')

/** Lo que esperan WhatsApp, LinkedIn y los demás. */
const ANCHO = 1200
const ALTO = 630
/** WhatsApp deja de previsualizar imágenes más pesadas que esto. */
const MAXIMO_KB = 300

const CANDIDATOS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean)

const chrome = CANDIDATOS.find((ruta) => existsSync(ruta))
if (!chrome) {
  console.error('No encuentro Chrome. Pon su ruta en la variable CHROME_PATH y vuelve a probar.')
  process.exit(1)
}

const resultado = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${ANCHO},${ALTO}`,
    // Tiempo de sobra para que lleguen las fuentes de Google y corra Rough.js.
    '--virtual-time-budget=6000',
    `--screenshot=${SALIDA}`,
    ENTRADA,
  ],
  { encoding: 'utf8' },
)

if (resultado.error) {
  console.error('No se pudo ejecutar Chrome:', resultado.error.message)
  process.exit(1)
}

if (!existsSync(SALIDA)) {
  console.error('Chrome no escribió la imagen. Lo que dijo:')
  console.error(resultado.stderr?.trim() || '(nada)')
  process.exit(1)
}

// Las medidas de un PNG viven en su cabecera (IHDR), a partir del byte 16.
const imagen = readFileSync(SALIDA)
const ancho = imagen.readUInt32BE(16)
const alto = imagen.readUInt32BE(20)
const kb = Math.round(imagen.length / 1024)

if (ancho !== ANCHO || alto !== ALTO) {
  console.error(`La imagen salió de ${ancho}x${alto} y tiene que ser de ${ANCHO}x${ALTO}.`)
  process.exit(1)
}

console.log(`public/og.png: ${ancho}x${alto}, ${kb} KB`)
if (kb > MAXIMO_KB) {
  console.warn(`Pesa más de ${MAXIMO_KB} KB: WhatsApp no la va a previsualizar.`)
}
