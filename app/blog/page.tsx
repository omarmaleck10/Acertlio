import { OG_IMAGES } from "@/lib/site-config";
import Link from "next/link";
import type { Metadata } from "next";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog Acertlio — Guías para aprobar Cambridge y preparar el Writing",
  description:
    "Guías para preparar los exámenes Cambridge, de A2 Key a C2 Proficiency: estructura, notas, Writing y Use of English, con datos oficiales. Actualizadas en 2026.",
  alternates: { canonical: "/blog" },
  keywords: [
    "blog cambridge",
    "cómo aprobar b2 first",
    "cómo aprobar c1 advanced",
    "guía preparación cambridge",
  ],
  openGraph: {
    images: OG_IMAGES,
    title: "Blog Acertlio — Guías Cambridge",
    description:
      "Guías para aprobar Cambridge escritas por profesores. B2 First, C1 Advanced, C2 Proficiency y Writing.",
    url: "/blog",
    type: "website",
  },
};

// Formatear fecha (ES)
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  // Ordenar todos los posts por fecha desc (más recientes primero)
  const posts = [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <>
      <MarketingHeader />

      <main>
        {/* Hero */}
        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 pt-20 pb-16">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-wider text-saffron mb-3 font-medium">
                Blog Acertlio
              </p>
              <h1 className="font-semibold text-4xl md:text-5xl text-ink tracking-tight leading-[1.05]">
                Guías para aprobar Cambridge.
              </h1>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Estructura, notas, estrategias y ejemplos para preparar los
                exámenes Cambridge, de A2 Key a C2 Proficiency, con los datos
                oficiales de cada examen.
              </p>
            </div>
          </div>
        </section>

        {/* Grid de artículos ordenados por fecha desc */}
        <section className="border-b border-rule bg-paper">
          <div className="max-w-site mx-auto px-6 py-16">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="font-semibold text-2xl text-ink tracking-tight">
                Todos los artículos
              </h2>
              <p className="text-sm text-muted">
                {posts.length} {posts.length === 1 ? "artículo" : "artículos"}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-lg border border-rule bg-white p-6 hover:border-navy transition-colors flex flex-col"
                >
                  <p className="text-xs uppercase tracking-wider text-saffron font-medium mb-3">
                    {post.category}
                  </p>
                  <h3 className="font-semibold text-lg text-ink leading-snug group-hover:text-navy transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-muted">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingMinutes} min
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-navy font-medium group-hover:gap-2.5 transition-all">
                    Leer artículo
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="bg-navy text-white">
          <div className="max-w-site mx-auto px-6 py-16 md:py-20 text-center">
            <h2 className="font-semibold text-3xl md:text-4xl tracking-tight">
              Deja de leer y empieza a practicar.
            </h2>
            <p className="mt-4 text-white/80 max-w-2xl mx-auto">
              7 días gratis con simulacros reales y corrección IA del Writing.
              Sin tarjeta.
            </p>
            <div className="mt-8">
              <Link
                href="/empezar"
                className="inline-block rounded-md bg-white text-ink px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Empezar gratis 7 días
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </>
  );
}
