import type { Metadata } from "next";
import { getBlogPost, getBlogSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  title: "Artigos sobre Cidadania Portuguesa",
  description:
    "Artigos da ViannaLegal sobre cidadania portuguesa para brasileiros: vias, documentos, prazos do IRN e a Lei Orgânica 1/2026.",
});

export default function BlogIndexPage() {
  const posts = getBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .sort((a, b) =>
      (b.dateModified ?? b.datePublished ?? "").localeCompare(a.dateModified ?? a.datePublished ?? "")
    );

  return (
    <main>
      <h1>Artigos sobre Cidadania Portuguesa</h1>
      <div className="answer-block">
        Informação sobre as vias, os documentos e os prazos da nacionalidade portuguesa, escrita
        pela advogada Kathia Vianna (OA n.º 56666p) e atualizada com a Lei Orgânica 1/2026. Os
        prazos baseiam-se nos quadros do IRN de outubro de 2026.
      </div>
      <ul>
        {posts.map((p) => (
          <li key={p.slug}>
            <a href={p.routePath}>{p.h1}</a>
            <br />
            <small>{p.description}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}
