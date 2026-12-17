-- Una fila por propuesta. Las transiciones se realizan desde acciones privadas de administración.
create table public.google_business_posts (
  source_key text primary key check (source_key ~ '^[a-z0-9_-]{1,80}$'),
  title text not null,
  source_path text not null check (source_path like '/%' and source_path not like '//%'),
  summary text not null check (length(btrim(summary)) between 1 and 1500),
  scheduled_at timestamptz,
  status text not null default 'draft' check (status in
    ('draft','approved','sending','uncertain','scheduled','processing','live','rejected','manual')),
  revision integer not null default 1 check (revision > 0),
  google_name text unique,
  last_error text,
  updated_by uuid,
  -- Solo el historial manual anterior a la cola carece de un actor de Supabase.
  check (updated_by is not null or (status = 'manual' and revision = 1)),
  updated_at timestamptz not null default now(),
  -- Un envío manual conserva la hora del registro en updated_at y libera la reserva.
  check (status in ('draft', 'manual') or scheduled_at is not null),
  check (status <> 'manual' or scheduled_at is null),
  check ((status in ('scheduled','processing','live','rejected')) = (google_name is not null))
);
alter table public.google_business_posts enable row level security;
revoke all on public.google_business_posts from public, anon, authenticated;
grant select, insert, update on public.google_business_posts to service_role;

-- Tampoco dos propuestas distintas pueden reservar el mismo minuto.
create unique index google_business_reserved_time on public.google_business_posts (scheduled_at)
  where status not in ('draft', 'rejected', 'manual');

-- Envíos confirmados en la ficha antes de instalar la cola. La marca de tiempo
-- corresponde al registro interno, no acredita una publicación visible en Maps.
-- Reservar también estas claves evita reenviar al habilitar la integración.
insert into public.google_business_posts
  (source_key, title, source_path, summary, status, updated_at)
values
  (
    'italiano_online_caffe',
    'Clases de italiano online',
    '/clases-de-italiano',
    '¿Buscas clases de italiano online y quieres empezar a hablar desde casa? Imagina que entras a una cafetería en Italia. ¿Qué dirías después de «Buongiorno»?

«Vorrei un caffè, per favore» significa «Quisiera un café, por favor». Cambia «un caffè» por «un tè» y ya sabes pedir dos bebidas.

En Idiomas WeLearn puedes practicar con un tutor por videollamada desde cualquier ciudad de Colombia o en nuestra sede de Sotomayor, Bucaramanga. Consulta horarios y precios según tu nivel y tu objetivo.',
    'manual',
    '2026-12-16T14:09:00-05:00'
  ),
  (
    'frances_sotomayor_cafe',
    'Clases de francés en Bucaramanga y online',
    '/clases-de-frances',
    '¿Te gustaría empezar clases de francés desde cero en Bucaramanga? Prueba este diálogo para pedir algo en una cafetería.

— Bonjour, je voudrais un croissant, s’il vous plaît.
— Sur place ou à emporter ?

Te preguntan si vas a comer allí o si lo quieres para llevar. ¿Qué responderías? Di «Sur place» para quedarte o «À emporter» para llevarlo.

En Idiomas WeLearn puedes practicar con un tutor en Sotomayor o por videollamada. Conoce las clases de francés y consulta la disponibilidad.',
    'manual',
    '2026-12-16T14:11:00-05:00'
  ),
  (
    'ielts_pie_chart_task_1',
    'Pie chart Task 1 · IELTS Academic',
    '/practica/ielts/academic/writing/task1/pie-charts',
    '¿Cómo describir un pie chart en IELTS Academic Writing Task 1 sin repetir porcentajes?

El 50 % equivale a «one half». En el ejercicio de WeLearn, el alquiler representa el 36 % del gasto y la comida el 22 %. Juntos suman el 58 %. ¿Cómo expresarías esa relación en inglés?

«Rent and food together accounted for more than half of total spending.»

Abre la práctica de Idiomas WeLearn, compara las demás categorías y revisa la respuesta modelo.',
    'manual',
    '2026-12-16T14:12:00-05:00'
  );
