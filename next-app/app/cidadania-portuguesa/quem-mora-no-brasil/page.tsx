import { formatDatePt } from "@/lib/format";
import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema, faqSchema, jsonLd } from "@/lib/schema";

const content = getPage("quem-mora-no-brasil");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

export default function QuemMoraNoBrasilPage() {
  const schema = webPageSchema({
    headline: content.title,
    description: content.description,
    path: content.routePath,
    datePublished: content.datePublished ?? "2026-06-25",
    dateModified: content.dateModified ?? content.datePublished ?? "2026-06-25",
  });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {content.faqFromBody.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(content.faqFromBody))} />
      )}
      <p className="meta-line">
        <a href="/cidadania-portuguesa">Cidadania Portuguesa</a> / Morando no Brasil
      </p>
      <h1>{content.h1}</h1>
      <p className="meta-line">
        Por {content.author ?? "ViannaLegal"} · Atualizado em {formatDatePt(content.dateModified ?? content.datePublished)}
      </p>
      <div className="answer-block">{content.answerBlock}</div>
      <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
    </main>
  );
}
