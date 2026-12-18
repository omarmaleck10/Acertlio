import type { Metadata } from "next";
import { RecoverShell } from "./layout-shell";
import { RequestResetForm } from "@/components/auth/recover-forms";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
  robots: { index: false, follow: false },
};

export default function RecuperarPage() {
  return (
    <RecoverShell
      title="¿Olvidaste tu contraseña?"
      intro="Escribe el email de tu cuenta y te enviamos un enlace para crear una nueva."
    >
      <RequestResetForm />
    </RecoverShell>
  );
}
