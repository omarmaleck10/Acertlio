-- YA APLICADA en producción (16-dic-2026). Copia para el historial del repo.
-- Las vistas del piloto respetan RLS de quien consulta y no son públicas
ALTER VIEW public.v_academy_piloto_metrics SET (security_invoker = true);
ALTER VIEW public.v_student_progress SET (security_invoker = true);
ALTER VIEW public.v_writing_ai_vs_teacher SET (security_invoker = true);
REVOKE ALL ON public.v_academy_piloto_metrics FROM anon, authenticated;
REVOKE ALL ON public.v_student_progress FROM anon, authenticated;
REVOKE ALL ON public.v_writing_ai_vs_teacher FROM anon, authenticated;

-- Funciones internas de auditoría: solo las usan los triggers (que corren como owner)
REVOKE EXECUTE ON FUNCTION public.log_audit_event(text,text,uuid,uuid,uuid,jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_profile_role_change() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_invitation() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_paper_attempt() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_writing_correction() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_activity_attempt() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.trg_audit_student_group() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.get_piloto_summary(uuid) FROM PUBLIC, anon;

DROP INDEX IF EXISTS public.idx_audit_logs_action;
