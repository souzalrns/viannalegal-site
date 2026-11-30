import { readFileSync } from "node:fs";
import { join } from "node:path";
import { resolverPrazos } from "@/content/prazos-data";

// Gerado no build a partir de content/llms.template.txt e dos prazos de
// content/prazos-data.ts: um prazo nunca é escrito à mão neste ficheiro.
export const dynamic = "force-static";

export function GET() {
  const modelo = readFileSync(join(process.cwd(), "content", "llms.template.txt"), "utf-8");
  return new Response(resolverPrazos(modelo), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
