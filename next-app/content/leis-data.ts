/**
 * Base legislativa do site. Só entram diplomas cuja identificação, ligação e texto
 * foram conferidos (docs/fontes, Diário da República ou o PDF oficial).
 * Regra de cada card: se há ligação oficial que funciona, o clique abre o Diário da República;
 * se não há, o clique abre o texto integral guardado no site (`textoIntegral`).
 */
export interface Diploma {
  id: string;
  tipo: "Lei orgânica" | "Lei" | "Decreto-Lei" | "Retificação" | "Deliberação do IRN";
  nome: string;
  resumo: string;
  /** Ligação oficial ao diploma (Diário da República). Sem ela, o card abre o texto integral. */
  dre?: string;
  /** Texto integral guardado no site (PDF em /public/leis). */
  textoIntegral?: { href: string; rotulo: string };
  /** Nota curta sobre o que o leitor deve saber da versão. */
  nota?: string;
  /** Expressão que identifica o diploma nos artigos do blog (para «citada em N artigos»). */
  citacao: RegExp;
}

export const DIPLOMAS: Diploma[] = [
  {
    id: "lei-organica-1-2026",
    tipo: "Lei orgânica",
    nome: "Lei Orgânica n.º 1/2026, de 18 de maio",
    resumo: "Altera a Lei n.º 37/81, de 3 de outubro, que aprova a Lei da Nacionalidade.",
    dre: "https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996",
    textoIntegral: {
      href: "/leis/lei-organica-1-2026-republicacao-lei-nacionalidade.pdf",
      rotulo: "Texto integral (inclui a republicação da Lei da Nacionalidade)",
    },
    nota: "O PDF é a versão atualizada, já com a Declaração de Retificação n.º 17/2026/1.",
    citacao: /Lei Orgânica n\.º 1\/2026|LO 1\/2026/,
  },
  {
    id: "lei-37-81",
    tipo: "Lei",
    nome: "Lei da Nacionalidade (Lei n.º 37/81, de 3 de outubro)",
    resumo: "Define quem é português de origem e as formas de aquisição, perda e reaquisição da nacionalidade.",
    dre: "https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975",
    textoIntegral: {
      href: "/leis/lei-organica-1-2026-republicacao-lei-nacionalidade.pdf",
      rotulo: "Texto da republicação (anexo da Lei Orgânica n.º 1/2026)",
    },
    nota: "O texto em vigor é o da republicação em anexo à Lei Orgânica n.º 1/2026.",
    citacao: /Lei da Nacionalidade|Lei n\.º 37\/81/,
  },
  {
    id: "retificacao-17-2026",
    tipo: "Retificação",
    nome: "Declaração de Retificação n.º 17/2026/1",
    resumo:
      "Retifica o n.º 11 do artigo 6.º da Lei da Nacionalidade: a condenação relevante passa a ser a pena de prisão efetiva superior a 3 anos.",
    textoIntegral: { href: "/leis/declaracao-retificacao-17-2026.pdf", rotulo: "Texto integral" },
    citacao: /Retifica[cç][ãa]o n\.º 17\/2026|Declara[cç][ãa]o de Retifica[cç][ãa]o/,
  },
  {
    id: "regulamento-nacionalidade",
    tipo: "Decreto-Lei",
    nome: "Regulamento da Nacionalidade Portuguesa (Decreto-Lei n.º 237-A/2006, de 14 de dezembro)",
    resumo: "Regula o procedimento dos pedidos de atribuição, aquisição e perda da nacionalidade.",
    dre: "https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175",
    nota: "A versão consolidada do Diário da República pode ainda não refletir a Lei Orgânica n.º 1/2026. Confirme a data da versão ao consultar.",
    citacao: /Regulamento da Nacionalidade|Decreto-Lei n\.º 237-A\/2006/,
  },
  {
    id: "rern",
    tipo: "Decreto-Lei",
    nome: "Regulamento Emolumentar dos Registos e Notariado (RERN)",
    resumo: "Fixa os emolumentos dos atos de registo civil e de nacionalidade e os atos gratuitos.",
    dre: "https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2001-34475775",
    textoIntegral: {
      href: "/leis/rern-regulamento-emolumentar-2026-08-19.pdf",
      rotulo: "Texto integral (versão consolidada de 19/08/2026)",
    },
    citacao: /Regulamento Emolumentar|\bRERN\b/,
  },
  {
    id: "irn-deliberacao-urgencia",
    tipo: "Deliberação do IRN",
    nome: "Deliberação do Conselho Diretivo do IRN, de 20 de maio de 2026",
    resumo:
      "Uniformiza os critérios de apreciação dos pedidos de urgência nos processos de nacionalidade. Inclui a idade igual ou superior a 75 anos (ponto 2, alínea g).",
    textoIntegral: { href: "/leis/irn-deliberacao-urgencia-2026-05-20.pdf", rotulo: "Texto integral" },
    nota: "A ligação do IRN para este documento deixou de abrir. O texto integral está guardado aqui.",
    citacao: /deliberação (do Conselho Diretivo do IRN )?de 20 de maio de 2026|Deliberação do IRN|uniformizacao-criterios-urgencia/i,
  },
];
