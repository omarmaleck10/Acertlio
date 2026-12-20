import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarketingHeader } from "@/components/marketing/header";
import { MarketingFooter } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { MarkdownBody } from "@/components/blog/markdown";
import { listMdSlugs, readMdPost, type Block, type Inline } from "@/lib/blog-md";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { siteConfig, OG_IMAGES } from "@/lib/site-config";
import { Clock, ArrowRight, Home as HomeIcon, ChevronRight, CheckCircle2 } from "lucide-react";

// Posts en Markdown (content/blog/*.md). Los posts con carpeta propia en
// app/blog/<slug>/ tienen prioridad sobre esta ruta.
export const dynamicParams = false;

export function generateStaticParams() {
  return listMdSlugs().map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = readMdPost(slug);
  if (!post) return {};
  const { fm } = post;
  const url = `/blog/${slug}`;
  return {
    title: { absolute: `${fm.title} | ${siteConfig.name}` },
    description: fm.description,
    alternates: { canonical: url },
    keywords: fm.tags,
    openGraph: {
      images: OG_IMAGES,
      title: fm.title,
      description: fm.description,
      url,
      type: "article",
      publishedTime: `${fm.date}T00:00:00Z`,
      modifiedTime: `${fm.updatedAt ?? fm.date}T00:00:00Z`,
    },
    twitter: { card: "summary_large_image", title: fm.title, description: fm.description },
  };
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

function plain(nodes: Inline[]): string {
  return nodes
    .map((n) => (n.t === "text" ? n.v : plain(n.c)))
    .join("");
}

/** Preguntas de la sección "FAQ" / "Preguntas frecuentes": cada ### y su texto. */
function extractFaqs(blocks: Block[]): { q: string; a: string }[] {
  const start = blocks.findIndex(
    (b) => b.t === "h2" && /^(faq|preguntas frecuentes)/i.test(b.text),
  );
  if (start === -1) return [];
  const faqs: { q: string; a: string }[] = [];
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.t === "h2") break;
    if (b.t === "h3") {
      const parts: string[] = [];
      for (let j = i + 1; j < blocks.length && blocks[j].t !== "h3" && blocks[j].t !== "h2"; j++) {
        const p = blocks[j];
        if (p.t === "p") parts.push(plain(p.c));
        if (p.t === "ul" || p.t === "ol") parts.push(p.items.map(plain).join(" "));
      }
      if (parts.length) faqs.push({ q: b.text, a: parts.join(" ") });
    }
  }
  return faqs;
}

const LEVEL_LINKS: { match: RegExp; href: string; label: string }[] = [
  { match: /a2|ket/i, href: "/preparacion-a2-key-online", label: "Ver simulacros A2 Key" },
  { match: /b1|pet/i, href: "/preparacion-b1-preliminary-online", label: "Ver simulacros B1 Preliminary" },
  { match: /c2|cpe/i, href: "/preparacion-c2-proficiency-online", label: "Ver simulacros C2 Proficiency" },
  { match: /c1/i, href: "/preparacion-c1-advanced-online", label: "Ver simulacros C1 Advanced" },
  { match: /b2/i, href: "/preparacion-b2-first-online", label: "Ver simulacros B2 First" },
];

export default async function MarkdownPostPage({ params }: Props) {
  const { slug } = await params;
  const post = readMdPost(slug);
  if (!post) notFound();
  const { fm, blocks } = post;

  const toc = blocks.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2");
  const faqs = extractFaqs(blocks);
  const meta = BLOG_POSTS.find((p) => p.slug === slug);
  const level = LEVEL_LINKS.find((l) => l.match.test(slug));
  const related = BLOG_POSTS.filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const score = (p: typeof a) =>
        (p.category === meta?.category ? 2 : 0) + (level && level.match.test(p.slug) ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, 2);

  const url = `${siteConfig.url}/blog/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: fm.title,
        description: fm.description,
        author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#organization`,
          name: siteConfig.name,
          logo: { "@type": "ImageObject", url: `${siteConfig.url}/brand/icono-acertlio-512.png` },
        },
        datePublished: fm.date,
        dateModified: fm.updatedAt ?? fm.date,
        articleSection: fm.category,
        keywords: fm.tags?.join(", "),
        mainEntityOfPage: url,
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
          { "@type": "ListItem", position: 3, name: fm.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MarketingHeader />

      <main>
        <div className="border-b border-rule bg-paper">
          <div className="max-w-site mx-auto px-6 py-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted">
              <Link href="/" className="flex items-center gap-1.5 hover:text-ink">
                <HomeIcon className="h-3 w-3" />
                Acertlio
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/blog" className="hover:text-ink">Blog</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-ink line-clamp-1">{fm.title}</span>
            </nav>
          </div>
        </div>

        <section className="border-b border-rule">
          <div className="max-w-site mx-auto px-6 pt-12 pb-8">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-wider text-saffron mb-3 font-medium">
                {fm.category}
                {fm.tags?.[0] ? ` · ${fm.tags[0]}` : ""}
              </p>
              <h1 className="font-semibold text-4xl md:text-5xl text-ink tracking-tight leading-[1.05]">
                {fm.title}
              </h1>
              <p className="mt-5 text-lg text-muted leading-relaxed">{fm.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted">
                <span>{formatDate(fm.date)}</span>
                {fm.readingTime && (
                  <>
                    <span>·</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {fm.readingTime.replace(/\s*min$/, "")} min de lectura
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <article className="max-w-site mx-auto px-6 py-12 grid lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-3 order-2 lg:order-1 hidden lg:block">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs uppercase tracking-wider text-muted font-medium mb-4">En este artículo</p>
              <nav className="space-y-2">
                {toc.map((h) => (
                  <a key={h.id} href={`#${h.id}`} className="block text-sm text-muted hover:text-navy transition-colors">
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9 order-1 lg:order-2 max-w-3xl">
            <MarkdownBody blocks={blocks} />

            <div className="mt-16 rounded-lg bg-navy text-white p-8 md:p-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                  <p className="text-xs uppercase tracking-wider text-white/70 font-semibold">Empezar hoy</p>
                </div>
                <h2 className="font-semibold text-2xl md:text-3xl leading-tight">
                  Pasa de la teoría a la práctica.
                </h2>
                <p className="mt-4 text-white/80 leading-relaxed">
                  7 días gratis sin tarjeta: simulacros en formato Computer-Based, corrección IA del Writing por
                  los 4 criterios públicos de Cambridge y ejercicios de práctica interactivos.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/empezar">
                    <Button variant="secondary" size="lg" className="bg-white text-ink">
                      Empezar gratis 7 días
                    </Button>
                  </Link>
                  <Link href={level?.href ?? "/correccion-writing-ia"}>
                    <Button variant="ghost" size="lg" className="text-white border border-white/30">
                      {level?.label ?? "Ver la corrección IA"}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {related.length > 0 && (
              <div className="mt-16 pt-8 border-t border-rule">
                <p className="text-xs uppercase tracking-wider text-muted font-medium mb-6">Sigue leyendo</p>
                <div className="space-y-4">
                  {related.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="group flex items-start gap-4 rounded-lg border border-rule p-6 hover:border-navy transition-colors"
                    >
                      <div className="flex-1">
                        <p className="text-xs uppercase tracking-wider text-saffron font-medium mb-2">{p.category}</p>
                        <h3 className="font-semibold text-lg text-ink group-hover:text-navy transition-colors">{p.title}</h3>
                        <p className="text-sm text-muted mt-2 leading-relaxed">{p.excerpt}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted group-hover:text-navy transition-colors flex-shrink-0 mt-1" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-navy hover:gap-2.5 transition-all">
                <ArrowRight className="h-4 w-4 rotate-180" />
                Volver al blog
              </Link>
            </div>
          </div>
        </article>
      </main>

      <MarketingFooter />
    </>
  );
}
