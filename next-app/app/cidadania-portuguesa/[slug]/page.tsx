import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { faqSchema, jsonLd } from "@/lib/schema";
import { servicesContent, serviceSlugs } from "@/content/vias-data";

interface Props {
  params: Promise<{ slug: string }>;
}

/** SSG — todas as 7 vias geradas no build. */
// Só os slugs gerados no build: qualquer outro dá 404 sem chegar a ler ficheiros.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = servicesContent[slug];
  if (!content) return {};
  return buildMetadata({
    path: `/cidadania-portuguesa/${content.slug}`,
    title: content.metaTitle,
    description: content.metaDescription,
    ogType: "website",
  });
}

export default async function ViaPage({ params }: Props) {
  const { slug } = await params;
  const content = servicesContent[slug];
  if (!content) notFound();

  const pagePath = `/cidadania-portuguesa/${content.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cidadania Portuguesa",
        item: `${SITE_URL}/cidadania-portuguesa`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.breadcrumbLabel,
        item: `${SITE_URL}${pagePath}`,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: content.breadcrumbLabel,
    provider: { "@type": "LegalService", name: "ViannaLegal", url: SITE_URL },
    areaServed: ["BR", "PT"],
    description: content.metaDescription,
  };

  const sections = [
    { id: "requisitos", label: "Requisitos" },
    { id: "documentos", label: "Documentos" },
    { id: "etapas", label: "Etapas e prazos" },
    { id: "perguntas", label: "Perguntas frequentes" },
  ];

  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(content.faqs.map((f) => ({ q: f.question, a: f.answer }))))} />

      <nav className="meta-line" aria-label="Localização">
        <a href="/">Início</a> / <a href="/cidadania-portuguesa">Cidadania portuguesa</a> /{" "}
        <span aria-current="page">{content.breadcrumbLabel}</span>
      </nav>
      <h1>{content.heroTitle}</h1>
      {content.atualizadoEm && <p className="meta-line">Atualizado em {content.atualizadoEm}</p>}
      <div className="answer-block">
        {content.heroSubtitle}
        {content.heroDurationNote && (
          <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", opacity: 0.75 }}>
            {content.heroDurationNote}
          </p>
        )}
      </div>

      <nav className="service-index" aria-label="Nesta página">
        <ul>
          {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>

      <p className="service-duration"><strong>Prazo estimado</strong> {content.heroDuration}</p>

      {content.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}

      <h2 id="requisitos">{content.whoQualifiesIntro}</h2>
      <ul>
        {content.whoQualifies.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      {content.leiTexto && content.leiTexto.length > 0 && (
        <>
          <h2>O que diz a lei</h2>
          {content.leiTexto.map((l, i) => (
            <div key={i}>
              <h3>{l.titulo}</h3>
              <blockquote>{l.citacao}</blockquote>
            </div>
          ))}
        </>
      )}

      <h2 id="documentos">Documentos necessários</h2>
      <table>
        <thead>
          <tr>
            <th>Documento</th>
            <th>Observação</th>
          </tr>
        </thead>
        <tbody>
          {content.documentsNeeded.map((doc, i) => (
            <tr key={i}>
              <td>{doc.item}</td>
              <td>{doc.note ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="etapas">Linha do tempo do processo</h2>
      <table>
        <thead>
          <tr>
            <th>Etapa</th>
            <th>Duração</th>
          </tr>
        </thead>
        <tbody>
          {content.timeline.map((t, i) => (
            <tr key={i}>
              <td>{t.stage}</td>
              <td>{t.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Erros comuns a evitar</h2>
      <ul>
        {content.commonMistakes.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>

      <h2 id="perguntas">Perguntas frequentes</h2>
      {content.faqs.map((f, i) => (
        <div className="faq-item" key={i}>
          <h3>{f.question}</h3>
          <p dangerouslySetInnerHTML={{ __html: f.answer }} />
        </div>
      ))}

      {content.relatedServices.length > 0 && (
        <>
          <h2>Vias relacionadas</h2>
          <ul>
            {content.relatedServices.map((relSlug) => {
              const rel = servicesContent[relSlug];
              if (!rel) return null;
              return (
                <li key={relSlug}>
                  <a href={`/cidadania-portuguesa/${relSlug}`}>{rel.breadcrumbLabel}</a>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <aside className="service-next">
        <h2>Qual via se aplica ao seu caso?</h2>
        <a className="btn btn-gold" href="/quiz-elegibilidade">Fazer o quiz de elegibilidade</a>
        <a href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia de cidadania</a>
      </aside>

      {content.fontes && content.fontes.length > 0 && (
        <p>
          <strong>Fontes:</strong>{" "}
          {content.fontes.map((f, i) => (
            <span key={f.label}>
              {i > 0 && " · "}
              <a href={f.url} target="_blank" rel="noopener noreferrer">{f.label}</a>
            </span>
          ))}
        </p>
      )}
    </main>
  );
}
