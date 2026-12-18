import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { ContactForm } from "@/components/marketing/contact-form";
import { Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Solicita una demo en directo de Acertlio o cuéntanos sobre tu academia. Respondemos en menos de 24 horas en días laborables.",
  alternates: { canonical: "/contacto" },
};

export default async function ContactoPage(props: {
  searchParams: Promise<{ asunto?: string; plan?: string }>;
}) {
  const sp = await props.searchParams;
  const initialTopic =
    sp.plan === "enterprise" || sp.asunto === "enterprise"
      ? "enterprise"
      : sp.asunto === "alumno" || sp.asunto === "otro"
        ? sp.asunto
        : "demo";
  return (
    <>
      <MarketingHeader />

      <main className="border-b border-rule">
        <section className="max-w-site mx-auto px-6 py-20 grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-wider text-saffron mb-3">Contacto</p>
            <h1 className="font-semibold text-5xl text-ink tracking-tight leading-[1.05]">
              Cuéntanos sobre tu academia.
            </h1>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              Respondemos en menos de 24 horas en días laborables. Si quieres demo, dinos cuántos alumnos preparáis Cambridge al año.
            </p>
            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-muted">
                <Mail className="h-4 w-4" />
                <a href="mailto:hola@acertlio.com" className="hover:text-navy underline-offset-2 hover:underline">hola@acertlio.com</a>
              </div>
              <div className="flex items-center gap-3 text-muted">
                <MapPin className="h-4 w-4" />
                <span>España</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialTopic={initialTopic} />
          </div>
        </section>
      </main>

      <MarketingFooter />
    </>
  );
}
