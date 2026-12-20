-- 063 · Fin de la prueba de las academias
--
-- Omar (20-12-2026): dos semanas antes de que termine la prueba se avisa a la
-- academia para preguntarle si quiere seguir; si no responde, al terminar la
-- prueba se da de baja.
--
-- El cron diario /api/cron/trial-emails usa estas marcas para que cada aviso
-- salga una sola vez:
--   trial_reminder_sent_at      → aviso de "faltan 2 semanas"
--   trial_last_reminder_sent_at → último aviso (quedan 3 días o menos)
--   trial_expired_at            → la prueba terminó y la academia se dio de baja
--
-- Solo se escriben desde el servidor (service role). No cambia ningún permiso.

alter table public.subscriptions
  add column if not exists trial_reminder_sent_at timestamptz,
  add column if not exists trial_last_reminder_sent_at timestamptz,
  add column if not exists trial_expired_at timestamptz;

create index if not exists idx_subscriptions_academy_trial
  on public.subscriptions (trial_ends_at)
  where academy_id is not null and status = 'trialing' and stripe_subscription_id is null;
