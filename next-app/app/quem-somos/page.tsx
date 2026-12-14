import portrait from "./kathia-960.webp";
import portraitSmall from "./kathia-480.webp";
import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { personSchema, jsonLd, breadcrumbSchema } from "@/lib/schema";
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
          <figure className="profile-portrait">
            <img
              src={portrait.src}
              srcSet={`${portraitSmall.src} 480w, ${portrait.src} 960w`}
              sizes="(max-width: 639px) min(52vw, 208px), (max-width: 899px) 240px, 400px"
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
              alt="Kathia Vianna, advogada inscrita na Ordem dos Advogados de Portugal"
            />
          </figure>
          <div>
            <nav className="page-hero-crumbs" aria-label="Localização">
              <a href="/">Início</a> / <span aria-current="page">{content.h1}</span>
            </nav>
            <p className="eyebrow">Sobre a advogada</p>
            <h1>{content.h1}</h1>
            <div className="answer-block">{content.answerBlock}</div>
            <div className="hero-ctas">
              <a className="btn btn-gold" href="/contato">Falar com a Kathia</a>
              <a className="btn btn-outline" href="/quiz-elegibilidade">Faça o teste de elegibilidade</a>
            </div>
          </div>
        </div>
      </header>
      <CredentialStrip />
      <ProfileTimeline />
      <main className="profile-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Quem somos", path: "/quem-somos" }]))} />
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </main>
      <ProfileAreas />
    </>
  );
}
