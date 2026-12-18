-- ACERTLIO — Invitaciones privadas para academias seleccionadas.
-- Omar crea un código de un solo uso desde /admin/invitaciones y comparte el
-- enlace acertlio.com/invitacion/<código>. Al registrarse, la academia recibe
-- una prueba más larga (por defecto 60 días) y el código queda gastado.
--
-- Solo el servidor (service role) lee y escribe: RLS activado y sin grants
-- para anon/authenticated, igual que el resto de tablas desde la migración 046.

create table if not exists public.academy_invites (
  id                 uuid primary key default gen_random_uuid(),
  code               text not null unique check (code ~ '^ACERT-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  academy_name       text not null check (char_length(academy_name) between 2 and 120),
  contact_name       text check (contact_name is null or char_length(contact_name) <= 80),
  contact_email      text check (contact_email is null or char_length(contact_email) <= 160),
  personal_message   text check (personal_message is null or char_length(personal_message) <= 600),
  plan               academy_plan not null default 'pro',
  trial_days         int not null default 60 check (trial_days between 1 and 365),
  expires_at         timestamptz,
  created_by         uuid references public.profiles(id) on delete set null,
  created_at         timestamptz not null default now(),
  used_at            timestamptz,
  used_by_academy_id uuid references public.academies(id) on delete set null,
  revoked_at         timestamptz
);

create index if not exists academy_invites_created_idx on public.academy_invites (created_at desc);

alter table public.academy_invites enable row level security;
revoke all on public.academy_invites from anon, authenticated;
