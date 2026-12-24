-- 'Tailwind CSS' pasa a 'Tailwind'.
--
-- La migración 20261223120000 guardó 'Tailwind CSS'. Chan prefiere 'Tailwind'
-- a secas, que además es como ya aparece en las habilidades de
-- src/data/profile.ts.
--
-- Va en una migración nueva y no corrigiendo aquella porque aquella ya estaba
-- aplicada: una migración aplicada es historial, no estado. Editarla no
-- cambia nada en remoto (la CLI la ve como hecha y no la vuelve a correr) y
-- deja el repo diciendo algo distinto de lo que de verdad pasó en la base.
--
-- Es idempotente: aplicada dos veces no encuentra nada que cambiar la segunda.

update public.projects
set technologies = array_replace(technologies, 'Tailwind CSS', 'Tailwind')
where 'Tailwind CSS' = any (technologies);
