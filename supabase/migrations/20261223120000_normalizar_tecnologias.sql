-- Unifica cómo se escriben las etiquetas de tecnología.
--
-- Se escribían a mano en el panel y acabaron mezcladas entre proyectos:
-- 'react' y 'React', 'mongodb' y 'mongoDB', 'typescript' en todos. El filtro
-- de /proyectos compara sin distinguir mayúsculas, así que seguía
-- funcionando, pero en pantalla convivían tres formas de escribir lo mismo.
--
-- La lista de nombres es la misma que la de src/lib/technologies.ts, que es
-- la que normaliza lo que se guarda desde ahora. Esta migración solo arregla
-- las filas que ya estaban.
--
-- Es idempotente: aplicada dos veces no cambia nada la segunda.

with canonico (clave, nombre) as (
  values
    ('react', 'React'),
    ('typescript', 'TypeScript'),
    ('javascript', 'JavaScript'),
    ('vite', 'Vite'),
    ('tailwindcss', 'Tailwind CSS'),
    ('motion', 'Motion'),
    ('nodejs', 'Node.js'),
    ('express', 'Express'),
    ('jwt', 'JWT'),
    ('zod', 'Zod'),
    ('mongodb', 'MongoDB'),
    ('postgresql', 'PostgreSQL'),
    ('supabase', 'Supabase'),
    ('vercel', 'Vercel'),
    ('railway', 'Railway'),
    ('resend', 'Resend'),
    ('cloudinary', 'Cloudinary')
),
normalizadas as (
  select
    p.id,
    array_agg(
      coalesce(
        c.nombre,
        -- Desconocida: al menos la primera letra en mayúscula.
        upper(left(trim(t.valor), 1)) || substr(trim(t.valor), 2)
      )
      order by t.orden
    ) as technologies
  from public.projects as p
  cross join lateral unnest(p.technologies) with ordinality as t (valor, orden)
  left join canonico as c
    on c.clave = lower(regexp_replace(t.valor, '[^a-zA-Z0-9]', '', 'g'))
  group by p.id
)
update public.projects as p
set technologies = n.technologies
from normalizadas as n
where p.id = n.id
  and p.technologies is distinct from n.technologies;
