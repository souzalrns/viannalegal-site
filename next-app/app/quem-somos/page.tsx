import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { personSchema, jsonLd } from "@/lib/schema";

const content = getPage("quem-somos");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function QuemSomosPage() {
  return (
    <main className="profile-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personSchema())} />
      <header className="profile-head">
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
          <h1>{content.h1}</h1>
          <div className="answer-block">{content.answerBlock}</div>
        </div>
      </header>
      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
    </main>
  );
}
