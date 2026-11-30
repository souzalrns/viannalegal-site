import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, jsonLd } from "@/lib/schema";
import { whatsappUrl } from "@/lib/site-config";

const content = getPage("home");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

const TRUST = [
  "Advogada inscrita na Ordem dos Advogados (OA 56666p)",
  "mais de 20 anos de advocacia entre o Brasil e Portugal, 10 dedicados à nacionalidade portuguesa",
  "Mais de 800 processos acompanhados",
  "Atuação presencial em Portugal",
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationSchema())} />
      <section className="hero">
        <div className="container-width hero-grid">
          <div>
            <span className="hero-badge">Atualizado com a Lei Orgânica 1/2026</span>
            <p className="hero-tagline">Cidadania Portuguesa — a herança que nenhum inventário divide.</p>
            <h1 className="hero-title">{content.h1}</h1>
            <p className="hero-lead">
              A dupla cidadania é o presente que você deixa para os filhos, passando de geração em geração.
            </p>
            <ul className="hero-trust">
              {TRUST.map((t) => (
                <li key={t}>✓ {t}</li>
              ))}
            </ul>
            <div className="hero-ctas">
              <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                Falar com a Kathia
              </a>
              <a className="btn btn-outline" href="/quiz-elegibilidade">
                Veja se tem direito
              </a>
            </div>
          </div>
          <picture className="hero-logo desktop-only">
            <source srcSet="/kv-logo.webp" type="image/webp" />
            <img src="/kv-logo.png" alt="Kathia Vianna — Advogada de Nacionalidade Portuguesa" width={420} height={420} />
          </picture>
        </div>
      </section>
      <main>
        <div className="answer-block">{content.answerBlock}</div>
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </main>
    </>
  );
}
