-- Los tres huecos de SQL que dejó la auditoría del 24 dic 2026, juntos porque
-- ninguno vale una migración propia. Ninguno era explotable por un tercero:
-- los dos que sí lo eran (la red de la clave secreta y el formato de `repo`)
-- se arreglaron aparte.

-- ---------------------------------------------------------------------------
-- 1. Cerrar el listado del bucket
-- ---------------------------------------------------------------------------
-- `project_media_public_read` daba `select` sobre TODO el bucket a cualquiera
-- con la clave pública. En Storage una sola política de `select` cubre a la vez
-- descargar y **listar**, así que con ella cualquiera podía enumerar los
-- archivos. Hoy no filtraba nada (medido: 10 archivos, 10 capturas de
-- proyectos públicos, 0 huérfanos), pero `deleteProjectImage` no lanza si
-- falla, así que los huérfanos van a aparecer; y la captura de un proyecto
-- oculto seguía siendo enumerable aunque el proyecto ya no se viera.
--
-- **Quitarla no deja al sitio sin imágenes.** En un bucket público, la
-- descarga por la URL pública (`/object/public/…`, la que arma `getMediaUrl`)
-- se sirve sin comprobar políticas; estas solo gobiernan el listado y las
-- descargas autenticadas. Documentación de Supabase, Storage → Access control,
-- leída el 24 dic 2026.
--
-- El admin conserva `select`, y lo necesita: `remove()` devuelve los objetos
-- borrados, y para ese RETURNING Postgres pide permiso de lectura. Sin esta
-- parte, borrar una captura desde /admin fallaría. Puede usarlo porque
-- `es_admin()` tiene su grant a `authenticated` (migración 20261220140000);
-- el revoke de 20261224031800 solo quitó el acceso implícito de `anon`.

drop policy if exists project_media_public_read on storage.objects;

create policy project_media_admin_read on storage.objects for
select to authenticated using (
  bucket_id = 'project-media'
  and public.es_admin()
);

-- ---------------------------------------------------------------------------
-- 2. search_path fijo en set_updated_at()
-- ---------------------------------------------------------------------------
-- Era la única de las tres funciones sin `search_path` fijo. Es `security
-- invoker`, así que el riesgo real es bajo, pero el linter de Supabase lo
-- marca y no cuesta nada cerrarlo.
--
-- `now()` sigue resolviéndose con el search_path vacío porque vive en
-- pg_catalog, que Postgres busca siempre.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- 3. El CHECK de image_path ya no distingue mayúsculas
-- ---------------------------------------------------------------------------
-- `!~ '^[a-z]+://'` dejaba pasar `HTTPS://cualquier-cosa`. No tenía
-- consecuencia, porque `getMediaUrl()` concatena la ruta y el resultado no
-- puede salir del dominio de Supabase, pero una regla que se salta cambiando
-- una letra a mayúscula no es una regla. `~*` la hace insensible.
--
-- El segundo `!~` se queda sensible a propósito: busca dos puntos seguidos,
-- donde las mayúsculas no pintan nada.
--
-- Gemelo del regex de `image_path` en projectSchema.ts, que lleva la bandera
-- `i` por lo mismo. Si cambias uno, cambia el otro en el mismo commit.

alter table public.projects
  drop constraint if exists projects_image_path_relative;

alter table public.projects
  add constraint projects_image_path_relative check (
    image_path is null
    or (
      image_path !~* '^[a-z]+://'
      and image_path !~ '\.\.'
    )
  );
