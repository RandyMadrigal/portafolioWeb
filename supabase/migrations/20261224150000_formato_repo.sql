-- Formato de `repo`, que hasta ahora solo tenía límite de longitud.
--
-- Por qué: `repoUrl()` devolvía tal cual cualquier valor que empezara por
-- http, así que un `repo` equivocado mandaba el botón «Ver código» a otro
-- sitio. Y la URL del README se arma con el mismo valor
-- (raw.githubusercontent.com/RandyMadrigal/<repo>/HEAD/README.md), donde un
-- `..` saltaría a otro repositorio en cuanto esa parte se active.
--
-- Acepta las dos formas porque las dos están guardadas (medido el 24 dic 2026:
-- siete filas con el nombre a secas y tres con la URL entera, las tres de
-- RandyMadrigal). Lo que no acepta es una dirección de otro sitio.
--
-- Comprobado contra las diez filas de hoy antes de escribir esto: las diez
-- pasan, así que el ALTER no falla.
--
-- Gemelo de FORMATO_REPO en src/features/admin/lib/projectSchema.ts. Si
-- cambias uno, cambia el otro en el mismo commit.

alter table public.projects
  add constraint projects_repo_formato check (
    repo ~* '^([A-Za-z0-9._-]+|https?://github\.com/RandyMadrigal/[A-Za-z0-9._-]+/?)$'
  );
