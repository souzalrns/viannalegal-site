import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { jsonLd, breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";

const content = getPage("documentos");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function DocumentosPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Busca de Documentos Portugueses e Pesquisa Genealógica",
    description: content.description,
    url: "https://viannalegal.com.br/documentos",
    areaServed: ["PT", "BR"],
    serviceType: "Pesquisa Genealógica e Busca Documental",
    provider: { "@type": "Organization", name: "ViannaLegal" },
  };

  return (
    <>
    <PageHero eyebrow="Documentos e genealogia" title={content.h1} lead={content.answerBlock} image="arquivo-historico" crumbs={[{label:"Início",href:"/"},{label:"Documentos"}]} />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Documentos", path: "/documentos" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
    </main>
    </>
  );
}
