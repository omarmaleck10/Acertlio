"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import { redeemInviteAction, type RedeemInviteResult } from "@/app/invitacion/[code]/actions";
import { Input, Label } from "@/components/ui/input";

const initial: RedeemInviteResult = { error: null };

const PLANS = [
  { key: "starter", name: "Starter", seats: 20, price: "49,95 €" },
  { key: "pro", name: "Pro", seats: 50, price: "89,95 €" },
  { key: "business", name: "Business", seats: 100, price: "149,95 €" },
] as const;

type Props = {
  code: string;
  plan: "starter" | "pro" | "business";
  academyName: string;
  contactName: string;
  contactEmail: string;
  trialLabel: string;
};

export function InviteSignupForm(props: Props) {
  const [state, formAction] = useActionState(redeemInviteAction, initial);
  const [plan, setPlan] = useState<Props["plan"]>(props.plan);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="code" value={props.code} />
      <input type="hidden" name="plan" value={plan} />

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink">Plan para tu academia</legend>
        <div className="grid grid-cols-3 gap-2" role="radiogroup">
          {PLANS.map((p) => {
            const active = p.key === plan;
            return (
              <button
                key={p.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPlan(p.key)}
                className={`relative rounded-xl border p-3 text-left transition-colors ${
                  active ? "border-navy bg-navy-50" : "border-rule bg-white hover:border-navy/40"
                }`}
              >
                {active && (
                  <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-navy text-white">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                )}
                <span className="block font-display text-sm font-semibold text-ink">{p.name}</span>
                <span className="block text-[11px] text-muted">{p.seats} plazas</span>
                <span className="mt-1 block text-[11px] text-muted">
                  <span className="line-through">{p.price}/mes</span>{" "}
                  <span className="font-semibold text-ok">0 €</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted">
          {props.trialLabel} gratis con el plan que elijas. Puedes cambiarlo después.
        </p>
      </fieldset>

      <div>
        <Label htmlFor="academyName">Nombre de la academia</Label>
        <Input id="academyName" name="academyName" defaultValue={props.academyName} required minLength={3} maxLength={120} />
      </div>

      <div>
        <Label htmlFor="cif">CIF (opcional)</Label>
        <Input id="cif" name="cif" placeholder="B12345678" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="adminName">Tu nombre</Label>
          <Input id="adminName" name="adminName" defaultValue={props.contactName} required minLength={3} autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={props.contactEmail} placeholder="tu@academia.com" required autoComplete="email" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="password">Contraseña</Label>
          <Input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" />
        </div>
        <div>
          <Label htmlFor="passwordConfirm">Repítela</Label>
          <Input id="passwordConfirm" name="passwordConfirm" type="password" required minLength={8} autoComplete="new-password" />
        </div>
      </div>
      <p className="-mt-2 text-xs text-muted">Mínimo 8 caracteres.</p>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm">
        <input type="checkbox" name="acceptTerms" className="mt-0.5 shrink-0" required />
        <span className="text-muted">
          Acepto los{" "}
          <a href="/legal/terminos" className="text-navy underline underline-offset-2" target="_blank">
            términos
          </a>{" "}
          y la{" "}
          <a href="/legal/privacidad" className="text-navy underline underline-offset-2" target="_blank">
            política de privacidad
          </a>
          .
        </span>
      </label>

      {state.error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-bad/30 bg-bad/5 px-3 py-2.5 text-sm text-bad">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <SubmitButton label={`Activar mis ${props.trialLabel} gratis`} />

      <p className="text-center text-xs text-muted">
        Sin tarjeta. Código <span className="font-mono font-semibold text-ink">{props.code}</span> · de un solo uso.
      </p>
    </form>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint font-display text-base font-semibold text-navy transition-colors hover:bg-mint-600 disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Creando la cuenta…
        </>
      ) : (
        label
      )}
    </button>
  );
}
