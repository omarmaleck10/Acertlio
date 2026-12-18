"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { sendContactAction, type ContactState } from "@/app/contacto/actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

const TOPICS: { value: string; label: string }[] = [
  { value: "demo", label: "Quiero una demo para mi academia" },
  { value: "enterprise", label: "Plan Enterprise (más de 100 alumnos)" },
  { value: "alumno", label: "Soy alumno y tengo una duda" },
  { value: "otro", label: "Otra consulta" },
];

const selectCls =
  "h-10 w-full rounded border border-rule bg-white px-3 text-sm text-ink focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Enviando…
        </>
      ) : (
        "Enviar mensaje"
      )}
    </Button>
  );
}

export function ContactForm({ initialTopic }: { initialTopic: string }) {
  const [state, action] = useActionState<ContactState, FormData>(sendContactAction, { ok: false, error: null });

  if (state.ok) {
    return (
      <div className="rounded-lg border border-rule bg-white p-8">
        <p className="flex items-center gap-2 text-lg font-semibold text-navy">
          <CheckCircle2 className="h-5 w-5 text-ok" /> Mensaje enviado
        </p>
        <p className="mt-2 text-sm text-muted">
          Te respondemos en menos de 24 horas en días laborables, al email que nos has dejado.
        </p>
      </div>
    );
  }

  const isAcademy = initialTopic !== "alumno";
  return (
    <form action={action} className="rounded-lg border border-rule bg-white p-8 space-y-5" noValidate>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Web <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <Label htmlFor="topic">¿En qué te ayudamos?</Label>
        <select id="topic" name="topic" defaultValue={initialTopic} className={selectCls}>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="name">Nombre</Label>
          <Input id="name" name="name" placeholder="Tu nombre" autoComplete="name" required />
        </div>
        <div>
          <Label htmlFor="academy">Academia {isAcademy ? "" : "(opcional)"}</Label>
          <Input id="academy" name="academy" placeholder="Nombre de la academia" autoComplete="organization" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="tu@email.com" autoComplete="email" required />
        </div>
        <div>
          <Label htmlFor="phone">Teléfono o WhatsApp (opcional)</Label>
          <Input id="phone" name="phone" type="tel" placeholder="Para coordinar la demo" autoComplete="tel" />
        </div>
      </div>

      <div>
        <Label htmlFor="size">¿Cuántos alumnos preparáis Cambridge al año? (opcional)</Label>
        <select id="size" name="size" className={selectCls} defaultValue="">
          <option value="">—</option>
          <option>Menos de 30</option>
          <option>30–80</option>
          <option>80–200</option>
          <option>Más de 200</option>
        </select>
      </div>

      <div>
        <Label htmlFor="message">Mensaje</Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={initialTopic === "demo" ? "¿Qué días y horas te vienen bien para la demo?" : "Cuéntanos qué buscas…"}
          className="w-full rounded border border-rule bg-white px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
        />
      </div>

      {state.error && (
        <div role="alert" className="flex items-start gap-2 rounded border border-bad/30 bg-bad/5 px-3 py-2.5 text-sm text-bad">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{state.error}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted">
          Usamos tus datos solo para responderte. <a href="/legal/privacidad" className="underline">Privacidad</a>.
        </p>
        <Submit />
      </div>
    </form>
  );
}
