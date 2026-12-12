import { ArticleIndex } from "@/components/article-index";
import { libraryTopics } from "@/content/library-topics";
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
  const topic = libraryTopics.find(({ slugs }) => slugs.includes(slug));
  const availableSlugs = new Set(getBlogSlugs());
  const relatedSlugs = topic?.slugs.filter((candidate) => candidate !== slug && availableSlugs.has(candidate)) ?? [];
  const relatedPosts = relatedSlugs
    .sort((a, b) => Number(content.bodyHtml.includes(`href="/blog/${b}"`)) - Number(content.bodyHtml.includes(`href="/blog/${a}"`)))
    .slice(0, 3)
    .map(getBlogPost);

  const headings: { id: string; label: string }[] = [];
  const reservedIds = new Set(Array.from(content.bodyHtml.matchAll(/\bid=["']([^"']+)["']/g), ([, id]) => id));
  const articleHtml = content.bodyHtml.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (original, attributes: string | undefined, label: string) => {
    const existingId = attributes?.match(/\bid=["']([^"']+)["']/)?.[1];
    let id = existingId ?? `secao-${headings.length + 1}`;
    while (!existingId && reservedIds.has(id)) id += "-artigo";
    reservedIds.add(id);
    headings.push({ id, label });
    return existingId ? original : `<h2 id="${id}"${attributes ?? ""}>${label}</h2>`;
  });

  return (
    <main className="article-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postingSchema)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Biblioteca jurídica", path: "/blog" },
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
      <header className="article-cover">
      <div className="container-width">
      <nav className="article-breadcrumb" aria-label="Localização"><a href="/">Início</a> / <a href="/blog">Biblioteca jurídica</a></nav>
      <p className="library-eyebrow">{topic ? <a href={`/blog?tema=${topic.id}#library-results-heading`}>{topic.label}</a> : "Biblioteca jurídica"}</p>
      <h1>{content.h1}</h1>
      <p className="meta-line">
        Por {content.author === "Kathia Vianna" ? <a className="byline-profile" href="/quem-somos">{content.author}</a> : content.author ?? "ViannaLegal"} · Atualizado em{" "}
        {formatDatePt(content.dateModified ?? content.datePublished)}
        {citesIrn && " · Fonte dos prazos: quadros do IRN, outubro de 2026"}
      </p>
      </div>
      </header>
      <div className="article-reading">
      <div className="answer-block">{content.answerBlock}</div>

      {headings.length >= 3 && (
        <ArticleIndex>
          <summary>Índice do artigo</summary>
          <nav aria-label="Índice do artigo">
            <ol>
              {headings.map(({ id, label }) => (
                <li key={id}><a href={`#${id}`} dangerouslySetInnerHTML={{ __html: label.replace(/<[^>]*>/g, "") }} /></li>
              ))}
            </ol>
          </nav>
        </ArticleIndex>
      )}
      <article dangerouslySetInnerHTML={{ __html: articleHtml }} />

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
      <aside className="article-related" aria-labelledby="related-reading">
        <h2 id="related-reading">Continue a leitura</h2>
        {relatedPosts.length > 0 && (
          <ul className="article-related-posts">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <a href={post.routePath}>{post.h1}</a>
                <p>{post.description}</p>
              </li>
            ))}
          </ul>
        )}
        <ul className="article-resource-links">
          <li><a href="/blog/como-tirar-cidadania-portuguesa">Guia de cidadania portuguesa</a></li>
          <li><a href="/cidadania-portuguesa">Vias de nacionalidade</a></li>
          {topic && <li><a href={`/blog?tema=${topic.id}#library-results-heading`}>Mais artigos sobre {topic.label.toLowerCase()}</a></li>}
          <li><a href="/blog">Todos os artigos</a></li>
        </ul>
      </aside>
      <p className="meta-line">Conteúdo informativo — não substitui a análise jurídica individual.</p>
      </div>
      </div>}
    </main>
  );
}
