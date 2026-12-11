import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { CalculadoraDocumentos } from "@/components/calculadora-documentos";
import { faqSchema, jsonLd } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";

const content = getPage("quanto-custa");
const faq = content.faqFromBody.length > 0 ? content.faqFromBody : content.faq;

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function QuantoCustaPage() {
  return (
    <>
    <PageHero eyebrow="Custos e taxas" title={content.h1} lead={content.answerBlock} image="materiais-juridicos" crumbs={[{label:"Início",href:"/"},{label:"Quanto custa"}]}>
      <a className="btn btn-gold" href="#calculadora-documentos">Abrir a calculadora</a>
    </PageHero>
    <main>
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(faqSchema(faq))}
        />
      )}
      <CalculadoraDocumentos />
      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />

      {content.faqFromBody.length === 0 && content.faq.length > 0 && (
        <section aria-label="Perguntas frequentes">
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
