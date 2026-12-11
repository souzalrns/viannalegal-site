import { EditorialImage } from "@/components/responsive-image";
import type { Metadata } from "next";
import { libraryTopics } from "@/content/library-topics";
import { LibrarySearch } from "@/components/library-search";
import { getBlogPost, getBlogSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  title: "Biblioteca Jurídica | Cidadania Portuguesa",
  description:
    "Artigos da ViannaLegal sobre cidadania portuguesa para brasileiros: vias, documentos, prazos do IRN e a Lei Orgânica 1/2026.",
});

export default function BlogIndexPage() {
  const posts = getBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .sort((a, b) =>
      (b.dateModified ?? b.datePublished ?? "").localeCompare(a.dateModified ?? a.datePublished ?? "")
    );

  const topicsBySlug = new Map(
    libraryTopics.flatMap(({ id, slugs }) => slugs.map((slug) => [slug, id] as const))
  );

  return (
    <main className="library-page">
      <header className="library-intro">
      <p className="library-eyebrow">Kathia Vianna — Advogada</p>
      <h1>Biblioteca jurídica de cidadania portuguesa</h1>
      <div className="answer-block">
        Informação sobre as vias, os documentos e os prazos da nacionalidade portuguesa, escrita
        pela advogada Kathia Vianna (OA n.º 56666p) e atualizada com a Lei Orgânica 1/2026. Os
        prazos baseiam-se nos quadros do IRN de outubro de 2026.
      </div>
      <a className="btn btn-gold" href="#library-query">Pesquisar artigos</a>
      </header>
      <section className="library-feature">
        <EditorialImage id="pesquisa-origens" />
        <div>
        <h2>Guia de referência</h2>
        <p>Vias de nacionalidade, documentos e etapas do pedido.</p>
        <a className="btn btn-gold" href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia</a>
        </div>
      </section>
      <LibrarySearch
        topics={libraryTopics.map(({ id, label }) => ({ id, label }))}
        entries={posts.filter((post) => post.slug !== "como-tirar-cidadania-portuguesa").map((post) => ({
          href: post.routePath,
          title: post.h1,
          description: post.description,
          topic: topicsBySlug.get(post.slug),
        }))}
      />
    </main>
  );
}
