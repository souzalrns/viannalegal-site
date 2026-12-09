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
          <figure className="hero-photo">
            <picture>
              <source srcSet="/kathia-vianna.webp" type="image/webp" />
              <img
                src="/kathia-vianna.jpg"
                alt="Kathia Vianna, advogada inscrita na Ordem dos Advogados de Portugal"
                width={800}
                height={873}
                fetchPriority="high"
              />
            </picture>
            <figcaption>
              <strong>Kathia Vianna</strong>
              <span>Advogada · Ordem dos Advogados · Inscrição n.º 56666p</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <main>
        <section aria-label="Biblioteca jurídica">
          <h2>Guia de cidadania portuguesa</h2>
          <p>Conheça as vias de nacionalidade, os documentos e as etapas do pedido.</p>
          <p><a href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia completo</a> · <a href="/blog">Biblioteca jurídica</a></p>
        </section>
        <div className="answer-block">{content.answerBlock}</div>
        <section className="vias-section" aria-labelledby="vias-titulo">
          <h2 id="vias-titulo">Qual é a sua via?</h2>
          <p className="vias-lead">Escolha o seu vínculo com Portugal e veja requisitos, documentos e etapas.</p>
          <ul className="vias-grid">
            {[
              ["Filhos menores", "/cidadania-portuguesa/filhos-menores", "👶"],
              ["Filhos maiores", "/cidadania-portuguesa/filhos-maiores", "🧑"],
              ["Netos", "/cidadania-portuguesa/netos", "👨‍👩‍👧"],
              ["Bisnetos", "/cidadania-portuguesa/bisnetos", "🌳"],
              ["Cônjuges", "/cidadania-portuguesa/conjuges", "💍"],
              ["Residência", "/cidadania-portuguesa/residencia", "🏠"],
            ].map(([label, href, icon]) => (
              <li key={href}>
                <a href={href} className="via-card">
                  <span className="via-icon" aria-hidden="true">{icon}</span>
                  <span className="via-label">{label}</span>
                  <span className="via-go" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="vias-more"><a href="/cidadania-portuguesa">Ver o mapa completo das vias</a> · <a href="/quiz-elegibilidade">Fazer o teste de elegibilidade</a></p>
        </section>
        <section className="fases-section" aria-labelledby="fases-titulo">
          <h2 id="fases-titulo">Acompanhe o pedido no portal da Justiça</h2>
          <ol className="fases-list">
            {["Submetido", "Em análise", "Para decisão", "Concluído"].map((f, i) => (
              <li key={f}><span className="fase-n">{i + 1}</span><span>{f}</span></li>
            ))}
          </ol>
          <p className="vias-more">São as quatro fases que o portal mostra. <a href="/blog/como-acompanhar-processo-cidadania-portuguesa">Como acompanhar o processo</a></p>
        </section>
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </main>
    </>
  );
}
