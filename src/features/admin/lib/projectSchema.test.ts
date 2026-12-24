import { describe, expect, it } from 'vitest'
import { projectSchema, type ProjectFormValues } from './projectSchema'

/**
 * Cada caso de aquí tiene su gemelo en un CHECK de supabase/migrations.
 * Si alguien cambia una regla en SQL y no aquí (o al revés), el formulario y
 * la base de datos dejan de estar de acuerdo sin que nada falle: el usuario
 * vería un rechazo del servidor sin ningún campo marcado, o un límite que no
 * existe. Estas pruebas son lo único que lo detecta.
 *
 * Los números están escritos a mano a propósito, copiados de la migración.
 * Si se leyeran de LIMITES —la constante que vigilan— cambiarían con ella y el
 * test no podría fallar nunca.
 *
 * NO comprueban que Zod y Postgres coincidan de verdad: eso necesitaría
 * lanzar los mismos valores contra la base. Fijan el comportamiento de Zod
 * contra la lista de reglas que hay escrita en la migración.
 */

const VALIDO: ProjectFormValues = {
  name: 'Life Goes On',
  slug: 'life-goes-on',
  summary: 'Una frase motivacional al día.',
  description: 'App web de frases motivacionales.',
  repo: 'life_goes_on',
  demo: 'https://www.dailyinochi.com',
  technologies: ['React', 'Express'],
  demo_mode: 'embebida',
  image_path: null,
  flow: { problem: '', decision: '', solution: '', result: '' },
  pseudocode: 'cada mañana:\n  enviar(frase)',
  featured: true,
  visible: true,
}

/** Devuelve los campos que fallaron, para no depender del texto del mensaje. */
function camposConError(cambios: Partial<ProjectFormValues>): string[] {
  const resultado = projectSchema.safeParse({ ...VALIDO, ...cambios })
  if (resultado.success) return []
  return resultado.error.issues.map((incidencia) => String(incidencia.path[0]))
}

const letras = (cuantas: number) => 'a'.repeat(cuantas)

/** Copiados uno a uno de los CHECK de 20261220120000_projects.sql. */
const SQL = {
  nombreMax: 80,
  resumenMax: 160,
  descripcionMax: 2000,
  pseudocodigoMax: 2000,
  tecnologiasMax: 12,
} as const

describe('projectSchema', () => {
  it('acepta un proyecto completo', () => {
    expect(projectSchema.safeParse(VALIDO).success).toBe(true)
  })

  describe('name · char_length(name) between 1 and 80', () => {
    it('rechaza el vacío', () => {
      expect(camposConError({ name: '   ' })).toContain('name')
    })

    it('acepta justo el máximo y rechaza uno más', () => {
      expect(camposConError({ name: letras(SQL.nombreMax) })).toEqual([])
      expect(camposConError({ name: letras(SQL.nombreMax + 1) })).toContain('name')
    })
  })

  describe("slug · ~ '^[a-z0-9]+(-[a-z0-9]+)*$'", () => {
    it.each(['life-goes-on', 'encrypt', 'portal-de-documentos', 'app2'])('acepta %s', (slug) => {
      expect(camposConError({ slug })).toEqual([])
    })

    it.each([
      ['mayúsculas', 'Life-Goes-On'],
      ['espacios', 'life goes on'],
      ['guion al final', 'life-'],
      ['guion al principio', '-life'],
      ['guion doble', 'life--goes'],
      ['acentos', 'canción'],
      ['vacío', ''],
    ])('rechaza %s', (_caso, slug) => {
      expect(camposConError({ slug })).toContain('slug')
    })
  })

  describe('summary · char_length(summary) <= 160', () => {
    it('acepta justo el máximo y rechaza uno más', () => {
      expect(camposConError({ summary: letras(SQL.resumenMax) })).toEqual([])
      expect(camposConError({ summary: letras(SQL.resumenMax + 1) })).toContain('summary')
    })

    it('convierte el vacío en null, porque la columna admite null', () => {
      const resultado = projectSchema.parse({ ...VALIDO, summary: '' })
      expect(resultado.summary).toBeNull()
    })
  })

  describe('description · between 1 and 2000', () => {
    it('es obligatoria', () => {
      expect(camposConError({ description: '  ' })).toContain('description')
    })

    it('rechaza pasarse del máximo', () => {
      expect(camposConError({ description: letras(SQL.descripcionMax + 1) })).toContain(
        'description',
      )
    })
  })

  describe("demo · ~ '^https://'", () => {
    it('rechaza http y direcciones sin protocolo', () => {
      expect(camposConError({ demo: 'http://dailyinochi.com' })).toContain('demo')
      expect(camposConError({ demo: 'www.dailyinochi.com' })).toContain('demo')
    })

    it('admite vacío como null, con el modo coherente', () => {
      const resultado = projectSchema.parse({ ...VALIDO, demo: '', demo_mode: 'enlace' })
      expect(resultado.demo).toBeNull()
    })
  })

  describe('repo · el nombre, o una URL de tu GitHub (CHECK projects_repo_formato)', () => {
    it('acepta el nombre del repo a secas', () => {
      for (const repo of ['life_goes_on', 'Markdown-Previewer', 'drum-machine', 'game']) {
        expect(camposConError({ repo })).toEqual([])
      }
    })

    /** Tres de los diez proyectos están guardados con la URL entera. */
    it('acepta la URL entera cuando es de tu propio GitHub', () => {
      for (const repo of [
        'https://github.com/RandyMadrigal/jtvMultiserviceApp',
        'https://github.com/RandyMadrigal/LoveList',
        'https://github.com/RandyMadrigal/life_goes_on',
      ]) {
        expect(camposConError({ repo })).toEqual([])
      }
    })

    /*
     * El motivo del CHECK: antes solo se miraba la longitud, así que aquí
     * cabía cualquier dirección y «Ver código» llevaba a donde fuera.
     */
    it('rechaza una dirección que no sea de tu GitHub', () => {
      for (const repo of [
        'https://evil.com/phishing',
        'https://github.com/otro-usuario/repo',
        'https://github.com/RandyMadrigal/../otro-usuario/repo',
        'http://github.com.evil.com/RandyMadrigal/x',
        'javascript:alert(1)',
        '//evil.com',
        'con espacio',
        'carpeta/repo',
      ]) {
        expect(camposConError({ repo })).toContain('repo')
      }
    })

    it('rechaza el vacío', () => {
      expect(camposConError({ repo: '   ' })).toContain('repo')
    })
  })

  describe('technologies · cardinality between 1 and 12', () => {
    it('rechaza la lista vacía', () => {
      expect(camposConError({ technologies: [] })).toContain('technologies')
    })

    it('acepta justo el máximo y rechaza uno más', () => {
      const maximo = Array.from({ length: SQL.tecnologiasMax }, (_, i) => `t${i}`)
      expect(camposConError({ technologies: maximo })).toEqual([])
      expect(camposConError({ technologies: [...maximo, 'extra'] })).toContain('technologies')
    })
  })

  describe("demo_mode · in ('embebida', 'media', 'enlace')", () => {
    it.each(['embebida', 'media', 'enlace'] as const)('acepta %s', (modo) => {
      expect(camposConError({ demo_mode: modo })).toEqual([])
    })

    it('rechaza un valor inventado', () => {
      expect(camposConError({ demo_mode: 'iframe' as never })).toContain('demo_mode')
    })
  })

  describe('coherencia · demo is not null or demo_mode = enlace', () => {
    it('rechaza quedarse sin demo en modo embebida', () => {
      expect(camposConError({ demo: '', demo_mode: 'embebida' })).toContain('demo_mode')
    })

    it('rechaza quedarse sin demo en modo media', () => {
      expect(camposConError({ demo: '', demo_mode: 'media' })).toContain('demo_mode')
    })

    it('acepta quedarse sin demo en modo enlace', () => {
      expect(camposConError({ demo: '', demo_mode: 'enlace' })).toEqual([])
    })
  })

  describe('flow · todas las etapas o ninguna', () => {
    const lleno = {
      problem: 'Quería ánimo cada mañana.',
      decision: '¿web o correo? Las dos.',
      solution: 'React y un cron.',
      result: 'Publicado en dailyinochi.com.',
    }

    it('acepta las cuatro vacías y las convierte en null', () => {
      const resultado = projectSchema.parse(VALIDO)
      expect(resultado.flow).toBeNull()
    })

    it('acepta las cuatro rellenas', () => {
      expect(camposConError({ flow: lleno })).toEqual([])
    })

    it('guarda las cuatro claves que exige el CHECK de Postgres', () => {
      const resultado = projectSchema.parse({ ...VALIDO, flow: lleno })
      expect(Object.keys(resultado.flow ?? {}).sort()).toEqual([
        'decision',
        'problem',
        'result',
        'solution',
      ])
    })

    it('rechaza rellenar solo algunas', () => {
      expect(camposConError({ flow: { ...lleno, decision: '' } })).toContain('flow')
      expect(camposConError({ flow: { ...lleno, problem: '   ' } })).toContain('flow')
    })

    it('rechaza una decisión que no cabe en el rombo', () => {
      // 120 es tope de forma, no de Postgres: no hay CHECK equivalente.
      expect(camposConError({ flow: { ...lleno, decision: 'a'.repeat(45) } })).toEqual([])
      expect(camposConError({ flow: { ...lleno, decision: 'a'.repeat(46) } })).toContain('flow')
    })

    it('recorta los espacios de cada etapa', () => {
      const resultado = projectSchema.parse({ ...VALIDO, flow: { ...lleno, problem: '  hola  ' } })
      expect(resultado.flow?.problem).toBe('hola')
    })
  })

  describe('image_path · ruta relativa, sin saltos de directorio', () => {
    it('acepta null y una ruta dentro del bucket', () => {
      expect(camposConError({ image_path: null })).toEqual([])
      expect(camposConError({ image_path: 'proyectos/abc.png' })).toEqual([])
    })

    it('rechaza una URL completa', () => {
      expect(camposConError({ image_path: 'https://otro.com/foto.png' })).toContain('image_path')
    })

    /*
     * Con mayúsculas también. Hasta el 24 dic 2026 el regex y su CHECK gemelo
     * eran sensibles a ellas, así que `HTTPS://` se colaba por los dos. No
     * llegó a tener consecuencia, porque `getMediaUrl()` concatena la ruta y no
     * puede salir del dominio de Supabase, pero una regla que se esquiva
     * cambiando una letra no es una regla.
     */
    it('rechaza una URL completa escrita en mayúsculas', () => {
      for (const image_path of ['HTTPS://otro.com/foto.png', 'Https://otro.com/x.png']) {
        expect(camposConError({ image_path })).toContain('image_path')
      }
    })

    it('rechaza saltos de directorio', () => {
      expect(camposConError({ image_path: '../../secreto.png' })).toContain('image_path')
    })
  })

  describe('pseudocode · char_length <= 2000', () => {
    it('rechaza pasarse del máximo', () => {
      expect(camposConError({ pseudocode: letras(SQL.pseudocodigoMax + 1) })).toContain(
        'pseudocode',
      )
    })
  })
})
