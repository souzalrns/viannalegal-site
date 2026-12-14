import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { DIPLOMAS, GRUPOS } from "@/content/leis-data";
import styles from "@/components/leis.module.css";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, webPageSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  path: "/lei",
  title: "Legislação da nacionalidade portuguesa: leis, regulamentos e deliberações",
  description:
    "Os diplomas que sustentam os guias do site: Lei da Nacionalidade, Lei Orgânica n.º 1/2026, Regulamento, RERN e deliberações do IRN, com ligação ao Diário da República ou ao texto integral.",
});

function contarCitacoes(): Record<string, number> {
  const dir = path.join(process.cwd(), "content", "blog");
  const textos = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => fs.readFileSync(path.join(dir, f), "utf-8"));
  const out: Record<string, number> = {};
  for (const d of DIPLOMAS) out[d.id] = textos.filter((t) => d.citacao.test(t)).length;
  return out;
}

export default function LeiPage() {
  const citacoes = contarCitacoes();
  return (
    <>
    <PageHero eyebrow="Legislação" title="Legislação da nacionalidade portuguesa" image="pesquisa-juridica" crumbs={[{label:"Início",href:"/"},{label:"Legislação"}]} lead={<>Os diplomas em que se apoiam os guias deste site. Cada card abre o Diário da República. Quando não há ligação oficial disponível, abre o texto integral que guardámos. Os guias indicam o artigo exato de cada norma.</>} />
    <main className={styles.pagina}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Legislação", path: "/lei" }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(webPageSchema({ headline: "Legislação da nacionalidade portuguesa: leis, regulamentos e deliberações", description: "Os diplomas que sustentam os guias do site: Lei da Nacionalidade, Lei Orgânica n.º 1/2026, Regulamento, RERN e deliberações do IRN, com ligação ao Diário da República ou ao texto integral.", path: "/lei" }))} />
      {GRUPOS.map((g) => {
        const itens = DIPLOMAS.filter((d) => d.grupo === g);
        if (itens.length === 0) return null;
        return (
          <section key={g}>
            <h2 className={styles.grupo}>{g}</h2>
      <ul className={styles.grade}>
              {itens.map((d) => {
                const alvo = d.dre ?? d.extras?.[0]?.href ?? d.textoIntegral?.href ?? "#";
                const externo = alvo.startsWith("http");
                const n = citacoes[d.id];
                return (
                  <li key={d.id} className={styles.card}>
                    <span className={styles.tipo}>{d.tipo}</span>
                    <h3>
                      <a href={alvo} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {d.nome}
                      </a>
                    </h3>
                    <p>{d.resumo}</p>
                    {d.nota && <p className={styles.nota}>{d.nota}</p>}
                    <div className={styles.acoes}>
                      {d.dre && (
                        <a href={d.dre} target="_blank" rel="noopener noreferrer">
                          Ver no Diário da República
                        </a>
                      )}
                      {d.extras?.map((e) => (
                        <a key={e.href} href={e.href} target="_blank" rel="noopener noreferrer">
                          {e.rotulo}
                        </a>
                      ))}
                      {d.textoIntegral && (
                        <a href={d.textoIntegral.href} target="_blank" rel="noopener noreferrer">
                          {d.textoIntegral.rotulo}
                        </a>
                      )}
                    </div>
                    {n > 0 && <p className={styles.citada}>Citada em {n} {n === 1 ? "guia" : "guias"}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <p className={styles.aviso}>
        Conteúdo informativo. Os textos guardados são cópias dos documentos oficiais na data indicada. O que vale é o
        Diário da República.
      </p>
    </main>
    </>
  );
}
