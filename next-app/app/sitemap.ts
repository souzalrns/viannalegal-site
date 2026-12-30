import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/content/vias-data";
import { getBlogPost, getBlogSlugs, getPage } from "@/lib/content";

const SITE_URL = "https://viannalegal.com.br";

// Data de atualização só onde o conteúdo a guarda (frontmatter). Páginas sem
// data própria ficam sem lastModified, em vez de levarem uma data inventada.
const modificado = (slug: string) => getPage(slug).dateModified;

export default function sitemap(): MetadataRoute.Sitemap {
  const ultimaDoBlog = getBlogSlugs()
    .map((slug) => getBlogPost(slug).dateModified)
    .filter((d): d is string => Boolean(d))
    .sort()
    .pop();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: modificado("home"), changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/cidadania-portuguesa`, lastModified: modificado("cidadania-portuguesa"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/quanto-custa`, lastModified: modificado("quanto-custa"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/quem-somos`, lastModified: modificado("quem-somos"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/documentos`, lastModified: modificado("documentos"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contato`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/quiz-elegibilidade`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/prazos-e-acompanhamento`, lastModified: modificado("prazos-e-acompanhamento"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/cidadania-portuguesa/quem-mora-no-brasil`, lastModified: modificado("quem-mora-no-brasil"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/lei`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, lastModified: ultimaDoBlog, changeFrequency: "weekly", priority: 0.6 },
  ];

  const viaRoutes: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${SITE_URL}/cidadania-portuguesa/${slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getBlogSlugs().map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: getBlogPost(slug).dateModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...viaRoutes, ...blogRoutes];
}
