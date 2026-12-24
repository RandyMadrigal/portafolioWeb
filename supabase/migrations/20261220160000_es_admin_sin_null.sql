-- es_admin() no puede devolver NULL.
--
-- Sin sesión, auth.uid() es NULL y `NULL = '<uuid>'` da NULL, no false. En
-- PL/pgSQL `if not NULL then ...` NO entra, así que el control de autorización
-- de reordenar_proyectos se saltaba entero para una llamada anónima.
--
-- Comprobado contra la API: un anónimo pasaba el primer if y llegaba a las
-- validaciones de más abajo. No llegó a escribir porque la función es
-- `security invoker` y RLS frenaba el UPDATE, pero el guardia de la función
-- era decorativo.
--
-- En las políticas RLS no se notaba: ahí un NULL se trata como "no cumple".
-- El problema aparece en cuanto el resultado se usa dentro de un `if`.

create or replace function public.es_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.uid() = '7a25746f-351c-4c96-a6a7-272e8630fc32'::uuid, false)
$$;

-- Segunda red: aunque es_admin() volviera a devolver NULL algún día, `is not
-- true` sí entra con NULL, mientras que `not ...` no.
create or replace function public.reordenar_proyectos(ids uuid[])
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  total integer;
begin
  if public.es_admin() is not true then
    raise exception 'Solo el administrador puede reordenar los proyectos'
      using errcode = '42501';
  end if;

  if ids is null or cardinality(ids) = 0 then
    raise exception 'No se recibió ningún proyecto que ordenar'
      using errcode = '23514';
  end if;

  if cardinality(ids) <> (select count(distinct id) from unnest(ids) as id) then
    raise exception 'La lista trae proyectos repetidos'
      using errcode = '23514';
  end if;

  select count(*) into total from public.projects;

  if total <> cardinality(ids) then
    raise exception 'La lista debe traer los % proyectos, llegaron %',
      total, cardinality(ids)
      using errcode = '23514';
  end if;

  update public.projects as p
  set sort_order = nuevo.posicion
  from (
    select
      unnest(ids) as id,
      generate_subscripts(ids, 1) - 1 as posicion
  ) as nuevo
  where p.id = nuevo.id
    and p.sort_order is distinct from nuevo.posicion;
end;
$$;
