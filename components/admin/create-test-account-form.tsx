"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Copy, Loader2 } from "lucide-react";
import {
  createTestAccountAction,
  type TestAccountResult,
} from "@/app/admin/usuarios/actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

const initial: TestAccountResult = { error: null, success: null };
const LEVELS = ["A2", "B1", "B2", "C1", "C2"] as const;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      Crear cuenta de prueba
    </Button>
  );
}

export function CreateTestAccountForm() {
  const [state, formAction] = useActionState(createTestAccountAction, initial);
  const [copied, setCopied] = useState(false);

  const creds = state.credentials;
  const credsText = creds
    ? `Acceso a Acertlio (cuenta de prueba)\nWeb: https://acertlio.com/login\nEmail: ${creds.email}\nContraseña: ${creds.password}`
    : "";

  return (
    <div className="space-y-4">
      <form action={formAction} className="grid gap-4 md:grid-cols-2" noValidate>
        <div>
          <Label htmlFor="ta_name">Nombre</Label>
          <Input id="ta_name" name="full_name" placeholder="Ej. Prueba Academia Sol" required />
        </div>
        <div>
          <Label htmlFor="ta_email">Email</Label>
          <Input id="ta_email" name="email" type="email" placeholder="prueba1@acertlio.com" required />
          <p className="text-xs text-muted mt-1">
            No hace falta que el email exista: no se envía nada.
          </p>
        </div>
        <div>
          <Label htmlFor="ta_level">Nivel inicial</Label>
          <select
            id="ta_level"
            name="level"
            defaultValue="B2"
            className="h-10 w-full rounded border border-rule bg-white px-3 text-sm text-ink focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10"
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                {lv}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted mt-1">Verá igualmente los mocks de todos los niveles.</p>
        </div>
        <div>
          <Label htmlFor="ta_password">Contraseña (opcional)</Label>
          <Input id="ta_password" name="password" type="text" autoComplete="off" placeholder="Déjala vacía y se genera una" />
        </div>
        <div className="md:col-span-2">
          <SubmitButton />
        </div>
      </form>

      {state.error && (
        <p className="flex items-start gap-2 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          {state.error}
        </p>
      )}

      {state.success && creds && (
        <div className="rounded border border-ok/30 bg-ok/5 px-4 py-3 text-sm">
          <p className="flex items-center gap-2 font-medium text-ink">
            <CheckCircle2 className="h-4 w-4 text-ok" />
            {state.success} Copia los datos ahora: la contraseña no se vuelve a mostrar.
          </p>
          <pre className="mt-3 whitespace-pre-wrap rounded bg-white border border-rule px-3 py-2 font-mono text-xs text-ink">
            {credsText}
          </pre>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(credsText);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-navy hover:underline"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "Copiado" : "Copiar datos de acceso"}
          </button>
        </div>
      )}
    </div>
  );
}
