/**
 * Base legislativa do site. Só entram diplomas cuja identificação, ligação e texto
 * foram conferidos (docs/fontes, Diário da República ou o PDF oficial).
 * Regra de cada card: se há ligação oficial que funciona, o clique abre o Diário da República;
 * se não há, o clique abre o texto integral guardado no site (`textoIntegral`).
 */
export interface Diploma {
  id: string;
  grupo: Grupo;
  tipo: string;
  nome: string;
  resumo: string;
  /** Ligação oficial ao diploma (Diário da República). Sem ela, o card abre o texto integral. */
  dre?: string;
  /** Outras ligações oficiais externas (ex.: texto no site da organização que o publica). */
  extras?: { href: string; rotulo: string }[];
  /** Texto integral guardado no site (PDF em /public/leis). */
  textoIntegral?: { href: string; rotulo: string };
  /** Nota curta sobre o que o leitor deve saber da versão. */
  nota?: string;
  /** Expressão que identifica o diploma nos artigos do blog (para «citada em N artigos»). */
  citacao: RegExp;
}

export type Grupo =
  | "Nacionalidade"
  | "Registos, emolumentos e documentos"
  | "Família: casamento, divórcio e união de facto"
  | "Estrangeiros e residência"
  | "Processo: civil, administrativo e penal"
  | "Fiscalidade"
  | "Constituição";

export const GRUPOS: Grupo[] = [
  "Nacionalidade",
  "Registos, emolumentos e documentos",
  "Família: casamento, divórcio e união de facto",
  "Estrangeiros e residência",
  "Processo: civil, administrativo e penal",
  "Fiscalidade",
  "Constituição",
];

const DR = "https://diariodarepublica.pt/dr/";

export const DIPLOMAS: Diploma[] = [
  {
    id: "lei-organica-1-2026",
    grupo: "Nacionalidade",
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
    grupo: "Nacionalidade",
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
    grupo: "Nacionalidade",
    tipo: "Retificação",
    nome: "Declaração de Retificação n.º 17/2026/1",
    resumo:
      "Retifica o n.º 11 do artigo 6.º da Lei da Nacionalidade: a condenação relevante passa a ser a pena de prisão efetiva superior a 3 anos.",
    textoIntegral: { href: "/leis/declaracao-retificacao-17-2026.pdf", rotulo: "Texto integral" },
    citacao: /Retifica[cç][ãa]o n\.º 17\/2026|Declara[cç][ãa]o de Retifica[cç][ãa]o/,
  },
  {
    id: "decreto-lei-234-2026",
    grupo: "Nacionalidade",
    tipo: "Decreto-Lei",
    nome: "Decreto-Lei n.º 234/2026, de 18 de dezembro",
    resumo: "Altera o Regulamento da Nacionalidade para aplicar a Lei Orgânica n.º 1/2026: provas de conhecimentos, subsistência, dados biométricos e tramitação. Em vigor a 1 de janeiro de 2027.",
    dre: "https://diariodarepublica.pt/dr/detalhe/decreto-lei/234-2026-1206154012",
    citacao: /Decreto-Lei n\.º 234\/2026/,
  },
  {
    id: "regulamento-nacionalidade",
    grupo: "Nacionalidade",
    tipo: "Decreto-Lei",
    nome: "Regulamento da Nacionalidade Portuguesa (Decreto-Lei n.º 237-A/2006, de 14 de dezembro)",
    resumo: "Regula o procedimento dos pedidos de atribuição, aquisição e perda da nacionalidade.",
    dre: "https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2006-34442175",
    nota: "Alterado pelo Decreto-Lei n.º 234/2026, com entrada em vigor a 1 de janeiro de 2027. Confirme se a versão consolidada já inclui esse diploma.",
    citacao: /Regulamento da Nacionalidade|Decreto-Lei n\.º 237-A\/2006/,
  },
  {
    id: "rern",
    grupo: "Registos, emolumentos e documentos",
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
    grupo: "Nacionalidade",
    tipo: "Deliberação do IRN",
    nome: "Deliberação do Conselho Diretivo do IRN, de 20 de maio de 2026",
    resumo:
      "Uniformiza os critérios de apreciação dos pedidos de urgência nos processos de nacionalidade. Inclui a idade igual ou superior a 75 anos (ponto 2, alínea g).",
    textoIntegral: { href: "/leis/irn-deliberacao-urgencia-2026-05-20.pdf", rotulo: "Texto integral" },
    nota: "A ligação do IRN para este documento deixou de abrir. O texto integral está guardado aqui.",
    citacao: /deliberação (do Conselho Diretivo do IRN )?de 20 de maio de 2026|Deliberação do IRN|uniformizacao-criterios-urgencia/i,
  },
  {
    id: "portaria-344-2023",
    grupo: "Nacionalidade",
    tipo: "Portaria",
    nome: "Portaria n.º 344/2023, de 10 de novembro",
    resumo: "Regulamenta a apresentação por via eletrónica de requerimentos e declarações para efeitos de nacionalidade por advogados e solicitadores.",
    dre: DR + "detalhe/portaria/344-2023-224080873",
    citacao: /Portaria n\.º 344\/2023/,
  },
  {
    id: "lei-47-2026",
    grupo: "Nacionalidade",
    tipo: "Lei",
    nome: "Lei n.º 47/2026, de 17 de agosto",
    resumo: "Regula o procedimento de reconhecimento do estatuto de apátrida, em cumprimento da Lei n.º 41/2023, de 10 de agosto.",
    dre: DR + "detalhe/lei/47-2026-1159105693",
    citacao: /Lei n\.º 47\/2026/,
  },
  {
    id: "crciv",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Decreto-Lei",
    nome: "Código do Registo Civil (Decreto-Lei n.º 131/95)",
    resumo: "Código do Registo Civil.",
    dre: DR + "legislacao-consolidada/decreto-lei/1995-34525275",
    citacao: /Código do Registo Civil|\bCRCiv\b/,
  },
  {
    id: "portaria-181-2017",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Portaria",
    nome: "Portaria n.º 181/2017, de 31 de maio",
    resumo: "Cria a certidão online de registo civil.",
    dre: DR + "legislacao-consolidada/portaria/2017-122278460",
    citacao: /Portaria n\.º 181\/2017/,
  },
  {
    id: "portaria-265-2023",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Portaria",
    nome: "Portaria n.º 265/2023, de 18 de agosto",
    resumo: "Primeira alteração à Portaria n.º 181/2017: âmbito, condições de acesso, prazo de validade e emolumentos da certidão online de registo civil.",
    dre: DR + "detalhe/portaria/265-2023-220076075",
    citacao: /Portaria n\.º 265\/2023/,
  },
  {
    id: "portaria-229-2021",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Portaria",
    nome: "Tabela de Emolumentos Consulares (Portaria n.º 229/2021)",
    resumo: "Tabela dos emolumentos consulares, incluindo as normas de inscrição consular.",
    dre: DR + "legislacao-consolidada/portaria/2021-173517007",
    citacao: /Tabela de Emolumentos Consulares|Portaria n\.º 229\/2021/,
  },
  {
    id: "portaria-291-2017",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Portaria",
    nome: "Portaria n.º 291/2017",
    resumo: "Taxas devidas pela prestação dos serviços associados ao cartão de cidadão.",
    dre: DR + "legislacao-consolidada/portaria/2017-213815042",
    citacao: /Portaria n\.º 291\/2017/,
  },
  {
    id: "dl-83-2000",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Decreto-Lei",
    nome: "Regime do passaporte (Decreto-Lei n.º 83/2000)",
    resumo: "Novo regime legal da concessão e emissão dos passaportes.",
    dre: DR + "legislacao-consolidada/decreto-lei/2000-34461675",
    citacao: /Regime do passaporte|Decreto-Lei n\.º 83\/2000/,
  },
  {
    id: "lei-47-2018",
    grupo: "Nacionalidade",
    tipo: "Lei",
    nome: "Lei n.º 47/2018, de 13 de agosto",
    resumo: "Recenseamento eleitoral de cidadãos portugueses residentes no estrangeiro (quinta alteração à Lei n.º 13/99, de 22 de março).",
    dre: DR + "detalhe/lei/47-2018-116029385",
    citacao: /Lei n\.º 47\/2018|Lei n\.º 13\/99/,
  },
  {
    id: "codigo-civil",
    grupo: "Família: casamento, divórcio e união de facto",
    tipo: "Decreto-Lei",
    nome: "Código Civil (Decreto-Lei n.º 47344)",
    resumo: "Código Civil. Os guias citam, por exemplo, os arts. 1647.º e 1648.º (casamento) e o art. 1789.º (divórcio).",
    dre: DR + "legislacao-consolidada/decreto-lei/1966-34509075",
    citacao: /Código Civil/,
  },
  {
    id: "lei-7-2001",
    grupo: "Família: casamento, divórcio e união de facto",
    tipo: "Lei",
    nome: "Lei n.º 7/2001",
    resumo: "Medidas de protecção das uniões de facto.",
    dre: DR + "legislacao-consolidada/lei/2001-34471975",
    citacao: /Lei n\.º 7\/2001/,
  },
  {
    id: "lei-9-2010",
    grupo: "Família: casamento, divórcio e união de facto",
    tipo: "Lei",
    nome: "Lei n.º 9/2010, de 31 de maio",
    resumo: "Permite o casamento civil entre pessoas do mesmo sexo.",
    dre: DR + "detalhe/lei/9-2010-332460",
    citacao: /Lei n\.º 9\/2010/,
  },
  {
    id: "lei-61-2008",
    grupo: "Família: casamento, divórcio e união de facto",
    tipo: "Lei",
    nome: "Lei n.º 61/2008, de 31 de outubro",
    resumo: "Altera o regime jurídico do divórcio.",
    dre: DR + "detalhe/lei/61-2008-439097",
    citacao: /Lei n\.º 61\/2008/,
  },
  {
    id: "lei-23-2007",
    grupo: "Estrangeiros e residência",
    tipo: "Lei",
    nome: "Lei n.º 23/2007",
    resumo: "Regime jurídico de entrada, permanência, saída e afastamento de estrangeiros do território nacional.",
    dre: DR + "legislacao-consolidada/lei/2007-67564445",
    citacao: /Lei n\.º 23\/2007/,
  },
  {
    id: "lei-37-2006",
    grupo: "Estrangeiros e residência",
    tipo: "Lei",
    nome: "Lei n.º 37/2006",
    resumo: "Regula o exercício do direito de livre circulação e residência dos cidadãos da União Europeia e dos membros das suas famílias no território nacional.",
    dre: DR + "legislacao-consolidada/lei/2006-128792849",
    citacao: /Lei n\.º 37\/2006/,
  },
  {
    id: "lei-85-2009",
    grupo: "Nacionalidade",
    tipo: "Lei",
    nome: "Lei n.º 85/2009",
    resumo: "Estabelece o regime da escolaridade obrigatória para as crianças e jovens em idade escolar e consagra a universalidade da educação pré-escolar a partir dos 5 anos.",
    dre: DR + "legislacao-consolidada/lei/2009-34513275",
    citacao: /Lei n\.º 85\/2009/,
  },
  {
    id: "cpc",
    grupo: "Processo: civil, administrativo e penal",
    tipo: "Lei",
    nome: "Código de Processo Civil (Lei n.º 41/2013)",
    resumo: "Código de Processo Civil. Os guias citam, por exemplo, os arts. 978.º a 985.º.",
    dre: DR + "legislacao-consolidada/lei/2013-34580575",
    citacao: /Código de Processo Civil|\bCPC\b/,
  },
  {
    id: "cpta",
    grupo: "Processo: civil, administrativo e penal",
    tipo: "Lei",
    nome: "Código de Processo nos Tribunais Administrativos — CPTA (Lei n.º 15/2002)",
    resumo: "Código de Processo nos Tribunais Administrativos.",
    dre: DR + "legislacao-consolidada/lei/2002-34464475",
    citacao: /\bCPTA\b|Código de Processo nos Tribunais Administrativos/,
  },
  {
    id: "cpa",
    grupo: "Processo: civil, administrativo e penal",
    tipo: "Decreto-Lei",
    nome: "Código do Procedimento Administrativo — CPA (Decreto-Lei n.º 4/2015)",
    resumo: "Código do Procedimento Administrativo.",
    dre: DR + "legislacao-consolidada/decreto-lei/2015-105602322",
    citacao: /\bCPA\b|Código do Procedimento Administrativo/,
  },
  {
    id: "rcp",
    grupo: "Processo: civil, administrativo e penal",
    tipo: "Decreto-Lei",
    nome: "Regulamento das Custas Processuais — RCP (Decreto-Lei n.º 34/2008)",
    resumo: "Regula as custas processuais.",
    dre: DR + "legislacao-consolidada/decreto-lei/2008-34454975",
    citacao: /Regulamento das Custas Processuais|\bRCP\b/,
  },
  {
    id: "codigo-penal",
    grupo: "Processo: civil, administrativo e penal",
    tipo: "Decreto-Lei",
    nome: "Código Penal (Decreto-Lei n.º 48/95)",
    resumo: "Código Penal. Os guias citam o art. 19.º (inimputabilidade dos menores de 16 anos).",
    dre: DR + "legislacao-consolidada/decreto-lei/1995-34437675",
    citacao: /Código Penal/,
  },
  {
    id: "portaria-352-2024-1",
    grupo: "Fiscalidade",
    tipo: "Portaria",
    nome: "Portaria n.º 352/2024/1, de 23 de dezembro",
    resumo: "Regulamenta o regime de incentivo fiscal à investigação científica e inovação, previsto no artigo 58.º-A do Estatuto dos Benefícios Fiscais.",
    dre: DR + "detalhe/portaria/352-2024-901014291",
    citacao: /Portaria n\.º 352\/2024/,
  },
  {
    id: "convencao-apostila",
    grupo: "Registos, emolumentos e documentos",
    tipo: "Convenção internacional",
    nome: "Convenção da Apostila (Haia, 1961) e Decreto-Lei n.º 48450",
    resumo: "Convenção Relativa à Supressão da Exigência da Legalização dos Atos Públicos Estrangeiros: dispensa a legalização diplomática ou consular, que é substituída pela apostila. Aprovada para ratificação pelo Decreto-Lei n.º 48450, de 24 de junho de 1968.",
    dre: DR + "detalhe/decreto-lei/48450-1968-272047",
    extras: [
      { href: "https://assets.hcch.net/docs/2d395a71-f5c2-4725-9419-ddb2f9470dd3.pdf", rotulo: "Texto da Convenção (Conferência da Haia)" },
      { href: "https://dgpj.justica.gov.pt/Dossiers-tematicos/Apostila", rotulo: "A apostila em Portugal (DGPJ)" },
    ],
    nota: "O texto em português é uma tradução: a Convenção foi feita em francês e inglês, e prevalece o francês em caso de divergência.",
    citacao: /Convenção de Haia|apostila|apostilad/i,
  },
  {
    id: "crp",
    grupo: "Constituição",
    tipo: "Constituição",
    nome: "Constituição da República Portuguesa (CRP)",
    resumo: "Constituição da República Portuguesa, na versão consolidada do Diário da República.",
    dre: DR + "legislacao-consolidada/decreto-aprovacao-constituicao/1976-34520775",
    citacao: /Constituição da República|\bCRP\b|Constituição Portuguesa/,
  },
];
