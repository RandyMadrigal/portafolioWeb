-- Tabla de proyectos del portafolio, con RLS y el bucket de medios.
--
-- La validación REAL vive aquí, no en el frontend: cualquiera puede llamar a la
-- API de Supabase sin pasar por la interfaz, así que Zod solo mejora la
-- experiencia en el formulario y Postgres es quien decide qué entra.
--
-- Al cambiar una regla de este archivo hay que cambiar su equivalente en el
-- esquema Zod del panel, en el mismo commit.

-- ---------------------------------------------------------------------------
-- Tabla
-- ---------------------------------------------------------------------------


create table if not exists public.projects (
  id           uuid        primary key default gen_random_uuid(),
  name         text        not null,
  slug         text        not null,
  summary      text,
  description  text        not null,
  repo         text        not null,
  demo         text,
  technologies text[]      not null,
  image_path   text,
  flow         jsonb,
  pseudocode   text,
  featured     boolean     not null default false,
  embed_demo   boolean     not null default true,
  visible      boolean     not null default true,
  sort_order   integer     not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),

  constraint projects_slug_unique unique (slug),

  constraint projects_name_len check (char_length(name) between 1 and 80),
  constraint projects_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint projects_summary_len check (summary is null or char_length(summary) <= 160),
  constraint projects_description_len check (char_length(description) between 1 and 2000),
  constraint projects_repo_len check (char_length(repo) between 1 and 100),
  constraint projects_demo_https check (demo is null or demo ~ '^https://'),
  constraint projects_pseudocode_len check (pseudocode is null or char_length(pseudocode) <= 2000),
  constraint projects_technologies_len check (cardinality(technologies) between 1 and 12),
  constraint projects_sort_order_positive check (sort_order >= 0),

-- image_path guarda la ruta DENTRO del bucket, nunca una URL completa ni un
-- salto de directorio.
constraint projects_image_path_relative check (
    image_path is null
    or (
        image_path ! ~ '^[a-z]+://'
        and image_path ! ~ '\.\.'
    )
),

-- flow es opcional (los proyectos de práctica no tienen uno), pero si existe
-- debe traer las cuatro etapas que dibuja la página de detalle. Sin este
-- CHECK, jsonb aceptaría cualquier cosa.
constraint projects_flow_shape check (
    flow is null or (
      jsonb_typeof(flow) = 'object'
      and flow ? 'problem'
      and flow ? 'decision'
      and flow ? 'solution'
      and flow ? 'result'
    )
  )
);

-- La consulta pública es "visibles, en orden": este índice la cubre entera.
create index if not exists projects_visible_sort_idx on public.projects (visible, sort_order);

-- ---------------------------------------------------------------------------
-- updated_at automático (no cabe en un CHECK, va en trigger)
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS: la seguridad real del proyecto, porque no hay backend propio
-- ---------------------------------------------------------------------------

alter table public.projects enable row level security;

-- Cualquiera lee los proyectos visibles.
drop policy if exists projects_select_visible on public.projects;

create policy projects_select_visible on public.projects for
select to anon, authenticated using (visible = true);

-- admin además lee los ocultos (las políticas permisivas se suman con OR).
drop policy if exists projects_select_owner on public.projects;

create policy projects_select_owner
  on public.projects for select
  to authenticated
  using (auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid);

-- Y es el único que escribe.
drop policy if exists projects_insert_owner on public.projects;

create policy projects_insert_owner
  on public.projects for insert
  to authenticated
  with check (auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid);

drop policy if exists projects_update_owner on public.projects;

create policy projects_update_owner
  on public.projects for update
  to authenticated
  using (auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid)
  with check (auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid);

drop policy if exists projects_delete_owner on public.projects;

create policy projects_delete_owner
  on public.projects for delete
  to authenticated
  using (auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid);

-- ---------------------------------------------------------------------------
-- Storage: capturas y GIFs de los proyectos
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-media',
  'project-media',
  true,
  5242880, -- 5 MB, el mismo tope que valida el formulario del panel
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

drop policy if exists project_media_public_read on storage.objects;

create policy project_media_public_read on storage.objects for
select to anon, authenticated using (bucket_id = 'project-media');

drop policy if exists project_media_owner_insert on storage.objects;

create policy project_media_owner_insert
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'project-media'
    and auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid
  );

drop policy if exists project_media_owner_update on storage.objects;

create policy project_media_owner_update
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'project-media'
    and auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid
  );

drop policy if exists project_media_owner_delete on storage.objects;

create policy project_media_owner_delete
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'project-media'
    and auth.uid() = '5bb4de8e-6bcc-4762-8449-9534f1c114cd'::uuid
  );