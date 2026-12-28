import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

// Identificação exigida pelo art. 10.º do DL n.º 7/2004. Mesma rota e mesmo
// `noindex, follow` da página do site atual (src/pages/InformacoesLegais.tsx).
// Falta o número de identificação fiscal (alínea d do n.º 1).
export const metadata: Metadata = {
  ...buildMetadata({
    path: "/informacoes-legais",
    title: "Informações Legais | ViannaLegal",
    description: "Identificação da advogada, inscrição na Ordem dos Advogados, contactos e Livro de Reclamações.",
    ogType: "website",
  }),
  robots: { index: false, follow: true },
};

export default function InformacoesLegaisPage() {
  return (
    <main>
      <h1>Informações Legais</h1>
      <article>
        <h2>Identificação</h2>
        <ul>
          <li>Nome: Kathia Vianna</li>
          <li>Título profissional: advogada, inscrita em Portugal na Ordem dos Advogados, cédula n.º 56666P</li>
          <li>E-mail: <a href="mailto:kathia.vianna-56666p@adv.oa.pt">kathia.vianna-56666p@adv.oa.pt</a></li>
          <li>WhatsApp: +351 913 134 260</li>
          <li>Marca comercial: ViannaLegal</li>
        </ul>
        <p><small>Morada: R. Jorge Dias, 128, 4400-484 Vila Nova de Gaia</small></p>

        <h2>Regras profissionais</h2>
        <p>
          A advocacia está sujeita ao Estatuto da Ordem dos Advogados (Lei n.º 145/2015) e ao Código
          Deontológico dos Advogados Europeus, disponíveis em{" "}
          <a href="https://www.oa.pt" target="_blank" rel="noopener noreferrer">www.oa.pt</a>.
        </p>

        <h2>Resolução alternativa de litígios de consumo</h2>
        <p>
          Em caso de litígio de consumo em Portugal, o cliente pode recorrer a uma entidade de resolução
          alternativa de litígios (Lei n.º 144/2015). Informação em{" "}
          <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener noreferrer">www.consumidor.gov.pt</a>.
        </p>

        <h2>Livro de Reclamações</h2>
        <p>
          O Livro de Reclamações Eletrónico está disponível em{" "}
          <a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener noreferrer">www.livroreclamacoes.pt</a>.
        </p>
      </article>
    </main>
  );
}
