-- 064 · Writing de alumnos de academia: primero el profesor, después la IA.
--
-- Cuando un alumno de academia entrega un Writing:
--   · la IA prepara una propuesta de nota que solo ve el profesor
--     (writing_corrections.status = 'in_progress', corrected_by_ai = true);
--   · se avisa por email al profesor (teacher_notified_at);
--   · si el profesor la corrige, se publica con su nota (status 'completed');
--   · si no la corrige antes de review_due_at, se publica la propuesta de la IA.
-- El plazo lo elige cada academia en academies.settings->>'writing_review_hours'
-- (0 = la IA publica al momento). Por defecto, 48 horas.

alter table public.writing_corrections
  add column if not exists review_due_at timestamptz,
  add column if not exists teacher_notified_at timestamptz,
  add column if not exists released_by text
    check (released_by in ('teacher', 'ai_deadline', 'ai_immediate', 'ai_individual'));

create index if not exists idx_writing_corrections_review_due
  on public.writing_corrections (review_due_at)
  where status <> 'completed';

-- El alumno solo puede leer correcciones publicadas: la propuesta de la IA
-- es privada del profesor hasta que se publica.
drop policy if exists sel_wc on public.writing_corrections;
create policy sel_wc on public.writing_corrections
  for select using (
    (student_id = auth.uid() and status = 'completed')
    or teacher_id = auth.uid()
    or (academy_id = current_academy_id() and is_academy_admin())
    or is_super_admin()
  );
