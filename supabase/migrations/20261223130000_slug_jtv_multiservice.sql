-- Corrige el slug de JTV Multiservice.
--
-- Salió del nombre del repo (jtvMultiserviceApp) y quedó como
-- 'jtv-multiserviceapp', con un 'app' pegado que no aparece en el título del
-- proyecto ni en ningún otro sitio. La URL pasa a ser:
--
--   /proyectos/jtv-multiservice
--
-- Cumple el CHECK de formato: ^[a-z0-9]+(-[a-z0-9]+)*$.
--
-- Se puede cambiar sin más porque el sitio todavía no está publicado y no hay
-- enlaces guardados que romper. Una vez en producción, cambiar un slug pide
-- además una redirección del viejo al nuevo.
--
-- Es idempotente: aplicada dos veces no encuentra nada que cambiar la segunda.

update public.projects
set slug = 'jtv-multiservice'
where slug = 'jtv-multiserviceapp';
