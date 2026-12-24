import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { RUTAS_PUBLICAS, SITE_URL } from './src/lib/site.ts'

type Fila = { slug: string; updated_at: string | null }

/**
 * Escribe `sitemap.xml` al terminar el build.
 *
 * Se genera en vez de escribirse a mano porque las direcciones de los
 * proyectos salen de Supabase: una lista escrita a mano se queda vieja en
 * cuanto Chan añade, oculta o renombra uno desde el panel, y nadie avisa.
 *
 * Lee con la clave pública y solo los visibles, que es exactamente lo que ve
 * cualquier visitante (es lo que permite RLS). No hace falta ninguna clave
 * secreta.
 *
 * **Si Supabase no contesta, el build NO falla**: escribe el sitemap con las
 * tres páginas fijas y avisa por consola. Quedarse sin los proyectos en el
 * sitemap es un problema pequeño; no poder desplegar, uno grande.
 */
export function sitemap(): Plugin {
  let variables: Record<string, string> = {}
  let carpetaSalida = 'dist'

  return {
    name: 'portafolio:sitemap',
    apply: 'build',

    configResolved(config) {
      variables = config.env as Record<string, string>
      carpetaSalida = config.build.outDir
    },

    async closeBundle() {
      const proyectos = await leerProyectos(variables)

      const entradas = [
        ...RUTAS_PUBLICAS.map((ruta) => ({ loc: `${SITE_URL}${ruta}`, lastmod: null })),
        ...proyectos.map((fila) => ({
          loc: `${SITE_URL}/proyectos/${fila.slug}`,
          lastmod: fila.updated_at,
        })),
      ]

      const cuerpo = entradas
        .map(({ loc, lastmod }) => {
          const fecha = lastmod ? `\n    <lastmod>${lastmod.slice(0, 10)}</lastmod>` : ''
          return `  <url>\n    <loc>${loc}</loc>${fecha}\n  </url>`
        })
        .join('\n')

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${cuerpo}\n</urlset>\n`

      await writeFile(join(carpetaSalida, 'sitemap.xml'), xml, 'utf8')
      console.log(`sitemap.xml: ${entradas.length} direcciones (${proyectos.length} proyectos)`)
    },
  }
}

async function leerProyectos(variables: Record<string, string>): Promise<Fila[]> {
  const url = variables.VITE_SUPABASE_URL
  const clave = variables.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !clave) {
    console.warn('sitemap.xml: sin variables de Supabase, va solo con las páginas fijas.')
    return []
  }

  try {
    const respuesta = await fetch(
      `${url}/rest/v1/projects?select=slug,updated_at&visible=eq.true&order=sort_order`,
      { headers: { apikey: clave, Authorization: `Bearer ${clave}` } },
    )
    if (!respuesta.ok) {
      console.warn(`sitemap.xml: Supabase respondió ${respuesta.status}, va sin los proyectos.`)
      return []
    }
    return (await respuesta.json()) as Fila[]
  } catch (error) {
    console.warn(`sitemap.xml: no se pudo consultar Supabase (${String(error)}), va sin proyectos.`)
    return []
  }
}
