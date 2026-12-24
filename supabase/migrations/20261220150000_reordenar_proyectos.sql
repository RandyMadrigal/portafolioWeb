-- Reordenar la lista del panel.
--
-- Reordenar toca varias filas a la vez, así que no puede hacerse con N updates
-- sueltos desde el navegador: si la conexión se corta a medias, el orden queda
-- roto. Va en una función, que es atómica, y valida dentro de la base de datos.
--
-- Recibe TODOS los ids en el orden deseado y asigna 0, 1, 2… Así sirve igual
-- para las flechas ↑↓ que para arrastrar, y el resultado nunca tiene huecos ni
-- posiciones repetidas.

create or replace function public.reordenar_proyectos(ids uuid[])
returns void
language plpgsql
-- invoker: la consulta de dentro pasa por RLS como cualquier otra.
security invoker
set search_path = ''
as $$
declare
  total integer;
begin
  if not public.es_admin() then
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

  -- Una lista parcial dejaría a los que faltan con su posición vieja, y
  -- aparecerían duplicados o huecos en el orden.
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

grant execute on function public.reordenar_proyectos(uuid[]) to authenticated;
