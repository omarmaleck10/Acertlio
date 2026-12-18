import Link from "next/link";
import type { Metadata } from "next";
import { RecoverShell } from "../layout-shell";
import { NewPasswordForm } from "@/components/auth/recover-forms";

export const metadata: Metadata = {
  title: "Nueva contraseña",
  robots: { index: false, follow: false },
};

export default async function NuevaContrasenaPage(props: {
  searchParams: Promise<{ token_hash?: string; type?: string }>;
}) {
  const { token_hash, type } = await props.searchParams;
  const valid = Boolean(token_hash) && (type ?? "recovery") === "recovery";
  return (
    <RecoverShell
      title="Crea una contraseña nueva"
      intro={valid ? "Elige una contraseña que no uses en otras webs." : "Este enlace no es válido o está incompleto."}
    >
      {valid ? (
        <NewPasswordForm tokenHash={token_hash!} />
      ) : (
        <Link href="/recuperar" className="font-medium text-navy underline">
          Pedir un enlace nuevo
        </Link>
      )}
    </RecoverShell>
  );
}
