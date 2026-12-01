import { EditorialGuide } from "@/components/editorial-guide";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { formatDatePt } from "@/lib/format";

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * SSG: todo o blog é gerado no build. No M1 só existe 1 ficheiro em
 * content/blog/, mas a rota já está pronta para os restantes 82 posts
 * (M3) sem alterar nenhuma linha aqui — basta acrescentar .mdx.
 */
// Só os slugs gerados no build: qualquer outro dá 404 sem chegar a ler ficheiros.
export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const content = getBlogPost(slug);
    return buildMetadata({
      path: content.routePath,
      title: content.title,
      description: content.description,
      ogType: content.ogType,
    });
  } catch {
    return {};
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  let content;
  try {
    content = getBlogPost(slug);
  } catch {
    notFound();
  }

  const postingSchema = blogPostingSchema({
    headline: content.title,
    description: content.description,
    path: content.routePath,
    author: content.author ?? "ViannaLegal",
    datePublished: content.datePublished ?? "",
    dateModified: content.dateModified ?? content.datePublished ?? "",
  });

  const faqItems = content.faq.length > 0 ? content.faq : content.faqFromBody;
  const citesIrn = content.bodyHtml.includes("quadros do IRN");

  const isGuide = slug === "como-tirar-cidadania-portuguesa";
  return (
    <main style={isGuide ? { maxWidth: "none", padding: 0 } : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postingSchema)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: content.h1, path: content.routePath },
          ]),
        )}
      />
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(faqSchema(faqItems))}
        />
      )}

      {isGuide ? <EditorialGuide content={content} /> : <div className="editorial-article">
      <nav className="article-breadcrumb" aria-label="Localização"><a href="/">Início</a> / <a href="/blog">Biblioteca jurídica</a></nav>
      <p className="library-eyebrow">Biblioteca jurídica · Artigo</p>
      <h1>{content.h1}</h1>
      <p className="meta-line">
        Por {content.author ?? "ViannaLegal"} · Atualizado em{" "}
        {formatDatePt(content.dateModified ?? content.datePublished)}
        {citesIrn && " · Fonte dos prazos: quadros do IRN, outubro de 2026"}
      </p>
      <div className="answer-block">{content.answerBlock}</div>

      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />

      {content.faq.length > 0 && content.faqFromBody.length === 0 && (
        <section aria-label="Perguntas frequentes">
          <h2>Perguntas frequentes</h2>
          {content.faq.map((item) => (
            <div className="faq-item" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>
      )}
      <aside className="article-related" aria-label="Continue a leitura"><h2>Continue a leitura</h2><ul><li><a href="/blog/como-tirar-cidadania-portuguesa">Guia de cidadania portuguesa</a></li><li><a href="/cidadania-portuguesa">Vias de nacionalidade</a></li><li><a href="/blog">Todos os artigos</a></li></ul></aside>
      <p className="meta-line">Conteúdo informativo — não substitui a análise jurídica individual.</p>
      </div>}
    </main>
  );
}
