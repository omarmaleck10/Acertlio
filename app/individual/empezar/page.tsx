/**
 * /individual/empezar
 *
 * Formulario de registro SIN tarjeta. El botón de envío llama a
 * /api/individual/signup, y en caso de éxito redirige al dashboard.
 *
 * Reemplaza la versión anterior que creaba una Stripe Checkout Session.
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Level = "A2" | "B1" | "B2" | "C1" | "C2";
type Interval = "monthly" | "yearly";

const LEVELS: { value: Level; label: string }[] = [
  { value: "A2", label: "A2 Key (KET) · Nivel principiante" },
  { value: "B1", label: "B1 Preliminary (PET) · Nivel intermedio" },
  { value: "B2", label: "B2 First (FCE) · Nivel intermedio alto" },
  { value: "C1", label: "C1 Advanced (CAE) · Nivel avanzado" },
  { value: "C2", label: "C2 Proficiency (CPE) · Nivel dominio" },
];

const SOURCES = [
  { value: "google", label: "Google" },
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "friend", label: "Un amigo o familiar" },
  { value: "academy", label: "Mi academia" },
  { value: "other", label: "Otro" },
];

export default function EmpezarIndividualPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    password2: "",
    level: "" as Level | "",
    source: "" as string,
    billing_interval: "monthly" as Interval,
    accept_terms: false,
  });
  const [showPwd, setShowPwd] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (form.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (form.password !== form.password2) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!form.level) {
      setError("Elige un nivel.");
      return;
    }
    if (!form.accept_terms) {
      setError("Debes aceptar los términos y la política de privacidad.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/individual/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.full_name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          level: form.level,
          billing_interval: form.billing_interval,
          source: form.source || undefined,
          website: honeypot || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "No se pudo completar el registro.");
        setLoading(false);
        return;
      }

      // Cuenta creada y confirmada. Iniciamos sesión con el cliente del
      // proyecto (@supabase/ssr), que guarda la sesión en cookies para que
      // el middleware la reconozca.
      const sb = createClient();
      const { error: signInErr } = await sb.auth.signInWithPassword({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      if (signInErr) {
        // La cuenta existe aunque falle el login automático
        router.push("/login");
        return;
      }
      // Navegación completa para que el servidor lea las cookies nuevas
      window.location.href = "/alumno?welcome=1";
    } catch (e: any) {
      setError("Error inesperado: " + (e?.message || String(e)));
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 flex items-center justify-between text-sm">
          <Link href="/" className="text-navy font-bold">Acertlio</Link>
          <Link href="/precios" className="text-muted hover:text-navy">
            ← Ver todos los planes
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-[1fr,320px]">
          {/* Formulario */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-saffron">
              Plan Individual · Cambridge Computer-Based
            </p>
            <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Empieza tu preparación
            </h1>
            <p className="mt-2 text-muted">
              Crea tu cuenta y en menos de 1 minuto tendrás acceso a los
              simulacros de preparación del nivel Cambridge que elijas.
              <br />
              <strong className="text-navy">7 días gratis · sin tarjeta.</strong>
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-6">
              {/* Campo trampa para bots: oculto para personas y lectores de pantalla */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label>
                  Web
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>
              <Field label="1. ¿Cómo te llamas?">
                <input
                  type="text"
                  required
                  placeholder="Nombre y apellidos"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                  value={form.full_name}
                  onChange={(e) => set("full_name", e.target.value)}
                />
              </Field>

              <Field label="2. Tu email" hint="Con este email accederás a tu cuenta.">
                <input
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </Field>

              <Field label="3. Elige una contraseña">
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    required
                    placeholder="Mínimo 8 caracteres"
                    minLength={8}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 pr-12 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-navy"
                    aria-label={showPwd ? "Ocultar contraseña" : "Mostrar contraseña"}
                  >
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </Field>

              <Field label="4. Confirma tu contraseña">
                <input
                  type="password"
                  required
                  placeholder="Repite la contraseña"
                  minLength={8}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                  value={form.password2}
                  onChange={(e) => set("password2", e.target.value)}
                />
              </Field>

              <Field
                label="5. ¿Qué nivel quieres preparar?"
                hint="Solo verás simulacros de este nivel. Podrás cambiarlo más adelante."
              >
                <select
                  required
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                  value={form.level}
                  onChange={(e) => set("level", e.target.value as Level)}
                >
                  <option value="">— Elige tu nivel —</option>
                  {LEVELS.map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="6. ¿Cómo nos has conocido? (opcional)">
                <select
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/10"
                  value={form.source}
                  onChange={(e) => set("source", e.target.value)}
                >
                  <option value="">— Elige una opción —</option>
                  {SOURCES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="7. ¿Mensualmente o anualmente? (verás el precio después del trial)">
                <div className="grid grid-cols-2 gap-3">
                  <IntervalBtn
                    selected={form.billing_interval === "monthly"}
                    onClick={() => set("billing_interval", "monthly")}
                    title="Mensual"
                    subtitle="14,95 € /mes"
                  />
                  <IntervalBtn
                    selected={form.billing_interval === "yearly"}
                    onClick={() => set("billing_interval", "yearly")}
                    title="Anual"
                    subtitle="149,50 € · 2 meses gratis"
                    badge="−2 MESES"
                  />
                </div>
              </Field>

              <label className="flex items-start gap-3 text-sm text-ink">
                <input
                  type="checkbox"
                  required
                  checked={form.accept_terms}
                  onChange={(e) => set("accept_terms", e.target.checked)}
                  className="mt-1"
                />
                <span>
                  Acepto los <Link href="/legal/terminos" className="underline">términos y condiciones</Link>{" "}
                  y la <Link href="/legal/privacidad" className="underline">política de privacidad</Link>.
                </span>
              </label>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-navy px-6 py-4 text-base font-bold text-white hover:bg-navy/90 disabled:opacity-60"
              >
                {loading ? "Creando tu cuenta…" : "Crear mi cuenta gratis →"}
              </button>

              <p className="text-center text-xs text-muted">
                Sin tarjeta · sin permanencia · podrás cancelar en cualquier momento desde tu panel.
              </p>
              <p className="text-center text-sm text-muted">
                ¿Ya tienes cuenta?{" "}
                <Link href="/login" className="font-medium text-navy underline">
                  Iniciar sesión
                </Link>
              </p>
            </form>
          </div>

          {/* Caja lateral */}
          <aside className="h-fit space-y-4 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-bold text-navy">Qué incluye tu plan</h2>
            <ul className="space-y-2 text-sm text-ink">
              <li>✓ Simulacros ilimitados del nivel elegido</li>
              <li>✓ Interfaz Computer-Based con el mismo formato que el examen</li>
              <li>✓ Autocorrección instantánea de Reading</li>
              <li>✓ Primera corrección IA del Writing (menos de 1 minuto)</li>
              <li>✓ 250 ejercicios de práctica interactivos por partes del examen</li>
              <li>✓ Cancela cuando quieras, sin permanencia</li>
            </ul>
            <div className="rounded-lg bg-paper px-4 py-3 text-xs text-ink">
              <strong>7 días de prueba gratis</strong> con hasta 3 simulacros y 20 ejercicios de práctica.
              <br />
              No pedimos tarjeta hasta que decidas seguir.
            </div>
            <p className="text-xs text-muted">
              ¿Eres de una academia?{" "}
              <Link href="/precios" className="underline">
                Ver planes para academias
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function IntervalBtn({
  selected,
  onClick,
  title,
  subtitle,
  badge,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-lg border-2 px-4 py-3 text-left transition ${
        selected
          ? "border-navy bg-navy/5"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {badge && (
        <span className="absolute right-2 top-2 rounded bg-saffron px-2 py-0.5 text-[10px] font-bold text-navy">
          {badge}
        </span>
      )}
      <div className="text-xs font-bold uppercase tracking-wider text-muted">
        {title}
      </div>
      <div className="mt-1 text-lg font-bold text-navy">{subtitle}</div>
    </button>
  );
}
