-- Cómo se muestra la demo en la página de detalle.
--
-- El formulario del panel ofrece tres opciones (diseño 3-formulario-*.png):
--   embebida  -> iframe dentro del marco de navegador
--   media     -> la captura o el GIF, sin iframe
--   enlace    -> solo el botón "Abrir la demo"
--
-- `embed_demo` es booleano y no puede distinguir las dos últimas: elegir
-- "GIF o vídeo" o "Solo enlace" guardaría lo mismo y la elección se perdería.

alter table public.projects
  add column if not exists demo_mode text not null default 'embebida';

alter table public.projects
  drop constraint if exists projects_demo_mode_valido;

alter table public.projects
  add constraint projects_demo_mode_valido
  check (demo_mode in ('embebida', 'media', 'enlace'));

-- Sin demo no hay nada que mostrar: la única opción coherente es "enlace".
alter table public.projects
  drop constraint if exists projects_demo_mode_coherente;

alter table public.projects
  add constraint projects_demo_mode_coherente
  check (demo is not null or demo_mode = 'enlace');

-- Traslada lo que ya expresaba el booleano antes de jubilarlo.
update public.projects
set demo_mode = case
  when demo is null then 'enlace'
  when embed_demo then 'embebida'
  else 'media'
end;

alter table public.projects drop column if exists embed_demo;

comment on column public.projects.demo_mode is
  'embebida = iframe, media = captura o GIF, enlace = solo el botón';
