-- YA APLICADA en producción (16-dic-2026). Copia para el historial del repo.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS trial_reminder_sent_at timestamptz,
  ADD COLUMN IF NOT EXISTS trial_ended_email_sent_at timestamptz;

COMMENT ON COLUMN public.profiles.trial_reminder_sent_at IS 'Cuándo se envió el aviso "te quedan 2 días de prueba" (null = no enviado)';
COMMENT ON COLUMN public.profiles.trial_ended_email_sent_at IS 'Cuándo se envió el aviso "tu prueba ha terminado" (null = no enviado)';
