import type { Metadata } from "next";

export const SITE_URL = "https://viannalegal.com.br";

/**
 * Base da imagem do cartão de compartilhamento. Enquanto o domínio real ainda serve o site antigo,
 * a imagem tem de vir do endereço onde este site está no ar (VERCEL_PROJECT_PRODUCTION_URL);
 * depois do corte esse endereço passa a ser o próprio domínio. Fora da Vercel usa o SITE_URL.
 */
const OG_BASE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : SITE_URL;
const OG_IMAGE = `${OG_BASE}/og-kathia.jpg`;

interface PageMeta {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article" | "profile";
}

/**
 * Canonical derivado SEMPRE do path da própria rota — nunca escrito à mão.
 * É isto que torna estruturalmente impossível repetir o bug actual
 * (canonical da home em todas as rotas do SPA).
 */
export function buildMetadata({ path, title, description, ogType = "website" }: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "ViannaLegal",
      locale: "pt_BR",
      type: ogType,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "ViannaLegal — Cidadania portuguesa" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
