-- ACERTLIO — Cuentas de prueba con acceso ilimitado (todos los niveles, sin trial ni límite de mocks).
-- Solo el superadmin puede activarlo desde el panel (el servidor escribe con service role;
-- los usuarios no tienen permiso de UPDATE sobre profiles desde la migración 046).
alter table public.profiles
  add column if not exists is_test_account boolean not null default false;

comment on column public.profiles.is_test_account is
  'Cuenta de prueba interna: acceso ilimitado a todos los mocks y niveles, sin trial ni facturación. Excluir de métricas.';
