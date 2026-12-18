import Link from "next/link";
import { Logo } from "@/components/shared/logo";

export function RecoverShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-paper flex flex-col px-6 py-8">
      <Link href="/" aria-label="Inicio" className="self-start">
        <Logo />
      </Link>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-sm">
          <h1 className="font-semibold text-3xl text-ink tracking-tight mb-2">{title}</h1>
          <p className="text-sm text-muted mb-8">{intro}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
