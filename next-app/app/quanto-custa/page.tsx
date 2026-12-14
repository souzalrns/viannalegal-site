import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { CalculadoraDocumentos } from "@/components/calculadora-documentos";
import { Icon } from "@/components/icons";
import { faqSchema, jsonLd, breadcrumbSchema } from "@/lib/schema";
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
    <div className="cost-layout">
    <PageHero eyebrow="Custos e taxas" title={content.h1} lead={content.answerBlock} image="materiais-juridicos" crumbs={[{label:"Início",href:"/"},{label:"Quanto custa"}]}>
      <a className="btn btn-gold" href="#calculadora-documentos">Abrir a calculadora</a>
    </PageHero>
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Quanto custa", path: "/quanto-custa" }]))} />
      {faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(faqSchema(faq))}
        />
      )}
      <div className="cost-tools">
        <nav className="cost-nav" aria-label="Ferramentas">
          <h2><Icon name="custos" /> Ferramentas</h2>
          <a aria-current="location" href="#calculadora-documentos"><Icon name="custos" size={23} /> Calculadora de certidões e apostilas</a>
          <a href="/prazos-e-acompanhamento"><Icon name="prazos" size={23} /> Prazos e acompanhamento</a>
          <a href="/quiz-elegibilidade"><Icon name="processo" size={23} /> Quiz de elegibilidade</a>
          <a href="/documentos"><Icon name="documentos" size={23} /> Documentos necessários</a>
        </nav>
        <CalculadoraDocumentos />
      </div>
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
    </div>
  );
}
