-- Los siete proyectos que faltaban, elegidos por Chan el 23 dic 2026.
--
-- Datos sacados del repo de cada uno (README, package.json y código), no de
-- memoria. Las siete demos se comprobaron vivas y sin `X-Frame-Options` ni
-- `frame-ancestors`, así que todas pueden ir embebidas (`demo_mode`).
--
-- `image_path` queda en null: las capturas se suben desde /admin, que es
-- quien las guarda en el bucket con su ruta.
--
-- Las tecnologías van con su nombre canónico (`src/lib/technologies.ts`).
-- Esta migración escribe directa en la tabla, sin pasar por Zod, así que
-- tienen que venir ya normalizadas.
--
-- `on conflict (slug) do nothing`: si una fila ya existe, no se toca. Volver
-- a aplicar esta migración no duplica ni pisa lo que Chan haya editado.

insert into public.projects
  (name, slug, summary, description, repo, demo, technologies, demo_mode, featured, visible, sort_order, flow, pseudocode)
values

-- ---------------------------------------------------------------------------
-- Destacados
-- ---------------------------------------------------------------------------

(
  'Encrypt',
  'encrypt',
  'Genera un hash con bcrypt y te enseña por dentro de qué está hecho.',
  E'Una aplicación para cifrar texto con bcrypt que, además de darte el hash, lo desarma delante de ti: versión del algoritmo, coste, salt y resultado, cada parte señalada y explicada.\n\nEs un monorepo. El frontend es React con TypeScript, Vite y Tailwind, con animaciones de Motion. La API va en Express con TypeScript, valida con Joi y se protege con Helmet, CORS y un limitador de peticiones. El hash se genera con 12 rondas.\n\nAvisa cuando el texto pasa de 72 bytes, que es el límite real de bcrypt y la fuente de bugs silenciosos en medio mundo: a partir de ahí, los caracteres de más no cuentan.',
  'encrypt',
  'https://encrypt-roan-eight.vercel.app',
  array['React', 'TypeScript', 'Vite', 'Tailwind', 'Motion', 'Node.js', 'Express', 'bcrypt', 'Vercel'],
  'embebida',
  true,
  true,
  3,
  jsonb_build_object(
    'problem', 'Quería entender qué hay dentro de un hash de bcrypt, no solo generarlo.',
    'decision', '¿Solo el hash o explicar sus partes?',
    'solution', 'React en el frontend con un panel que desarma el hash, y una API en Express que lo genera con bcrypt y 12 rondas, validada con Joi y limitada por peticiones.',
    'result', 'En producción, con aviso del límite de 72 bytes y cada parte del hash explicada.'
  ),
  E'al enviar el texto:\n  si pesa más de 72 bytes entonces avisar\n  hash = bcrypt(texto, 12 rondas)\n  partes = separar(versión, coste, salt, hash)\n  mostrar(partes)\nfin'
),

(
  'Portal de carga de documentos',
  'portal-de-documentos',
  'Cada oferente de una licitación sube sus documentos por su propio enlace.',
  E'En una licitación pública, cuando falta un documento se abre un plazo para subsanarlo. Eso se hacía por correo: adjuntos sueltos, nadie sabía quién ya había enviado y el plazo se controlaba a mano.\n\nEste portal le da a cada oferente un enlace propio. Entra, ve qué documentos le piden y cuánto plazo le queda, arrastra sus archivos y los envía. El portal valida el formato y el tamaño antes de aceptarlos, y cuando el plazo vence el enlace deja de admitir cargas.\n\nDetrás hay un panel que sigue el proceso: a quién se notificó, quién abrió su enlace y quién ya cargó su documentación.\n\nEstá construido con React, TypeScript y Vite, con Tailwind y componentes de Radix sobre shadcn/ui, formularios con React Hook Form y validación con Zod.',
  'plataformaApp',
  'https://plataforma-app.vercel.app',
  array['React', 'TypeScript', 'Vite', 'Tailwind', 'React Hook Form', 'Zod', 'Vercel'],
  'embebida',
  true,
  true,
  4,
  jsonb_build_object(
    'problem', 'Subsanar documentos por correo: adjuntos sueltos y nadie sabe quién ya envió.',
    'decision', '¿Correo o portal con enlace propio?',
    'solution', 'Un portal donde cada oferente entra por su enlace, arrastra sus archivos y ve el plazo, con un panel que sigue quién fue notificado, quién abrió y quién cargó.',
    'result', 'Prototipo desplegado, con validación de formato y tamaño y el enlace cerrado al vencer el plazo.'
  ),
  E'al abrir el enlace:\n  si el plazo venció entonces mostrar(expirado)\n  si no:\n    para cada archivo soltado:\n      validar(formato, tamaño)\n    enviar(documentación)\n    marcar(oferente, cargado)\nfin si'
),

-- ---------------------------------------------------------------------------
-- Proyectos de práctica
-- ---------------------------------------------------------------------------

(
  'Pomodoro',
  'pomodoro',
  'Un temporizador de trabajo y descanso que avisa con un sonido al terminar.',
  E'Un reloj Pomodoro: 25 minutos de trabajo, 5 de descanso, con pausa y reinicio. Al acabar cada ciclo suena una alerta y cambia solo al siguiente.\n\nHecho con React, Vite y Tailwind. De los proyectos con los que aprendí a manejar el estado y los temporizadores en React.',
  'timer-react',
  'https://randymadrigal.github.io/timer-react/',
  array['React', 'JavaScript', 'Vite', 'Tailwind'],
  'embebida',
  false,
  true,
  5,
  null,
  E'cada segundo:\n  restar(1)\n  si llegó a cero entonces:\n    sonar(alerta)\n    cambiar(trabajo por descanso)\nfin si'
),

(
  'Caja de ritmos',
  'caja-de-ritmos',
  'Nueve pads con sonidos de batería, con el teclado o con el ratón.',
  E'Una caja de ritmos en el navegador: nueve pads con sonidos de batería que suenan al pulsarlos o al teclear su letra. Muestra el nombre del sonido que acaba de sonar.\n\nHecho con React, Vite y Tailwind. Sirvió para practicar eventos de teclado y reproducción de audio.',
  'drum-machine',
  'https://randymadrigal.github.io/drum-machine/',
  array['React', 'JavaScript', 'Vite', 'Tailwind'],
  'embebida',
  false,
  true,
  6,
  null,
  E'al pulsar una tecla o un pad:\n  sonido = buscar(tecla)\n  reproducir(sonido)\n  mostrar(nombre del sonido)\nfin'
),

(
  'Frase al azar',
  'frase-al-azar',
  'Pide una frase a una API y la muestra con su autor.',
  E'Un botón, una frase. Cada pulsación pide una cita nueva a una API y la muestra con su autor.\n\nHecho con React, Vite y Tailwind. Es el proyecto con el que practiqué pedir datos a una API y mostrar su estado de carga.',
  'random-quote-react',
  'https://randymadrigal.github.io/random-quote-react/',
  array['React', 'JavaScript', 'Vite', 'Tailwind'],
  'embebida',
  false,
  true,
  7,
  null,
  E'al pulsar el botón:\n  frase = pedir(api)\n  mostrar(frase, autor)\nfin'
),

(
  'Vista previa de Markdown',
  'vista-previa-de-markdown',
  'Escribes Markdown a la izquierda y lo ves formateado a la derecha.',
  E'Un editor partido en dos: a la izquierda escribes Markdown y a la derecha lo ves ya formateado, según escribes. Soporta títulos, listas, enlaces, imágenes, código y tablas.\n\nHecho con React y Vite. Convierte el texto con marked y lo limpia con DOMPurify antes de pintarlo, porque meter HTML de un editor en la página sin sanearlo es la vía directa a un XSS.',
  'Markdown-Previewer',
  'https://randymadrigal.github.io/Markdown-Previewer/',
  array['React', 'JavaScript', 'Vite'],
  'embebida',
  false,
  true,
  8,
  null,
  E'cada vez que escribes:\n  html = marked(texto)\n  limpio = dompurify(html)\n  pintar(limpio)\nfin'
),

(
  'Ahorcado Troll',
  'ahorcado-troll',
  'El juego del ahorcado, con pista, modo difícil y contrarreloj.',
  E'El ahorcado de toda la vida: eliges letras, aciertas o se dibuja un trazo más. Tiene pista, un modo difícil y un reloj en contra.\n\nEs un solo archivo HTML, sin librerías ni dependencias: el muñeco se dibuja en un canvas y el resto es JavaScript a pelo. Cabe en 11 KB y se abre con doble clic.',
  'game',
  'https://randymadrigal.github.io/game/',
  array['HTML', 'CSS', 'JavaScript'],
  'embebida',
  false,
  true,
  9,
  null,
  E'al elegir una letra:\n  si está en la palabra entonces revelar(letra)\n  si no:\n    fallos = fallos + 1\n    dibujar(siguiente trazo)\n  si fallos = 6 entonces perder\nfin si'
)

on conflict (slug) do nothing;
