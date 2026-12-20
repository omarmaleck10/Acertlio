"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { updateWritingReviewAction } from "@/app/academia/configuracion/actions";
import type { UpdateAcademyResult } from "@/app/academia/configuracion/actions";
import { Button } from "@/components/ui/button";

const initial: UpdateAcademyResult = { error: null, success: null };

const OPTIONS = [
  { v: 24, l: "24 horas" },
  { v: 48, l: "48 horas (recomendado)" },
  { v: 72, l: "72 horas" },
  { v: 168, l: "7 días" },
  { v: 0, l: "Sin espera: la IA corrige y publica al momento" },
];

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="md" disabled={pending}>
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      Guardar
    </Button>
  );
}

export function WritingReviewForm({ hours }: { hours: number }) {
  const [state, formAction] = useActionState(updateWritingReviewAction, initial);
  return (
    <form action={formAction} className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm text-ink">
          ¿Cuánto tiempo tiene el profesor para corregir un Writing antes de que se publique la corrección de la IA?
        </legend>
        {OPTIONS.map((o) => (
          <label key={o.v} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink">
            <input
              type="radio"
              name="writing_review_hours"
              value={o.v}
              defaultChecked={hours === o.v}
              className="h-4 w-4 border-rule text-navy focus:ring-navy"
            />
            {o.l}
          </label>
        ))}
      </fieldset>
      {state.error && (
        <p className="flex items-center gap-2 text-sm text-bad">
          <AlertCircle className="h-4 w-4" /> {state.error}
        </p>
      )}
      {state.success && (
        <p className="flex items-center gap-2 text-sm text-mint-ink">
          <CheckCircle2 className="h-4 w-4" /> {state.success}
        </p>
      )}
      <Submit />
    </form>
  );
}
