-- ACERTLIO — Modalidad "Práctica": ejercicios interactivos por nivel y parte del examen.
-- Solo el servidor (service role) lee y escribe estas tablas: RLS activado y sin grants
-- para anon/authenticated, igual que el resto de la app desde la migración 046.

create table if not exists public.practice_exercises (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  level         cambridge_level not null,
  part_key      text not null,            -- p.ej. 'uoe_1', 'reading_5', 'writing_1'
  position      int  not null,            -- orden dentro del nivel
  format        text not null check (format in (
                  'choice','bank','type','pairs','order','tf','error','sort','sequence','transform')),
  title         text not null,
  focus         text,                     -- etiqueta corta: "Phrasal verbs", "Conectores"...
  instructions  text not null,
  content       jsonb not null,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists practice_exercises_level_idx on public.practice_exercises (level, position);

create table if not exists public.practice_progress (
  user_id          uuid not null references public.profiles(id) on delete cascade,
  exercise_id      uuid not null references public.practice_exercises(id) on delete cascade,
  first_opened_at  timestamptz not null default now(),
  attempts_count   int not null default 0,
  last_score       int,
  best_score       int,
  total            int,
  last_completed_at timestamptz,
  primary key (user_id, exercise_id)
);
create index if not exists practice_progress_user_idx on public.practice_progress (user_id);

alter table public.practice_exercises enable row level security;
alter table public.practice_progress  enable row level security;
revoke all on public.practice_exercises from anon, authenticated;
revoke all on public.practice_progress  from anon, authenticated;

-- Carga/actualización idempotente de ejercicios desde un array JSON (upsert por slug).
create or replace function public._acertlio_load_practice(items jsonb) returns int
language plpgsql set search_path = public, pg_temp as $fn$
declare n int;
begin
  insert into practice_exercises (slug, level, part_key, position, format, title, focus, instructions, content, is_published)
  select e->>'slug', (e->>'level')::cambridge_level, e->>'part_key', (e->>'position')::int, e->>'format',
         e->>'title', e->>'focus', e->>'instructions', e->'content', true
    from jsonb_array_elements(items) e
  on conflict (slug) do update set
    level = excluded.level, part_key = excluded.part_key, position = excluded.position,
    format = excluded.format, title = excluded.title, focus = excluded.focus,
    instructions = excluded.instructions, content = excluded.content, updated_at = now();
  get diagnostics n = row_count;
  return n;
end;
$fn$;
revoke all on function public._acertlio_load_practice(jsonb) from public, anon, authenticated;
