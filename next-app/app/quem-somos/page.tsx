import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { personSchema, jsonLd } from "@/lib/schema";
import { CredentialStrip, ProfileTimeline, ProfileAreas } from "@/components/page-hero";

const content = getPage("quem-somos");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function QuemSomosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personSchema())} />
      <header className="page-hero profile-hero">
        <div className="container-width page-hero-inner profile-head">
          <figure className="profile-photo">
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
          </figure>
          <div>
            <nav className="page-hero-crumbs" aria-label="Localização">
              <a href="/">Início</a> / <span aria-current="page">{content.h1}</span>
            </nav>
            <p className="eyebrow">Sobre a advogada</p>
            <h1>{content.h1}</h1>
            <div className="answer-block">{content.answerBlock}</div>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="/contato">Avaliar o meu caso</a>
              <a className="btn btn-outline" href="/quiz-elegibilidade">Veja se tem direito</a>
            </div>
          </div>
        </div>
      </header>
      <CredentialStrip />
      <ProfileTimeline />
      <main className="profile-page">
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </main>
      <ProfileAreas />
    </>
  );
}
