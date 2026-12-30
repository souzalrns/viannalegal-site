import { SITE_URL } from "./seo";
import { SOCIAL_LINKS } from "./site-config";
import type { FaqItem } from "./content";

/** Referências mínimas, repetidas nas páginas onde o @graph da home não existe. */
const orgRef = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "ViannaLegal", url: SITE_URL };
const personId = `${SITE_URL}/#kathia-vianna`;
const siteRef = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "ViannaLegal", url: SITE_URL };

/** Organization + WebSite — só na home. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LegalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "ViannaLegal",
        url: SITE_URL,
        logo: `${SITE_URL}/kv-logo.png`,
        areaServed: ["BR", "PT"],
        knowsLanguage: "pt-BR",
        description:
          "Serviço jurídico dedicado à cidadania portuguesa para brasileiros, conduzida pela advogada Kathia Vianna (OA n.º 56666p), com atuação presencial em Portugal.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "ViannaLegal",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "pt-BR",
      },
    ],
  };
}

/** Person — Kathia Vianna. Apenas dados públicos já presentes no site atual. */
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: "Kathia Vianna",
    jobTitle: "Advogada",
    worksFor: orgRef,
    memberOf: { "@type": "Organization", name: "Ordem dos Advogados de Portugal" },
    identifier: "OA n.º 56666p",
    knowsAbout: "Direito da Nacionalidade Portuguesa",
    url: `${SITE_URL}/quem-somos`,
    sameAs: SOCIAL_LINKS.map((item) => item.href),
  };
}

/** Service — hub de cidadania e futuras sub-vias. */
export function serviceSchema(opts: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: { "@type": "Organization", name: "ViannaLegal" },
    areaServed: ["BR", "PT"],
  };
}

/**
 * FAQPage — só deve ser chamado quando a FAQ está de facto renderizada
 * na página. As páginas usam a mesma lista do frontmatter para render e
 * para schema, por isso não podem divergir.
 */
export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** BlogPosting — posts do blog. */
export function blogPostingSchema(opts: {
  headline: string;
  description: string;
  path: string;
  author: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}${opts.path}#article`,
    headline: opts.headline,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${opts.path}` },
    image: `${SITE_URL}/og-kathia.jpg`,
    author: {
      "@type": "Person",
      ...(opts.author === "Kathia Vianna" ? { "@id": personId } : {}),
      name: opts.author,
      jobTitle: "Advogada",
      description: "Advogada inscrita na Ordem dos Advogados de Portugal, cédula n.º 56666p",
      worksFor: orgRef,
    },
    publisher: orgRef,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: "pt-BR",
  };
}

/** WebPage / ContactPage — páginas informativas que não são artigos de blog. */
export function webPageSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  type?: "WebPage" | "ContactPage";
}) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    name: opts.headline,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    inLanguage: "pt-BR",
    isPartOf: siteRef,
    about: orgRef,
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

/** Utilitário: injecta JSON-LD no HTML inicial. */
// Escapa "<" (e os separadores de linha U+2028/U+2029): um texto com
// "</script>" vindo do conteúdo não pode fechar a tag do JSON-LD.
export function jsonLd(schema: object) {
  const json = JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return { __html: json };
}

/** BreadcrumbList: caminho hierárquico da página (início, secção, página). */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
