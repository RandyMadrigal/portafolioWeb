-- El UUID del administrador, en un solo sitio.
--
-- Antes estaba escrito ocho veces repartido en siete políticas, así que
-- recrear el usuario en Supabase obligaba a reescribirlas todas. Ahora la
-- comprobación vive en una función y cambiar de usuario es una línea.
--
-- La regla no cambia: escribir sigue siendo solo para el usuario de admin
-- (auth.uid() = su uuid), y leer los ocultos también.

create or replace function public.es_admin()
returns boolean
language sql
stable
-- search_path vacío: la función no depende de qué esquemas haya en el camino.
set search_path = ''
as $$
  select auth.uid() = '7a25746f-351c-4c96-a6a7-272e8630fc32'::uuid
$$;

-- Las políticas la invocan como el rol de quien consulta, así que necesita permiso.
grant execute on function public.es_admin () to authenticated;

-- ---------------------------------------------------------------------------
-- projects
-- ---------------------------------------------------------------------------

drop policy if exists projects_select_owner on public.projects;

create policy projects_select_owner on public.projects for
select to authenticated using (public.es_admin ());

drop policy if exists projects_insert_owner on public.projects;

create policy projects_insert_owner on public.projects for
insert
    to authenticated
with
    check (public.es_admin ());

drop policy if exists projects_update_owner on public.projects;

create policy projects_update_owner on public.projects for
update to authenticated using (public.es_admin ())
with
    check (public.es_admin ());

drop policy if exists projects_delete_owner on public.projects;

create policy projects_delete_owner on public.projects for delete to authenticated using (public.es_admin ());

-- ---------------------------------------------------------------------------
-- Storage: bucket project-media
-- ---------------------------------------------------------------------------

drop policy if exists project_media_owner_insert on storage.objects;

create policy project_media_owner_insert on storage.objects for
insert
    to authenticated
with
    check (
        bucket_id = 'project-media'
        and public.es_admin ()
    );

drop policy if exists project_media_owner_update on storage.objects;

create policy project_media_owner_update on storage.objects for
update to authenticated using (
    bucket_id = 'project-media'
    and public.es_admin ()
);

drop policy if exists project_media_owner_delete on storage.objects;

create policy project_media_owner_delete on storage.objects for delete to authenticated using (
    bucket_id = 'project-media'
    and public.es_admin ()
);