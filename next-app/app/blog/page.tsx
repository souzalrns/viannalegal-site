import { GuideThumbnail } from "@/components/guide-thumbnail";
import { Icon, type IconName } from "@/components/icons";
import type { Metadata } from "next";
import { libraryTopics } from "@/content/library-topics";
import { LibrarySearch } from "@/components/library-search";
import { getBlogPost, getBlogSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  title: "Biblioteca Jurídica | Cidadania Portuguesa",
  description:
    "Artigos da ViannaLegal sobre cidadania portuguesa para brasileiros: vias, documentos, prazos do IRN e a Lei Orgânica 1/2026.",
});

const topicDescriptions: Record<string, string> = {
  lei: "Regras e alterações legislativas",
  documentos: "Certidões e registos familiares",
  processo: "Etapas, custos e acompanhamento",
  depois: "Documentos e próximos passos",
  vias: "Modalidades e requisitos",
};

export default function BlogIndexPage() {
  const posts = getBlogSlugs()
    .map((slug) => getBlogPost(slug))
    .sort((a, b) =>
      (b.dateModified ?? b.datePublished ?? "").localeCompare(a.dateModified ?? a.datePublished ?? "")
    );

  const topicsBySlug = new Map(
    libraryTopics.flatMap(({ id, slugs }) => slugs.map((slug) => [slug, id] as const))
  );

  const topicIcons: IconName[] = ["legislacao", "documentos", "prazos", "seguranca", "descendencia"];
  const featured = [
    { href: "/blog/como-tirar-cidadania-portuguesa", label: "Guia de referência", image: "passaporte" },
    { href: "/cidadania-portuguesa/netos", label: "Cidadania portuguesa para netos", image: "belem" },
    { href: "/cidadania-portuguesa/transcricao-casamento", label: "Transcrição de casamento", image: "contacto" },
  ];

  return (
    <main className="library-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Biblioteca jurídica", path: "/blog" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(webPageSchema({ headline: "Biblioteca Jurídica | Cidadania Portuguesa", description: "Artigos da ViannaLegal sobre cidadania portuguesa para brasileiros: vias, documentos, prazos do IRN e a Lei Orgânica 1/2026.", path: "/blog" }))} />
      <LibrarySearch
        introduction={<>

      <p className="library-eyebrow">Kathia Vianna — Advogada</p>
      <h1>Biblioteca jurídica de cidadania portuguesa</h1>
      <div className="answer-block">
        Informação sobre as vias, os documentos e os prazos da nacionalidade portuguesa, escrita
        pela advogada Kathia Vianna (OA n.º 56666p) e atualizada com a Lei Orgânica 1/2026. Os
        prazos baseiam-se nos quadros do IRN de outubro de 2026.
      </div>
        </>}
        facts={
      <dl className="library-facts">
        <div><Icon name="biblioteca" /><dd>{posts.length}</dd><dt>Artigos e guias</dt></div>
        <div><Icon name="legislacao" /><dd>{libraryTopics.length}</dd><dt>Temas</dt></div>
        <div><Icon name="prazos" /><dt>Lei Orgânica 1/2026</dt></div>
      </dl>
        }
        discovery={<>
        <div className="library-topics">
          <h2>Explore por tema</h2>
          <ul>
            {libraryTopics.map(({ id, label }, index) => (
              <li key={id}><a href={`/blog?tema=${id}#library-results-heading`}>
                <Icon name={topicIcons[index] ?? "biblioteca"} />
                <span className="icon-copy"><strong>{label}</strong><small>{topicDescriptions[id]}</small></span>
              </a></li>
            ))}
          </ul>
        </div>
        <div className="library-guides">
          <h2>Guias em destaque</h2>
          <p>Vias de nacionalidade, documentos e etapas do pedido.</p>
          <ul>
            {featured.map(({ href, label, image }) => (
              <li key={href}><a href={href}>
                <GuideThumbnail image={image} />
                <strong>{label}</strong>
              </a></li>
            ))}
          </ul>
          <a href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia</a>
        </div>
        </>}
        shortcuts={
        <aside className="library-shortcuts" aria-label="Ferramentas">
          <a href="/quiz-elegibilidade"><Icon name="processo" /><span className="icon-copy"><strong>Quiz de elegibilidade</strong><small>Veja que vias podem aplicar-se</small></span></a>
          <a href="/quanto-custa#calculadora-documentos"><Icon name="custos" /><span className="icon-copy"><strong>Calculadora de certidões e apostilas</strong><small>Estime o subtotal em reais</small></span></a>
        </aside>
        }
        topics={libraryTopics.map(({ id, label }) => ({ id, label }))}
        entries={posts.map((post) => ({
          href: post.routePath,
          title: post.h1,
          description: post.description,
          topic: topicsBySlug.get(post.slug),
          featuredGuide: post.slug === "como-tirar-cidadania-portuguesa",
        }))}
      />
    </main>
  );
}
