import { readFileSync } from "node:fs";
import { join } from "node:path";
import { resolverPrazos } from "@/content/prazos-data";
import { getBlogPost } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

// Gerado no build a partir de content/llms.template.txt e dos prazos de
// content/prazos-data.ts: um prazo nunca é escrito à mão neste ficheiro.
// A lista de guias lê título e descrição do frontmatter de cada artigo, por
// isso não diverge do site. Para mudar a lista, mude só estes slugs.
export const dynamic = "force-static";

const GUIAS = [
  "lei-organica-1-2026-nacionalidade-portuguesa-o-que-mudou",
  "pedidos-pendentes-a-19-de-maio-de-2026-o-que-se-aplica",
  "cidadania-portuguesa-para-filhos-de-portugueses-o-que-a-lei-exige",
  "cidadania-portuguesa-para-netos-o-que-a-lei-exige",
  "cidadania-portuguesa-para-bisnetos",
  "cidadania-portuguesa-por-casamento-ou-uniao-de-facto",
  "naturalizacao-por-residencia-nacionalidade-portuguesa-o-que-a-lei-exige",
  "diferenca-entre-atribuicao-e-aquisicao-de-cidadania-portuguesa",
  "vinculo-efetivo-como-comprovar",
  "prova-cultura-historia-simbolos-naturalizacao",
  "documentos-cidadania-portuguesa-lista-completa",
  "taxa-atribuicao-nacionalidade-portuguesa",
  "taxa-aquisicao-nacionalidade-casamento-naturalizacao",
  "onde-pedir-nacionalidade-portuguesa",
  "pedido-online-nacionalidade-portuguesa-advogado",
  "como-acompanhar-processo-cidadania-portuguesa",
  "como-recorrer-indeferimento-nacionalidade-portuguesa",
] as const;

export function GET() {
  const modelo = readFileSync(join(process.cwd(), "content", "llms.template.txt"), "utf-8");
  const guias = GUIAS.map((slug) => {
    const post = getBlogPost(slug);
    return `- [${post.title}](${SITE_URL}${post.routePath}): ${post.description}`;
  }).join("\n");
  return new Response(resolverPrazos(modelo.replace("{{guias}}", guias)), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
