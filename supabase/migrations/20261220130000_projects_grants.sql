-- Permisos de tabla para projects.
--
-- RLS no concede permisos, solo los restringe. Son dos capas:
--   GRANT -> ¿este rol puede tocar la tabla?
--   RLS   -> de sus filas, ¿cuáles?
--
-- Sin estos GRANT, Postgres corta antes de evaluar las políticas y la API
-- devuelve 42501 "permission denied for table projects". El panel de Supabase
-- los añade solo al crear una tabla desde su interfaz; en una migración SQL
-- hay que escribirlos.
--
-- Quién puede ver u obtener QUÉ filas lo siguen decidiendo las políticas de
-- 20261220120000_projects.sql: anon solo lee las visibles, y solo el usuario
-- de admin escribe.

grant select on public.projects to anon, authenticated;

grant insert , update, delete on public.projects to authenticated;