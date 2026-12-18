"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  requestPasswordResetAction,
  setNewPasswordAction,
  type RecoverState,
  type NewPasswordState,
} from "@/app/recuperar/actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

function Submit({ label, busy }: { label: string; busy: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> {busy}
        </>
      ) : (
        label
      )}
    </Button>
  );
}

function ErrorBox({ text }: { text: string }) {
  return (
    <div role="alert" className="flex items-start gap-2 rounded border border-bad/30 bg-bad/5 px-3 py-2.5 text-sm text-bad">
      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
      <span>{text}</span>
    </div>
  );
}

export function RequestResetForm() {
  const [state, action] = useActionState<RecoverState, FormData>(requestPasswordResetAction, {
    sent: false,
    error: null,
  });

  if (state.sent) {
    return (
      <div className="rounded-lg border border-ok/30 bg-mint-soft px-4 py-4 text-sm text-ink">
        <p className="flex items-center gap-2 font-semibold text-navy">
          <CheckCircle2 className="h-4 w-4 text-ok" /> Revisa tu correo
        </p>
        <p className="mt-2">
          Si hay una cuenta con ese email, te hemos enviado un enlace para crear una contraseña nueva.
          Mira también en spam o promociones.
        </p>
        <p className="mt-4">
          <Link href="/login" className="font-medium text-navy underline">Volver a iniciar sesión</Link>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4" noValidate>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Web <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <Label htmlFor="email">Email de tu cuenta</Label>
        <Input id="email" name="email" type="email" placeholder="tu@email.com" autoComplete="email" required autoFocus />
      </div>
      {state.error && <ErrorBox text={state.error} />}
      <Submit label="Enviarme el enlace" busy="Enviando…" />
    </form>
  );
}

export function NewPasswordForm({ tokenHash }: { tokenHash: string }) {
  const [state, action] = useActionState<NewPasswordState, FormData>(setNewPasswordAction, { error: null });
  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="token_hash" value={tokenHash} />
      <div>
        <Label htmlFor="password">Contraseña nueva</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required autoFocus />
        <p className="mt-1 text-xs text-muted">Mínimo 8 caracteres.</p>
      </div>
      <div>
        <Label htmlFor="password2">Repite la contraseña</Label>
        <Input id="password2" name="password2" type="password" autoComplete="new-password" minLength={8} required />
      </div>
      {state.error && <ErrorBox text={state.error} />}
      <Submit label="Guardar contraseña" busy="Guardando…" />
    </form>
  );
}
