import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema, faqSchema, jsonLd, breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";

const content = getPage("prazos-e-acompanhamento");
const faq = content.faqFromBody.length > 0 ? content.faqFromBody : content.faq;

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function PrazosEAcompanhamentoPage() {
  const postingSchema = webPageSchema({
    headline: content.title,
    description: content.description,
    path: content.routePath,
    datePublished: content.datePublished ?? "",
    dateModified: content.dateModified ?? content.datePublished ?? "",
  });

  return (
    <>
    <PageHero eyebrow="Prazos e acompanhamento" title={content.h1} lead={content.answerBlock} image="organizacao-processos" crumbs={[{label:"Início",href:"/"},{label:"Prazos e acompanhamento"}]}>
      <p className="meta-line">Por {content.author ?? "ViannaLegal"} · Atualizado em {content.dateModified ?? content.datePublished}</p>
    </PageHero>
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Prazos e acompanhamento", path: "/prazos-e-acompanhamento" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postingSchema)} />
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faq))} />
      )}

      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />

      {content.faqFromBody.length === 0 && content.faq.length > 0 && (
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
    </main>
    </>
  );
}
