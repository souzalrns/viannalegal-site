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
  "20 anos de advocacia entre o Brasil e Portugal, 10 dedicados à nacionalidade portuguesa",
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
          <div className="hero-logo desktop-only" aria-hidden="true" style={{ background: "var(--fundo)", borderRadius: "1rem", padding: "2rem" }}>
            <img src="/kv-monogram-v2.svg" alt="" width={320} height={220} />
          </div>
        </div>
      </section>
      <main>
        <section aria-label="Biblioteca jurídica">
          <h2>Guia de cidadania portuguesa</h2>
          <p>Conheça as vias de nacionalidade, os documentos e as etapas do pedido.</p>
          <p><a href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia completo</a> · <a href="/blog">Biblioteca jurídica</a></p>
        </section>
        <div className="answer-block">{content.answerBlock}</div>
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </main>
    </>
  );
}
