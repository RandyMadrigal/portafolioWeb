# Portafolio

**Un portafolio que se lee como un diagrama de flujo.** Las formas tienen significado —óvalo es inicio o fin, rombo es decisión, caja es proceso— y recorrer el sitio es seguir el flujo de un programa. Todo el trazo se dibuja en el navegador con [Rough.js](https://roughjs.com): no hay imagen de por medio, y por eso el dibujo se rehace cuando cambias de tema o de tamaño de ventana.

### 🔗 [rmadrigal.dev](https://rmadrigal.dev)

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/inicio-claro.jpg" alt="Página de inicio en modo claro: un diagrama de flujo dibujado a mano lleva de un óvalo de inicio a un rombo que pregunta si buscas un dev full stack, y de ahí a la presentación" /></td>
    <td width="50%"><img src="docs/capturas/inicio-oscuro.jpg" alt="La misma página de inicio en modo oscuro, con el trazo redibujado sobre fondo de pizarra" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Modo claro</sub></td>
    <td align="center"><sub>Modo oscuro</sub></td>
  </tr>
  <tr>
    <td><img src="docs/capturas/proyectos.jpg" alt="Página de proyectos: un rombo pregunta qué tecnología te interesa y al lado hay casillas dibujadas a mano para filtrar" /></td>
    <td><img src="docs/capturas/detalle.jpg" alt="Detalle de un proyecto: título, descripción, etiquetas de tecnología y el flujo del proyecto de problema a resultado" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Filtro por tecnología</sub></td>
    <td align="center"><sub>Cada proyecto, contado como un flujo</sub></td>
  </tr>
</table>

---

## Qué hay dentro

**Cinco páginas públicas.** Inicio con el flujo de presentación, proyectos con filtro, el detalle de cada proyecto, sobre mí y una 404 que también es un diagrama (la salida «sí» aparece tachada).

**Un panel privado** en `/admin` para crear, editar, ocultar, reordenar y eliminar proyectos, con subida de capturas. El contenido se administra desde el navegador: añadir un proyecto no toca el código ni requiere volver a desplegar.

**Cada proyecto se cuenta como un flujo** —problema → decisión → solución → resultado— con su bloque de pseudocódigo y la demo embebida dentro de un marco de navegador dibujado.

**Responsive de 360 px en adelante**: barra de navegación inferior en móvil, el filtro en una hoja deslizante y los flujos horizontales girados a vertical.

## Los proyectos destacados

Los que aparecen primero en el sitio. La lista vive en la base de datos, así que [rmadrigal.dev/proyectos](https://rmadrigal.dev/proyectos) siempre manda sobre esta tabla.

| Proyecto                                                                                                                                              | Qué es                                                                                 | Stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **JTV Multiservice**<br>[demo](https://www.jtvmultiservice.com/) · [código](https://github.com/RandyMadrigal/jtvMultiserviceApp)                      | Catálogo y panel de administración para una imprenta.                                  | ![React](https://img.shields.io/badge/React-1F2A44?style=flat&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-1F2A44?style=flat&logo=typescript&logoColor=white) ![Express](https://img.shields.io/badge/Express-1F2A44?style=flat&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-1F2A44?style=flat&logo=mongodb&logoColor=47A248) ![Cloudinary](https://img.shields.io/badge/Cloudinary-1F2A44?style=flat&logo=cloudinary&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-1F2A44?style=flat&logo=jsonwebtokens&logoColor=white)                                                                              |
| **Life Goes On**<br>[demo](https://www.dailyinochi.com/) · [código](https://github.com/RandyMadrigal/life_goes_on)                                    | Frases según tu ánimo, o una cada mañana en tu correo.                                 | ![React](https://img.shields.io/badge/React-1F2A44?style=flat&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-1F2A44?style=flat&logo=typescript&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-1F2A44?style=flat&logo=nodedotjs&logoColor=5FA04E) ![Express](https://img.shields.io/badge/Express-1F2A44?style=flat&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-1F2A44?style=flat&logo=mongodb&logoColor=47A248) ![Zod](https://img.shields.io/badge/Zod-1F2A44?style=flat&logo=zod&logoColor=white) ![Resend](https://img.shields.io/badge/Resend-1F2A44?style=flat&logo=resend&logoColor=white) |
| **Atrapa el Yunque**<br>[demo](https://randymadrigal.github.io/atrapa-el-yunque/) · [código](https://github.com/RandyMadrigal/atrapa-el-yunque)       | Un juego arcade: esquiva yunques, pianos y vacas con un paraguas que no sirve de nada. | ![JavaScript](https://img.shields.io/badge/JavaScript-1F2A44?style=flat&logo=javascript&logoColor=F7DF1E) ![Canvas](https://img.shields.io/badge/Canvas-1F2A44?style=flat) ![Web Audio](https://img.shields.io/badge/Web%20Audio-1F2A44?style=flat)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **why? (LoveList)**<br>[demo](https://love-list-khaki.vercel.app/) · [código](https://github.com/RandyMadrigal/LoveList)                              | 50 razones por las que quieres a alguien, en un solo enlace.                           | ![TypeScript](https://img.shields.io/badge/TypeScript-1F2A44?style=flat&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-1F2A44?style=flat&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-1F2A44?style=flat&logo=vite&logoColor=FFD62E) ![Tailwind](https://img.shields.io/badge/Tailwind-1F2A44?style=flat&logo=tailwindcss&logoColor=06B6D4)                                                                                                                                                                                                                                                                                       |
| **Markdown Previewer**<br>[demo](https://randymadrigal.github.io/Markdown-Previewer/) · [código](https://github.com/RandyMadrigal/Markdown-Previewer) | Escribes Markdown a la izquierda y lo ves formateado a la derecha.                     | ![React](https://img.shields.io/badge/React-1F2A44?style=flat&logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript-1F2A44?style=flat&logo=javascript&logoColor=F7DF1E) ![Marked](https://img.shields.io/badge/Marked-1F2A44?style=flat&logo=markdown&logoColor=white) ![DOMPurify](https://img.shields.io/badge/DOMPurify-1F2A44?style=flat)                                                                                                                                                                                                                                                                                                               |

## Decisiones que explican el código

**No hay backend propio.** El frontend habla directo con Supabase y la seguridad vive en la base de datos, con Row Level Security. No es que falte un Express: para un portafolio sería una capa más que mantener, repitiendo reglas que Postgres ya sabe aplicar.

**La validación está en dos sitios a propósito.** Zod valida en el formulario para dar errores inmediatos, pero no es una barrera: cualquiera puede saltarse la interfaz y llamar a la API directamente. Las reglas de verdad son `CHECK`, `NOT NULL` y `UNIQUE` en Postgres, y las dos definiciones se cambian a la vez.

**El texto nunca va dentro del SVG.** Las formas se dibujan en `<svg>` y el texto se coloca encima en HTML. Así se puede seleccionar, traducir y leer con un lector de pantalla — un diagrama bonito que nadie puede copiar ni escuchar no sirve de nada.

**Las opciones del filtro salen de los datos**, no de una lista escrita a mano: son las ocho tecnologías más usadas entre los proyectos visibles. Si subo un proyecto con un stack nuevo, el filtro se entera solo; una lista fija envejece en silencio y nadie avisa.

**El SEO está en dos capas porque es una SPA.** Google ejecuta JavaScript y ve lo que pone React; quien previsualiza un enlace (WhatsApp, LinkedIn, Slack) solo lee el HTML servido. Por eso Open Graph y los datos estructurados están escritos a mano en `index.html`, y el título, la descripción y el canonical de cada página los pone React.

## Accesibilidad

Auditado contra WCAG 2.1 AA sobre el sitio publicado, en las cinco páginas públicas y en los dos modos de color:

- Contrastes de texto medidos uno a uno (71–82 elementos por página), sin fallos.
- Foco de teclado siempre visible, orden de tabulación sin saltos, y los elementos que aparecen al hacer scroll se revelan si reciben el foco.
- Un solo `<h1>` por página, los cuatro landmarks y ninguna imagen sin `alt`.
- Áreas táctiles de 44 × 44 px como mínimo.
- `prefers-reduced-motion` respetado en todas las animaciones.

## Stack

| Capa                | Qué se usa                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interfaz            | ![React](https://img.shields.io/badge/React%2019-1F2A44?style=flat&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-1F2A44?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%20v4-1F2A44?style=flat&logo=tailwindcss&logoColor=06B6D4) ![Rough.js](https://img.shields.io/badge/Rough.js-1F2A44?style=flat) |
| Datos               | ![Supabase](https://img.shields.io/badge/Supabase-1F2A44?style=flat&logo=supabase&logoColor=3FCF8E) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-1F2A44?style=flat&logo=postgresql&logoColor=white) <br><sub>Auth · Storage · Row Level Security</sub>                                                                                                                                     |
| Estado del servidor | ![TanStack Query](https://img.shields.io/badge/TanStack%20Query-1F2A44?style=flat&logo=reactquery&logoColor=FF4154)                                                                                                                                                                                                                                                                                 |
| Formularios         | ![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-1F2A44?style=flat&logo=reacthookform&logoColor=EC5990) ![Zod](https://img.shields.io/badge/Zod-1F2A44?style=flat&logo=zod&logoColor=white)                                                                                                                                                                                      |
| Rutas               | ![React Router](https://img.shields.io/badge/React%20Router-1F2A44?style=flat&logo=reactrouter&logoColor=white)                                                                                                                                                                                                                                                                                     |
| Build               | ![Vite](https://img.shields.io/badge/Vite-1F2A44?style=flat&logo=vite&logoColor=FFD62E)                                                                                                                                                                                                                                                                                                             |
| Pruebas             | ![Vitest](https://img.shields.io/badge/Vitest-1F2A44?style=flat&logo=vitest&logoColor=FCC72B) <br><sub>162 pruebas de la lógica</sub>                                                                                                                                                                                                                                                               |
| Despliegue          | ![Vercel](https://img.shields.io/badge/Vercel-1F2A44?style=flat&logo=vercel&logoColor=white)                                                                                                                                                                                                                                                                                                        |

Las dependencias van en una sola dirección — `pages → features → components / hooks → lib → types` — y que no haya ciclos se comprueba con `npx madge --circular --extensions ts,tsx src`.

---

<details>
<summary><b>Levantarlo en local</b></summary>

<br>

Hace falta **Node 22.12 o superior** (es lo que piden Vite y Vitest; probado en 24.15) y un proyecto de Supabase.

```bash
git clone https://github.com/RandyMadrigal/portafolioWeb.git
cd portafolioWeb
npm install
cp .envExample .env     # y rellenar los valores
npm run dev
```

### Variables de entorno

Las tres están documentadas en [`.envExample`](.envExample):

| Variable                        | Para qué                                             |
| ------------------------------- | ---------------------------------------------------- |
| `VITE_SUPABASE_URL`             | URL del proyecto de Supabase                         |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave **pública** de Supabase                        |
| `VITE_WHATSAPP_NUMBER`          | Número en formato internacional, sin `+` ni espacios |

> ⚠️ Todo lo que lleva el prefijo `VITE_` acaba dentro del paquete que descarga el visitante. Ahí solo va lo que es público por diseño. La clave secreta de Supabase (`sb_secret_…`, antes `service_role`) **no entra nunca**: se salta RLS. El archivo `src/lib/env.ts` la rechaza al arrancar si alguien la pone por error, incluso en su forma antigua de JWT.

### Base de datos

El esquema vive en [`supabase/migrations/`](supabase/migrations) (13 migraciones) e incluye la tabla `projects` con sus restricciones, las políticas de RLS, el bucket de Storage para las capturas y una función para reordenar. Con la [CLI de Supabase](https://supabase.com/docs/guides/cli):

```bash
npx supabase db push --remote
npx supabase gen types typescript --remote > src/types/database.ts
```

### Scripts

| Comando             | Qué hace                                                      |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo (accesible también desde la red local) |
| `npm run build`     | Comprueba los tipos, construye y genera el sitemap            |
| `npm run preview`   | Sirve el build para revisarlo                                 |
| `npm test`          | Pruebas con Vitest                                            |
| `npm run typecheck` | Solo la comprobación de tipos                                 |
| `npm run lint`      | Oxlint                                                        |
| `npm run format`    | Prettier                                                      |
| `npm run og`        | Regenera `public/og.png`                                      |
| `npm run favicon`   | Regenera `public/favicon.svg`                                 |

### Estructura

```
src/
├─ components/     piezas compartidas
│  ├─ ui/          formas dibujadas: RoughBox, RoughDiamond, RoughArrow…
│  ├─ layout/      navegación, pie, temas, SEO, error boundary
│  └─ feedback/
├─ features/       por dominio, cada uno con sus components/hooks/services/lib
│  ├─ projects/  home/  about/  not-found/  admin/
├─ pages/          una por ruta
├─ hooks/          useInView, useScrollOnNavigate…
├─ lib/            Supabase, Rough.js, utilidades y validación de entorno
├─ data/           textos fijos del sitio
├─ types/          tipos generados de la base de datos
└─ styles/
```

### Despliegue

Vercel, con las rutas reescritas a `index.html` (es una SPA) y las cabeceras de seguridad en [`vercel.json`](vercel.json): CSP, HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy` y `Permissions-Policy`. El sitemap se genera en cada build leyendo los proyectos visibles de Supabase; si la base no responde, el build no falla y sale con las páginas fijas.

</details>

## Licencia

ISC.
