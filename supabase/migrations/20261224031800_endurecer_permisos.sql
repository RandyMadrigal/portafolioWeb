-- Dos huecos encontrados en la auditoría del 23 dic 2026. Ninguno es
-- explotable hoy; los dos son defensa en profundidad.

-- ---------------------------------------------------------------------------
-- 1. La política de UPDATE de Storage no tenía WITH CHECK
-- ---------------------------------------------------------------------------
--
-- USING dice QUÉ filas se pueden tocar; WITH CHECK dice CÓMO pueden quedar.
-- Sin el segundo, el admin podía cambiarle el bucket_id a un objeto y sacarlo
-- de project-media. Hoy no hay otro bucket al que sacarlo, así que no rompe
-- nada; el día que haya uno privado, esto sería la puerta para escribir en él.
--
-- ALTER y no DROP + CREATE: es el cambio mínimo y no deja la tabla ni un
-- instante sin política.

alter policy project_media_owner_update
  on storage.objects
  using (
    bucket_id = 'project-media'
    and public.es_admin()
  )
  with check (
    bucket_id = 'project-media'
    and public.es_admin()
  );

-- ---------------------------------------------------------------------------
-- 2. es_admin() la podía ejecutar cualquiera
-- ---------------------------------------------------------------------------
--
-- Postgres concede EXECUTE a PUBLIC en cada función nueva, y PUBLIC incluye a
-- anon. El `grant ... to authenticated` de 20261220140000 añadía permiso, pero
-- no quitaba el que ya venía puesto. Comprobado contra la API: una llamada
-- anónima a /rest/v1/rpc/es_admin devolvía 200.
--
-- No llegaba a filtrar el UUID (el cuerpo de la función no es legible para
-- anon) y siempre respondía false, pero una función de autorización no tiene
-- por qué estar expuesta.
--
-- El `grant` explícito a authenticated sobrevive a este revoke, que es lo que
-- necesitan las políticas de projects y de storage.

revoke execute on function public.es_admin() from public;

-- Efecto secundario buscado: reordenar_proyectos es SECURITY INVOKER y llama a
-- es_admin(). Una llamada anónima ya no entra en la función; antes entraba y
-- la frenaba el guardia de dentro. Sigue siendo un 42501 en los dos casos.
