import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, jsonLd } from "@/lib/schema";
import { PageHero } from "@/components/page-hero";

const content = getPage("cidadania-portuguesa");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function CidadaniaPortuguesaPage() {
  const schema = serviceSchema({
    name: "Serviço jurídico em Cidadania Portuguesa",
    description:
      "Serviço jurídico em todas as vias de atribuição e aquisição da nacionalidade portuguesa para brasileiros.",
    path: content.routePath,
  });

  return (
    <>
    <PageHero eyebrow="Cidadania portuguesa" title={content.h1} lead={content.answerBlock} image="patrimonio-rural" crumbs={[{label:"Início",href:"/"},{label:"Cidadania portuguesa"}]} />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
    </main>
    </>
  );
}
