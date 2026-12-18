"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, Check, Copy, Loader2 } from "lucide-react";
import { createInviteAction, type CreateInviteResult } from "@/app/admin/invitaciones/actions";
import { Input, Label } from "@/components/ui/input";

const initial: CreateInviteResult = { error: null };

export function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* el navegador no deja copiar: el texto sigue visible para copiarlo a mano */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-navy/40"
    >
      {done ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
      {done ? "Copiado" : label}
    </button>
  );
}

function trialLabel(days: number): string {
  if (days % 30 === 0) return days === 30 ? "1 mes" : `${days / 30} meses`;
  return `${days} días`;
}

export function CreateInviteForm() {
  const [state, formAction] = useActionState(createInviteAction, initial);

  const message =
    state.link && state.trialDays
      ? `Hola${state.contactName ? ` ${state.contactName.split(" ")[0]}` : ""}, como te comenté, aquí tienes la invitación de ${state.academyName} para Acertlio: ${state.link}\n\nSon ${trialLabel(state.trialDays)} gratis para la academia, sin tarjeta. El enlace es personal y solo funciona una vez.`
      : "";

  return (
    <div className="space-y-6">
      <form action={formAction} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <Label htmlFor="academy_name">Academia</Label>
          <Input id="academy_name" name="academy_name" required placeholder="English Studio Triana" />
        </div>
        <div>
          <Label htmlFor="contact_name">Persona de contacto (opcional)</Label>
          <Input id="contact_name" name="contact_name" placeholder="Lucía Pérez" />
        </div>
        <div>
          <Label htmlFor="contact_email">Su email (opcional)</Label>
          <Input id="contact_email" name="contact_email" type="email" placeholder="lucia@academia.com" />
        </div>
        <div>
          <Label htmlFor="plan">Plan propuesto</Label>
          <select id="plan" name="plan" defaultValue="pro" className="h-10 w-full rounded-md border border-rule bg-white px-3 text-sm">
            <option value="starter">Starter · 20 plazas</option>
            <option value="pro">Pro · 50 plazas</option>
            <option value="business">Business · 100 plazas</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="trial_days">Días gratis</Label>
            <Input id="trial_days" name="trial_days" type="number" min={1} max={365} defaultValue={60} />
          </div>
          <div>
            <Label htmlFor="expires_in_days">Caduca en (días)</Label>
            <Input id="expires_in_days" name="expires_in_days" type="number" min={0} max={365} defaultValue={60} />
          </div>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="personal_message">Mensaje personal (opcional, sale en la página)</Label>
          <textarea
            id="personal_message"
            name="personal_message"
            maxLength={600}
            rows={3}
            placeholder="Si lo dejas vacío, sale un texto de agradecimiento general firmado por ti."
            className="w-full rounded-md border border-rule bg-white px-3 py-2 text-sm"
          />
        </div>

        {state.error && (
          <div role="alert" className="flex items-start gap-2 rounded border border-bad/30 bg-bad/5 px-3 py-2.5 text-sm text-bad md:col-span-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{state.error}</span>
          </div>
        )}

        <div className="md:col-span-2">
          <Submit />
          <p className="mt-2 text-xs text-muted">«Caduca en 0» = no caduca. El código sirve una sola vez.</p>
        </div>
      </form>

      {state.link && (
        <div className="rounded-xl border border-mint/50 bg-mint-soft p-5">
          <p className="text-sm font-semibold text-ink">Invitación creada para {state.academyName}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="rounded-md bg-white px-3 py-1.5 text-sm text-ink">{state.link}</code>
            <CopyButton text={state.link} label="Copiar enlace" />
          </div>
          <p className="mt-4 text-xs font-medium text-muted">Mensaje listo para WhatsApp o email:</p>
          <pre className="mt-1 whitespace-pre-wrap rounded-md bg-white p-3 font-sans text-sm text-ink">{message}</pre>
          <div className="mt-2">
            <CopyButton text={message} label="Copiar mensaje" />
          </div>
        </div>
      )}
    </div>
  );
}

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-10 items-center gap-2 rounded-full bg-mint px-5 font-display text-sm font-semibold text-navy hover:bg-mint-600 disabled:opacity-60"
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      Crear invitación
    </button>
  );
}
