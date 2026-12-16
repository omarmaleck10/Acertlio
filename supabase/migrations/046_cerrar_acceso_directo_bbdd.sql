-- YA APLICADA en producción (16-dic-2026). Copia para el historial del repo.
-- ═══════════════════════════════════════════════════════════════════
-- 046 · Cerrar el acceso directo a la base de datos con la clave pública
--
-- Auditoría 16-dic-2026: la web NUNCA escribe con la sesión del usuario
-- (todas las escrituras van por el servidor con service_role) y con la
-- sesión del usuario solo LEE: profiles, academies, licenses,
-- invitations, teacher_students. Por eso:
--   · anon (sin sesión): sin acceso a ninguna tabla
--   · authenticated: solo lectura, filtrada por RLS
--   · preguntas, opciones y respuestas: solo el servidor
-- Si en el futuro una pantalla necesita escribir desde el navegador,
-- hay que conceder el permiso de forma explícita y con su política.
-- ═══════════════════════════════════════════════════════════════════

-- 1 · Nadie escribe desde fuera
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER
  ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE USAGE, SELECT, UPDATE ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;

-- 2 · Visitantes sin sesión: nada
REVOKE SELECT ON ALL TABLES IN SCHEMA public FROM anon;

-- 3 · Contenido de exámenes y respuestas: solo servidor
REVOKE SELECT ON public.questions, public.question_options, public.exam_parts,
  public.audios, public.activity_questions, public.activity_question_options
  FROM authenticated;

-- 4 · Tablas nuevas que se creen en el futuro: sin acceso para anon
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon;

-- 5 · Perfiles: el alumno solo ve el suyo; profesor y director, los de su academia
DROP POLICY IF EXISTS sel_profiles ON public.profiles;
CREATE POLICY sel_profiles ON public.profiles FOR SELECT TO authenticated
USING (
  id = auth.uid()
  OR is_super_admin()
  OR (academy_id IS NOT NULL
      AND academy_id = current_academy_id()
      AND current_user_role() IN ('teacher'::user_role, 'academy_admin'::user_role))
);

-- 6 · Políticas de escritura peligrosas: fuera (doble capa por si
--     alguien vuelve a conceder permisos de escritura por error)
DROP POLICY IF EXISTS upd_profiles ON public.profiles;
DROP POLICY IF EXISTS ins_profiles ON public.profiles;
DROP POLICY IF EXISTS del_profiles ON public.profiles;
CREATE POLICY profiles_write_super ON public.profiles FOR ALL TO authenticated
  USING (is_super_admin()) WITH CHECK (is_super_admin());

DROP POLICY IF EXISTS ins_academies_signup ON public.academies;
DROP POLICY IF EXISTS upd_academies ON public.academies;
CREATE POLICY upd_academies_super ON public.academies FOR UPDATE TO authenticated
  USING (is_super_admin()) WITH CHECK (is_super_admin());

DROP POLICY IF EXISTS ins_audit ON public.audit_logs;

DROP POLICY IF EXISTS ins_attempts ON public.attempts;
DROP POLICY IF EXISTS upd_attempts ON public.attempts;
DROP POLICY IF EXISTS ins_paper_attempts ON public.paper_attempts;
DROP POLICY IF EXISTS upd_paper_attempts ON public.paper_attempts;
DROP POLICY IF EXISTS ins_answers ON public.answers;
DROP POLICY IF EXISTS upd_answers ON public.answers;
DROP POLICY IF EXISTS "Users insert own attempts" ON public.activity_attempts;
DROP POLICY IF EXISTS "Users update own attempts" ON public.activity_attempts;
DROP POLICY IF EXISTS all_licenses ON public.licenses;

-- 7 · Funciones internas: no invocables desde fuera
REVOKE EXECUTE ON FUNCTION public._acertlio_create_papers_for_exam(uuid) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public._acertlio_trg_create_papers_on_exam() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public._acertlio_trg_create_papers_on_publish() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public._acertlio_sync_teacher_students_on_group_join() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public._acertlio_sync_teacher_students_on_group_reassign() FROM PUBLIC, anon, authenticated;
-- Funciones que usan las reglas RLS: solo usuarios con sesión
REVOKE EXECUTE ON FUNCTION public.current_academy_id() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.current_user_role() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_super_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_academy_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_teacher_of(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_academy_id(), public.current_user_role(),
  public.is_super_admin(), public.is_academy_admin(), public.is_teacher_of(uuid) TO authenticated;

-- 8 · Límite de registros por IP (lo usa /api/individual/signup)
CREATE TABLE IF NOT EXISTS public.signup_attempts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ip_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_signup_attempts_ip_created ON public.signup_attempts (ip_hash, created_at DESC);
ALTER TABLE public.signup_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.signup_attempts FROM anon, authenticated;
COMMENT ON TABLE public.signup_attempts IS 'Intentos de registro individual (IP anonimizada con hash) para limitar abusos. Solo servidor.';
