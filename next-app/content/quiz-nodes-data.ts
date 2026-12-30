// Árvore de decisão do teste de elegibilidade. Lida por inteiro e revista pela lei em 29/12/2026
// (docs/conferencia/LEITURA-PAGINAS-FIXAS.txt). Prazos: só pelos marcadores de prazos-data.ts.

import { resolverPrazosEm } from './prazos-data';

export interface Option {
  icon: string;
  label: string;
  next: string;
}
export interface Question {
  kind: "question";
  category: string;
  text: string;
  hint?: string;
  options: Option[];
}
export interface ComparisonOption {
  icon: string;
  label: string;
  tag: string;
  pros: string[];
  cons: string[];
  next: string;
}
export interface Comparison {
  kind: "comparison";
  category: string;
  text: string;
  subtitle?: string;
  options: ComparisonOption[];
}
export interface Result {
  kind: "result";
  type: "green" | "yellow" | "orange" | "red";
  icon: string;
  tag: string;
  title: string;
  desc: string;
  docs: string[];
  relatedArticles?: { slug: string; title: string }[];
}

export type QuizNode = Question | Comparison | Result;

// Artigos de aprofundamento usados nos resultados. Todos os slugs têm de existir em content/blog.
const ART = {
  guia: { slug: 'como-tirar-cidadania-portuguesa', title: 'Guia: como tirar a cidadania portuguesa' },
  filhos: { slug: 'cidadania-portuguesa-para-filhos-de-portugueses-o-que-a-lei-exige', title: 'Filhos de portugueses: o que a lei exige' },
  transmitir: { slug: 'transmitir-nacionalidade-portuguesa-aos-filhos', title: 'Quando o pai ou a mãe adquiriu a nacionalidade' },
  comparar: { slug: 'filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa', title: 'Filho, neto ou bisneto: qual via verificar' },
  falecido: { slug: 'cidadania-portuguesa-para-quem-tem-pai-falecido', title: 'Quando o ascendente já faleceu' },
  netos: { slug: 'cidadania-portuguesa-para-netos-o-que-a-lei-exige', title: 'Netos de portugueses: o que a lei exige' },
  docsNetos: { slug: 'documentos-para-cidadania-portuguesa-netos', title: 'Checklist de documentos para netos' },
  vinculo: { slug: 'vinculo-efetivo-como-comprovar', title: 'Ligação efetiva: o que a lei pede ao neto' },
  buscar: { slug: 'como-buscar-certidoes-portuguesas-portugal', title: 'Como procurar certidões em Portugal' },
  genealogia: { slug: 'pesquisa-genealogica-em-portugal', title: 'Roteiro de pesquisa genealógica' },
  perdidos: { slug: 'cidadania-portuguesa-para-quem-tem-documentos-perdidos', title: 'Quando faltam documentos da família' },
  bisnetos: { slug: 'cidadania-portuguesa-para-bisnetos', title: 'Bisnetos: o que é possível em 2026' },
  resBisnetos: { slug: 'residencia-legal-bisnetos-portugueses', title: 'Residência legal para bisnetos' },
  naturalizacao: { slug: 'naturalizacao-por-residencia-nacionalidade-portuguesa-o-que-a-lei-exige', title: 'Naturalização por residência: o que a lei exige' },
  contar: { slug: 'como-contar-residencia-legal-naturalizacao-portuguesa', title: 'Como contar o tempo de residência legal' },
  regulamento: { slug: 'regulamentacao-da-lei-da-nacionalidade-1-2026', title: 'O novo Regulamento da Nacionalidade' },
  casamento: { slug: 'cidadania-portuguesa-por-casamento-ou-uniao-de-facto', title: 'Nacionalidade por casamento ou união de facto' },
  docsCasamento: { slug: 'documentos-nacionalidade-portuguesa-por-casamento', title: 'Documentos para a nacionalidade por casamento' },
  seisAnos: { slug: 'nacionalidade-casamento-seis-anos-filhos-comuns', title: 'Mais de seis anos de relação ou filhos comuns' },
  tresAnos: { slug: 'como-contar-tres-anos-casamento-nacionalidade-portuguesa', title: 'Como contar e provar o tempo de casamento' },
  uniao: { slug: 'reconhecimento-judicial-uniao-de-facto-nacionalidade', title: 'Como preparar o reconhecimento da união de facto' },
  divorcio: { slug: 'divorcio-durante-pedido-nacionalidade-portuguesa', title: 'Divórcio e pedido de nacionalidade' },
  viuvez: { slug: 'falecimento-conjuge-durante-nacionalidade-portuguesa', title: 'Falecimento do cônjuge e nacionalidade' },
  nascidos: { slug: 'filhos-nascidos-em-portugal-nova-lei-2026', title: 'Filhos nascidos em Portugal: a lei de 2026' },
};

const NODES: Record<string, QuizNode> = {

  // ── ENTRADA ───────────────────────────────────────────────
  q1: {
    kind: 'question',
    category: 'Ponto de partida',
    text: 'Qual é a sua ligação com Portugal?',
    hint: 'Escolha a opção que melhor descreve a sua situação. Se as duas se aplicam, comece pela ascendência.',
    options: [
      { icon: '🧬', label: 'Tenho um familiar português na linha direta (pai, mãe, avós ou anteriores)', next: 'q_descendencia' },
      { icon: '🏡', label: 'Não tenho ascendência, mas tenho outro vínculo com Portugal', next: 'q_outros_vinculos' },
    ],
  },

  // ── LINHA A: DESCENDÊNCIA ─────────────────────────────────
  q_descendencia: {
    kind: 'question',
    category: 'Linha A: Descendência',
    text: 'Qual é o parente português mais próximo que você tem na família?',
    hint: 'Conta quem é ou foi português, mesmo que já tenha falecido. Cada geração tem requisitos próprios.',
    options: [
      { icon: '👨‍👩‍👧', label: 'Pai ou mãe', next: 'q_filho_origem' },
      { icon: '👴👵', label: 'Avô ou avó', next: 'q_neto_pai_vivo' },
      { icon: '🧓', label: 'Bisavô ou bisavó', next: 'q_bisneto_avo_vivo' },
      { icon: '👴', label: 'Trisavô ou trisavó', next: 'q_trisavo_bisavo_vivo' },
    ],
  },

  // ── FILHOS ────────────────────────────────────────────────
  q_filho_origem: {
    kind: 'question',
    category: 'Descendência: Filho(a)',
    text: 'Como o seu pai ou a sua mãe se tornou português(a)?',
    hint: 'É português de origem quem já nasceu português e também quem teve a nacionalidade reconhecida como filho ou neto de português. Casamento e residência são aquisição.',
    options: [
      { icon: '🇵🇹', label: 'É português(a) de origem', next: 'q_filho_idade' },
      { icon: '📄', label: 'Adquiriu a nacionalidade antes de eu nascer', next: 'q_filho_idade' },
      { icon: '📅', label: 'Adquiriu a nacionalidade depois de eu nascer', next: 'q_filho_aquisicao_idade' },
      { icon: '🤷', label: 'Não sei', next: 'q_filho_idade' },
    ],
  },

  q_filho_idade: {
    kind: 'question',
    category: 'Descendência: Filho(a)',
    text: 'Você tem menos de 18 anos?',
    hint: 'A idade não retira o direito do filho de português. Muda quem assina o pedido, a taxa e o prazo de análise.',
    options: [
      { icon: '🧒', label: 'Sim, ou o pedido é para um filho menor', next: 'result_filho_menor' },
      { icon: '🧑', label: 'Não, já sou maior de idade', next: 'result_filho_maior' },
    ],
  },

  q_filho_aquisicao_idade: {
    kind: 'question',
    category: 'Descendência: Filho(a)',
    text: 'O filho que vai pedir ainda é menor de 18 anos?',
    hint: 'Quando o pai ou a mãe adquire a nacionalidade depois do nascimento do filho, a lei prevê uma via própria para filhos menores ou incapazes.',
    options: [
      { icon: '🧒', label: 'Sim, é menor', next: 'result_filho_aquisicao_menor' },
      { icon: '🧑', label: 'Não, já é maior de idade', next: 'result_filho_aquisicao_maior' },
    ],
  },

  // ── NETOS ─────────────────────────────────────────────────
  q_neto_pai_vivo: {
    kind: 'question',
    category: 'Descendência: Neto(a)',
    text: 'O seu pai ou a sua mãe, filho(a) do avô ou da avó português(a), está vivo(a)?',
    hint: 'Se estiver, há dois caminhos possíveis e vale a pena compará-los.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)', next: 'q_neto_opcoes' },
      { icon: '🕊️', label: 'Não, já faleceu', next: 'q_neto_doc_avo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_neto_doc_avo' },
    ],
  },

  q_neto_opcoes: {
    kind: 'comparison',
    category: 'Descendência: Neto(a)',
    text: 'Há dois caminhos possíveis. Qual quer ver primeiro?',
    subtitle: 'Você pode pedir diretamente como neto(a), ou o seu pai ou a sua mãe pede primeiro como filho(a) e você pede depois.',
    options: [
      {
        icon: '1️⃣',
        label: 'Opção 1: pedir como neto(a)',
        tag: 'Um processo só',
        pros: [
          'Prazo de análise indicativo: {{prazo:netos}}',
          'Um único pedido, feito por você',
          'Não depende de o seu pai ou a sua mãe pedir',
        ],
        cons: [
          'Exige ligação efetiva à comunidade nacional e os requisitos das alíneas c) a h) do art. 6.º, n.º 1',
          'A partir de 1 de janeiro de 2027, inclui certificados de aprovação em provas e declaração solene',
        ],
        next: 'q_neto_doc_avo',
      },
      {
        icon: '2️⃣',
        label: 'Opção 2: primeiro o pai ou a mãe',
        tag: 'Sem prova de ligação',
        pros: [
          'A via de filho não exige prova de ligação efetiva nem provas de conhecimentos',
          'O seu pai ou a sua mãe também fica com a nacionalidade reconhecida',
          'Soma indicativa das duas análises: {{prazo:filhos-maiores-inscricao x2}}, conforme o serviço',
        ],
        cons: [
          'São dois pedidos, um depois do outro, com documentos e taxas próprios',
          'Depende de o seu pai ou a sua mãe querer pedir',
          'Conforme o serviço, pode demorar mais do que o pedido de neto',
        ],
        next: 'result_neto_via_pai',
      },
    ],
  },

  q_neto_doc_avo: {
    kind: 'question',
    category: 'Descendência: Neto(a)',
    text: 'Você tem a certidão de nascimento portuguesa do avô ou da avó, ou os dados do registo?',
    hint: 'Os dados são a conservatória, o ano e o número do registo. Quando o nascimento está registado em Portugal, podem dispensar a entrega da certidão.',
    options: [
      { icon: '✅', label: 'Sim, tenho a certidão ou os dados', next: 'result_neto_forte' },
      { icon: '⚠️', label: 'Não, mas sei onde nasceu', next: 'result_neto_fraco' },
      { icon: '❌', label: 'Não tenho nem sei onde nasceu', next: 'result_neto_pesquisa' },
    ],
  },

  // ── BISNETOS ──────────────────────────────────────────────
  q_bisneto_avo_vivo: {
    kind: 'question',
    category: 'Descendência: Bisneto(a)',
    text: 'O seu avô ou a sua avó, filho(a) do bisavô ou da bisavó português(a), está vivo(a)?',
    hint: 'Se estiver, pode pedir como filho(a) de português. A geração seguinte pede depois.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)', next: 'result_bisneto_avo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu', next: 'q_bisneto_pai_vivo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_bisneto_pai_vivo' },
    ],
  },

  q_bisneto_pai_vivo: {
    kind: 'question',
    category: 'Descendência: Bisneto(a)',
    text: 'E o seu pai ou a sua mãe, neto(a) do bisavô ou da bisavó português(a), está vivo(a)?',
    hint: 'Se estiver, pode verificar a via de neto. Depois, você verifica a via de filho.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)', next: 'result_bisneto_pai_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu', next: 'q_bisneto_sem_ascendentes' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_bisneto_sem_ascendentes' },
    ],
  },

  q_bisneto_sem_ascendentes: {
    kind: 'question',
    category: 'Descendência: Bisneto(a)',
    text: 'Você reside legalmente em Portugal?',
    hint: 'A lei prevê a naturalização de bisnetos de portugueses de origem com pelo menos 5 anos de residência legal em Portugal.',
    options: [
      { icon: '🇵🇹', label: 'Sim, resido em Portugal', next: 'q_bisneto_anos_residencia' },
      { icon: '🇧🇷', label: 'Não, moro no Brasil ou noutro país', next: 'result_bisneto_sem_saida' },
      { icon: '✈️', label: 'Estou planejando mudar para Portugal', next: 'result_bisneto_planear' },
    ],
  },

  q_bisneto_anos_residencia: {
    kind: 'question',
    category: 'Descendência: Bisneto(a)',
    text: 'Há quantos anos reside legalmente em Portugal?',
    hint: 'A via de bisnetos exige 5 anos. A naturalização geral exige 7 anos a brasileiros, outros nacionais de países de língua oficial portuguesa e cidadãos da União Europeia, e 10 anos aos restantes.',
    options: [
      { icon: '✅', label: '7 anos ou mais', next: 'result_bisneto_naturalizacao' },
      { icon: '⏳', label: 'Entre 5 e 7 anos', next: 'result_bisneto_art6' },
      { icon: '📅', label: 'Menos de 5 anos', next: 'result_bisneto_aguardar' },
    ],
  },

  // ── TRISAVÔ ───────────────────────────────────────────────
  q_trisavo_bisavo_vivo: {
    kind: 'question',
    category: 'Descendência: Trisavô ou trisavó',
    text: 'O seu bisavô ou a sua bisavó, filho(a) do trisavô ou da trisavó português(a), está vivo(a)?',
    hint: 'Se estiver, pode pedir como filho(a) de português. As gerações seguintes pedem depois.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)', next: 'result_trisavo_bisavo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu', next: 'q_trisavo_avo_vivo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_trisavo_avo_vivo' },
    ],
  },

  q_trisavo_avo_vivo: {
    kind: 'question',
    category: 'Descendência: Trisavô ou trisavó',
    text: 'E o seu avô ou a sua avó, neto(a) do trisavô ou da trisavó português(a), está vivo(a)?',
    hint: 'Se estiver, pode verificar a via de neto.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)', next: 'result_trisavo_avo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu', next: 'q_trisavo_pai_vivo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_trisavo_pai_vivo' },
    ],
  },

  q_trisavo_pai_vivo: {
    kind: 'question',
    category: 'Descendência: Trisavô ou trisavó',
    text: 'O seu pai ou a sua mãe, bisneto(a) do português ou da portuguesa, reside legalmente em Portugal há pelo menos 5 anos?',
    hint: 'A via de bisnetos do art. 6.º, n.º 8, só abrange quem reside legalmente em Portugal.',
    options: [
      { icon: '🇵🇹', label: 'Sim', next: 'result_trisavo_pai_residente' },
      { icon: '❌', label: 'Não, ou já faleceu', next: 'result_trisavo_sem_saida' },
    ],
  },

  // ── LINHA B: OUTROS VÍNCULOS ──────────────────────────────
  q_outros_vinculos: {
    kind: 'question',
    category: 'Linha B: Outros vínculos',
    text: 'Qual é o seu vínculo com Portugal?',
    options: [
      { icon: '💍', label: 'Sou casado(a) ou vivo em união de facto (união estável) com português(a)', next: 'q_conjuge_tempo' },
      { icon: '💔', label: 'Fui casado(a) com português(a): houve divórcio ou o cônjuge faleceu', next: 'q_ex_conjuge' },
      { icon: '🏡', label: 'Resido legalmente em Portugal', next: 'q_residencia_anos' },
      { icon: '👶', label: 'Eu ou o meu filho nascemos em Portugal, de pais estrangeiros', next: 'result_nascido_portugal' },
      { icon: '❓', label: 'Nenhum vínculo direto', next: 'result_nenhum' },
    ],
  },

  // ── CÔNJUGE ───────────────────────────────────────────────
  q_conjuge_tempo: {
    kind: 'question',
    category: 'Casamento ou união de facto',
    text: 'Há quanto tempo dura este casamento ou união de facto?',
    hint: 'A lei exige mais de 3 anos de casamento ou união de facto com cidadão(ã) português(a).',
    options: [
      { icon: '📅', label: 'Até 3 anos', next: 'result_conjuge_cedo' },
      { icon: '✅', label: 'Mais de 3 anos', next: 'result_conjuge_ok' },
    ],
  },

  q_ex_conjuge: {
    kind: 'question',
    category: 'Casamento terminado',
    text: 'Qual destas situações é a sua?',
    hint: 'A declaração é o ato em que se pede a nacionalidade pelo casamento.',
    options: [
      { icon: '📜', label: 'Sou mulher estrangeira e casei com português até 2 de outubro de 1981', next: 'result_conjuge_1981' },
      { icon: '📨', label: 'Fiz a declaração durante o casamento, que terminou depois', next: 'result_ex_conjuge_pendente' },
      { icon: '❌', label: 'O casamento terminou antes de eu fazer a declaração', next: 'result_ex_conjuge_sem_via' },
    ],
  },

  // ── RESIDÊNCIA ────────────────────────────────────────────
  q_residencia_anos: {
    kind: 'question',
    category: 'Naturalização por residência',
    text: 'Há quantos anos reside legalmente em Portugal?',
    hint: 'O prazo é de 7 anos para nacionais de países de língua oficial portuguesa, como o Brasil, e da União Europeia. Para as outras nacionalidades, é de 10 anos.',
    options: [
      { icon: '✅', label: '7 anos ou mais (brasileiro, outro país de língua portuguesa ou UE)', next: 'result_residencia_ok' },
      { icon: '✅', label: '10 anos ou mais (outras nacionalidades)', next: 'result_residencia_ok' },
      { icon: '⏳', label: 'Entre 5 anos e o prazo da minha nacionalidade', next: 'result_residencia_quase' },
      { icon: '📅', label: 'Menos de 5 anos', next: 'result_residencia_cedo' },
    ],
  },

  // ── RESULTADOS: FILHOS ────────────────────────────────────
  result_filho_menor: {
    kind: 'result',
    type: 'green', icon: '🌟', tag: 'Via a verificar: filho',
    title: 'Filho(a) menor de português(a)',
    desc: 'A lei reconhece a nacionalidade de origem ao filho de pai ou mãe portuguesa. Não exige prova de ligação a Portugal nem de língua (art. 1.º, n.º 1, al. c)). O pedido referente a menor é gratuito e a análise tem prazo indicativo de {{prazo:filhos-menores}}, conforme seja por inscrição ou por transcrição. Confirme que a filiação está registada e que o progenitor já era português quando o filho nasceu, ou é português de origem.',
    docs: [
      'Certidão de nascimento do menor (apostilada)',
      'Certidão de nascimento portuguesa do pai ou da mãe, ou os dados do registo',
      'Documento de identificação do menor, a partir dos 14 anos',
      'Identificação dos representantes legais que assinam o pedido',
    ],
    relatedArticles: [ART.filhos, ART.transmitir],
  },

  result_filho_maior: {
    kind: 'result',
    type: 'green', icon: '✅', tag: 'Via a verificar: filho',
    title: 'Filho(a) maior de português(a)',
    desc: 'O filho adulto mantém a via da nacionalidade de origem, sem limite de idade e sem prova de ligação a Portugal (art. 1.º, n.º 1, al. c)). A análise tem prazo indicativo de {{prazo:filhos-maiores-inscricao}} por inscrição, conforme o serviço. Confirme dois pontos: a filiação foi estabelecida quando você era menor (art. 14.º), e o seu pai ou a sua mãe é português de origem ou já era português quando você nasceu.',
    docs: [
      'Certidão de nascimento do requerente (apostilada)',
      'Certidão de nascimento portuguesa do pai ou da mãe, ou os dados do registo',
      'Documento de identificação do requerente',
      'Certidão de casamento dos pais, se explicar uma mudança de nome ou a filiação',
    ],
    relatedArticles: [ART.filhos, ART.comparar, ART.falecido],
  },

  result_filho_aquisicao_menor: {
    kind: 'result',
    type: 'green', icon: '📄', tag: 'Via a verificar: aquisição',
    title: 'Filho(a) menor de quem adquiriu a nacionalidade',
    desc: 'Quando o pai ou a mãe adquire a nacionalidade depois do nascimento do filho, o filho menor ou incapaz também pode adquiri-la, mediante declaração (art. 2.º). É uma aquisição, com efeitos a partir do registo, e o Ministério Público pode opor-se nos casos do art. 9.º. Se o filho está perto dos 18 anos, dê atenção à data da declaração.',
    docs: [
      'Certidão de nascimento do menor (apostilada)',
      'Dados do registo de nacionalidade do pai ou da mãe',
      'Identificação dos representantes legais que assinam a declaração',
    ],
    relatedArticles: [ART.transmitir, ART.comparar],
  },

  result_filho_aquisicao_maior: {
    kind: 'result',
    type: 'orange', icon: '⚠️', tag: 'Verificar outra via',
    title: 'O progenitor adquiriu a nacionalidade depois do seu nascimento',
    desc: 'A via do art. 2.º é para filhos menores ou incapazes. Se você já é maior, essa aquisição, por si só, não abre a via de filho. Confirme no registo se foi mesmo aquisição: se foi reconhecida a nacionalidade de origem, os efeitos vêm desde o nascimento e a via de filho pode existir. Veja também se tem um avô ou uma avó português(a) de origem.',
    docs: [],
    relatedArticles: [ART.transmitir, ART.comparar],
  },

  // ── RESULTADOS: NETOS ─────────────────────────────────────
  result_neto_via_pai: {
    kind: 'result',
    type: 'green', icon: '🛡️', tag: 'Dois pedidos sucessivos',
    title: 'Primeiro o pai ou a mãe, depois você',
    desc: 'O seu pai ou a sua mãe pede como filho(a) do avô ou da avó português(a). Com a nacionalidade de origem reconhecida, você pode pedir como filho(a). Nenhum dos dois pedidos exige prova de ligação a Portugal. A soma indicativa das análises é de {{prazo:filhos-maiores-inscricao x2}}, conforme o serviço, sem contar a preparação entre pedidos. O pedido direto como neto(a) tem referência de {{prazo:netos}}: compare os dois antes de decidir.',
    docs: [
      'Certidão de nascimento portuguesa do avô ou da avó, ou os dados do registo',
      'Certidão de nascimento do pai ou da mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Documento de identificação de cada requerente',
    ],
    relatedArticles: [ART.comparar, ART.filhos],
  },

  result_neto_forte: {
    kind: 'result',
    type: 'green', icon: '🇵🇹', tag: 'Via a verificar: neto',
    title: 'Neto(a) de português(a): pedido direto',
    desc: 'O registo do avô ou da avó é o ponto de partida. A lei exige que essa pessoa tenha nacionalidade portuguesa de origem e não a tenha perdido. O neto declara que quer ser português, tem ligação efetiva à comunidade nacional e cumpre as alíneas c) a h) do art. 6.º, n.º 1. A língua presume-se para brasileiros. A partir de 1 de janeiro de 2027, os outros conhecimentos provam-se com certificados de aprovação em provas, que ainda dependem de portaria. Prazo de análise indicativo: {{prazo:netos}}.',
    docs: [
      'Certidão de nascimento portuguesa do avô ou da avó, ou os dados do registo',
      'Certidão de nascimento do pai ou da mãe que liga as gerações (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Documento de identificação válido',
      'Registo criminal do país da naturalidade, da nacionalidade e dos países de residência a partir dos 16 anos',
      'A partir de 2027: certificados das provas de conhecimentos e declaração solene',
    ],
    relatedArticles: [ART.netos, ART.docsNetos, ART.vinculo],
  },

  result_neto_fraco: {
    kind: 'result',
    type: 'yellow', icon: '⚠️', tag: 'Falta localizar o registo',
    title: 'Neto(a): localizar primeiro o registo do avô ou da avó',
    desc: 'Antes do pedido, é preciso encontrar o assento de nascimento ou de batismo em Portugal. Com o nome, a localidade e uma data aproximada, a pesquisa pode começar na conservatória ou no arquivo que guarda os livros. Compare a filiação com as certidões da família para confirmar que é a mesma pessoa.',
    docs: [
      'Nome completo, localidade e data aproximada de nascimento do avô ou da avó',
      'Certidão de nascimento do pai ou da mãe',
      'Certidão de nascimento do requerente',
    ],
    relatedArticles: [ART.buscar, ART.genealogia, ART.netos],
  },

  result_neto_pesquisa: {
    kind: 'result',
    type: 'yellow', icon: '🔍', tag: 'Pesquisa necessária',
    title: 'Comece pela origem do avô ou da avó',
    desc: 'Não saber onde o avô nasceu não encerra a questão. Os documentos brasileiros da família podem trazer pistas sobre a naturalidade, a filiação e a idade. Reúna esses dados antes de procurar em Portugal. O resultado da pesquisa depende dos registos que existirem.',
    docs: [
      'Nome completo do avô ou da avó e dos pais, se souber',
      'Documentos brasileiros que o mencionem, como certidões de casamento, de óbito ou de nascimento dos filhos',
      'Período e local aproximados de chegada ao Brasil',
    ],
    relatedArticles: [ART.genealogia, ART.perdidos],
  },

  // ── RESULTADOS: BISNETOS ──────────────────────────────────
  result_bisneto_avo_vivo: {
    kind: 'result',
    type: 'green', icon: '✨', tag: 'Pedidos sucessivos',
    title: 'Bisavô português e avô vivo: um pedido por geração',
    desc: 'O seu avô ou a sua avó pode pedir como filho(a) de português. Depois, o seu pai ou a sua mãe pede como filho(a), e por fim você. A soma indicativa das três análises é de {{prazo:filhos-maiores-inscricao x3}}, conforme o serviço. A via de filho não exige prova de ligação a Portugal. Se o seu pai ou a sua mãe já faleceu, você pode verificar a via de neto(a) depois de o avô ou a avó ter a nacionalidade de origem reconhecida, com os requisitos próprios dessa via.',
    docs: [
      'Certidão de nascimento portuguesa do bisavô ou da bisavó, ou os dados do registo',
      'Certidões de nascimento do avô ou da avó, do pai ou da mãe e do requerente (apostiladas)',
      'Documento de identificação de cada requerente',
    ],
    relatedArticles: [ART.bisnetos, ART.comparar],
  },

  result_bisneto_pai_vivo: {
    kind: 'result',
    type: 'green', icon: '🇵🇹', tag: 'Dois pedidos sucessivos',
    title: 'O seu pai ou a sua mãe pode verificar a via de neto',
    desc: 'O português é avô ou avó do seu pai ou da sua mãe. Essa pessoa pode verificar a via de neto, com referência de {{prazo:netos}} e os requisitos de ligação efetiva e conhecimentos. Com a nacionalidade de origem reconhecida, você pode pedir como filho(a), com referência de {{prazo:filhos-maiores-inscricao}}. São pedidos sucessivos e a preparação entre eles acrescenta tempo.',
    docs: [
      'Certidão de nascimento portuguesa do bisavô ou da bisavó, ou os dados do registo',
      'Certidões de nascimento do avô ou da avó, do pai ou da mãe e do requerente (apostiladas)',
      'Documentos próprios da via de neto, para o pedido do pai ou da mãe',
    ],
    relatedArticles: [ART.bisnetos, ART.netos],
  },

  result_bisneto_naturalizacao: {
    kind: 'result',
    type: 'green', icon: '🏠', tag: 'Duas vias a comparar',
    title: 'Bisneto(a) com 7 anos ou mais em Portugal',
    desc: 'Há duas vias de naturalização a comparar. A geral exige 7 anos de residência legal a brasileiros, outros nacionais de países de língua oficial portuguesa e cidadãos da União Europeia, e 10 anos aos restantes. A de bisneto (art. 6.º, n.º 8) exige 5 anos e a prova da descendência de português de origem; nela, a lei diz que o Governo «pode conceder». As duas exigem também conhecimentos, declaração solene, registo criminal e meios de subsistência. Referência para a via geral: {{prazo:naturalizacao}}. O IRN não divulga prazo para a via de bisnetos.',
    docs: [
      'Títulos de residência e respetivas datas',
      'Certidão de nascimento do requerente (apostilada)',
      'Para a via de bisneto: certidões do bisavô ou da bisavó e das gerações intermédias',
      'Registos criminais dos países aplicáveis',
      'Prova de meios de subsistência',
    ],
    relatedArticles: [ART.naturalizacao, ART.resBisnetos, ART.regulamento],
  },

  result_bisneto_art6: {
    kind: 'result',
    type: 'green', icon: '📘', tag: 'Tempo de residência cumprido',
    title: 'Bisneto(a) com 5 anos ou mais em Portugal: art. 6.º, n.º 8',
    desc: 'O Governo pode conceder a nacionalidade a bisnetos de portugueses de origem com pelo menos 5 anos de residência legal em Portugal. O tempo é só uma das condições. O pedido exige também provas de conhecimentos, declaração solene, registo criminal e meios de subsistência. Os documentos constam do art. 22.º-A do Regulamento, em vigor a partir de 1 de janeiro de 2027. O IRN não divulga prazo para esta via.',
    docs: [
      'Certidão de nascimento portuguesa do bisavô ou da bisavó',
      'Certidões de nascimento do avô ou da avó, do pai ou da mãe e do requerente',
      'Títulos de residência que mostrem os 5 anos',
      'Certificados das provas de conhecimentos e declaração solene',
      'Registos criminais dos países aplicáveis',
      'Prova de meios de subsistência',
    ],
    relatedArticles: [ART.resBisnetos, ART.bisnetos, ART.regulamento],
  },

  result_bisneto_aguardar: {
    kind: 'result',
    type: 'yellow', icon: '⏳', tag: 'Falta tempo de residência',
    title: 'Bisneto(a) em Portugal: completar os 5 anos',
    desc: 'A via de bisneto (art. 6.º, n.º 8) exige pelo menos 5 anos de residência legal em Portugal. Enquanto o tempo corre, reúna as certidões das quatro gerações e guarde os títulos de residência com as respetivas datas.',
    docs: [
      'Certidão de nascimento portuguesa do bisavô ou da bisavó',
      'Títulos e renovações de residência, por ordem de data',
    ],
    relatedArticles: [ART.resBisnetos, ART.bisnetos],
  },

  result_bisneto_sem_saida: {
    kind: 'result',
    type: 'orange', icon: '⚠️', tag: 'Situação a analisar',
    title: 'Bisavô português, sem residência em Portugal',
    desc: 'A atribuição por descendência chega ao neto. Para o bisneto, a lei prevê a naturalização com pelo menos 5 anos de residência legal em Portugal (art. 6.º, n.º 8). Sem residência, verifique se o seu avô ou os seus pais chegaram a ter a nacionalidade portuguesa reconhecida, ou se há outra linha portuguesa na família.',
    docs: [],
    relatedArticles: [ART.bisnetos, ART.falecido],
  },

  result_bisneto_planear: {
    kind: 'result',
    type: 'yellow', icon: '🗓️', tag: 'Preparar com antecedência',
    title: 'Bisneto(a) com mudança planejada para Portugal',
    desc: 'A via do art. 6.º, n.º 8, só pode ser verificada depois de 5 anos de residência legal em Portugal, e os outros requisitos avaliam-se no momento do pedido. Até lá, localize o registo do bisavô ou da bisavó e as certidões que ligam as gerações. Confirme também qual título de residência se aplica ao seu caso.',
    docs: [
      'Certidão de nascimento portuguesa do bisavô ou da bisavó',
      'Certidões de nascimento do avô ou da avó, do pai ou da mãe e do requerente',
    ],
    relatedArticles: [ART.bisnetos, ART.resBisnetos],
  },

  // ── RESULTADOS: TRISAVÔ ───────────────────────────────────
  result_trisavo_bisavo_vivo: {
    kind: 'result',
    type: 'green', icon: '✨', tag: 'Pedidos sucessivos',
    title: 'Trisavô português e bisavô vivo: um pedido por geração',
    desc: 'O seu bisavô ou a sua bisavó pode pedir como filho(a) de português. Depois, cada geração pede como filho(a) da anterior, até chegar a você. Cada análise tem referência de {{prazo:filhos-maiores-inscricao}}, conforme o serviço, e só começa depois de concluída a anterior. Se uma geração intermédia já faleceu, a seguinte pode verificar a via de neto, que tem requisitos próprios.',
    docs: [
      'Certidão de nascimento portuguesa do trisavô ou da trisavó, ou os dados do registo',
      'Certidões de nascimento de cada geração (apostiladas)',
    ],
    relatedArticles: [ART.comparar, ART.filhos],
  },

  result_trisavo_avo_vivo: {
    kind: 'result',
    type: 'yellow', icon: '⚠️', tag: 'Pedidos sucessivos',
    title: 'O seu avô ou a sua avó pode verificar a via de neto',
    desc: 'O português é avô ou avó do seu avô ou da sua avó. Essa pessoa pode verificar a via de neto, com referência de {{prazo:netos}} e os requisitos de ligação efetiva e conhecimentos. Com a nacionalidade de origem reconhecida, o seu pai ou a sua mãe pede como filho(a), e depois você. Cada um desses pedidos tem referência de {{prazo:filhos-maiores-inscricao}}.',
    docs: [
      'Certidão de nascimento portuguesa do trisavô ou da trisavó, ou os dados do registo',
      'Certidões de nascimento de cada geração (apostiladas)',
      'Documentos próprios da via de neto, para o pedido do avô ou da avó',
    ],
    relatedArticles: [ART.netos, ART.comparar],
  },

  result_trisavo_pai_residente: {
    kind: 'result',
    type: 'yellow', icon: '📘', tag: 'Via do pai ou da mãe',
    title: 'O seu pai ou a sua mãe pode verificar a via de bisneto',
    desc: 'O seu pai ou a sua mãe pode verificar a naturalização de bisnetos (art. 6.º, n.º 8). Essa nacionalidade é adquirida e só produz efeitos a partir do registo. Por isso, só abre uma via para os filhos que forem menores ou incapazes na data da declaração (art. 2.º) ou que nascerem depois do registo. Se você já é maior, verifique as suas próprias vias.',
    docs: [],
    relatedArticles: [ART.bisnetos, ART.transmitir],
  },

  result_trisavo_sem_saida: {
    kind: 'result',
    type: 'red', icon: '🔎', tag: 'Sem via por esta linha',
    title: 'Trisavô português, sem geração intermédia que possa pedir',
    desc: 'A lei prevê vias para filhos, netos e, com residência legal em Portugal, bisnetos. O trineto não tem via própria pela descendência. Verifique se algum familiar falecido da linha chegou a ter a nacionalidade portuguesa reconhecida e se há outra linha portuguesa na família. Quem reside legalmente em Portugal pode verificar a naturalização geral, com 7 anos para brasileiros.',
    docs: [],
    relatedArticles: [ART.comparar, ART.naturalizacao],
  },

  // ── RESULTADOS: CASAMENTO ─────────────────────────────────
  result_conjuge_ok: {
    kind: 'result',
    type: 'green', icon: '💍', tag: 'Via a verificar: casamento ou união',
    title: 'Casamento ou união de facto com português(a)',
    desc: 'A duração indicada cumpre o requisito de mais de três anos. A declaração tem de ser feita durante o casamento ou enquanto a união de facto se mantém. O Ministério Público pode opor-se por falta de ligação efetiva, mas essa oposição não se aplica quando a relação tem mais de seis anos ou há filhos comuns portugueses. Referência de análise: {{prazo:casamento}} para casamento e {{prazo:uniao-de-facto}} para união de facto.',
    docs: [
      'Casamento: assento português ou dados do registo (se casou no Brasil, faça antes a transcrição)',
      'União de facto: decisão judicial de reconhecimento e declaração de que a união se mantém',
      'Certidão de nascimento do requerente (apostilada)',
      'Dados do assento de nascimento da pessoa portuguesa',
      'Comprovativo de nacionalidade, documento de identificação e registos criminais aplicáveis',
    ],
    relatedArticles: [ART.casamento, ART.docsCasamento, ART.seisAnos],
  },

  result_conjuge_cedo: {
    kind: 'result',
    type: 'orange', icon: '⏳', tag: 'Falta tempo de relação',
    title: 'Casamento ou união de facto: falta ultrapassar três anos',
    desc: 'A lei exige mais de três anos à data da declaração. Confira a data da celebração ou o início da união e adiante o que pode ser feito já: a transcrição do casamento em Portugal ou o reconhecimento judicial da união de facto.',
    docs: [
      'Casamento: confirme se já existe assento português',
      'União de facto: confira como obter o reconhecimento judicial',
    ],
    relatedArticles: [ART.tresAnos, ART.uniao],
  },

  result_conjuge_1981: {
    kind: 'result',
    type: 'green', icon: '📜', tag: 'Regra própria até 1981',
    title: 'Mulher estrangeira casada com português até 2 de outubro de 1981',
    desc: 'Para casamentos celebrados até 2 de outubro de 1981, inclusive, há uma regra própria: a mulher estrangeira que casou com português adquiriu a nacionalidade pelo casamento, salvo se então declarou que não a queria, e mantém esse direito mesmo divorciada ou viúva. A regra não abrange o marido estrangeiro de portuguesa. Confirme no consulado ou na conservatória os documentos pedidos.',
    docs: [
      'Certidão de casamento, com a data da celebração',
      'Dados do registo de nascimento do marido português',
      'Certidão de nascimento da requerente',
    ],
    relatedArticles: [ART.divorcio, ART.viuvez],
  },

  result_ex_conjuge_pendente: {
    kind: 'result',
    type: 'yellow', icon: '⚖️', tag: 'Tema controverso',
    title: 'O casamento terminou depois da declaração',
    desc: 'A lei exige que a declaração seja feita durante o casamento e não regula expressamente o que acontece depois. Há uma decisão favorável do Tribunal Central Administrativo Sul, de 2016, num caso de divórcio. Para o falecimento do cônjuge, o argumento é por analogia. O resultado não é garantido: o serviço pode questionar o pedido e o Ministério Público pode opor-se. Guarde a prova da data da declaração e comunique a alteração ao processo.',
    docs: [
      'Comprovativo da data em que fez a declaração',
      'Documento que comprova o divórcio ou o falecimento',
      'Referência do processo e comunicações recebidas',
    ],
    relatedArticles: [ART.divorcio, ART.viuvez, ART.seisAnos],
  },

  result_ex_conjuge_sem_via: {
    kind: 'result',
    type: 'orange', icon: '⚠️', tag: 'Verificar outra via',
    title: 'O casamento terminou antes da declaração',
    desc: 'Para casamentos posteriores a 2 de outubro de 1981, a lei exige que a declaração seja feita durante o casamento. Se já terminou, esta via deixa de estar disponível. Veja se tem ascendência portuguesa, residência legal em Portugal ou outra situação própria.',
    docs: [],
    relatedArticles: [ART.divorcio, ART.viuvez, ART.guia],
  },

  // ── RESULTADOS: RESIDÊNCIA ────────────────────────────────
  result_residencia_ok: {
    kind: 'result',
    type: 'green', icon: '🏠', tag: 'Tempo de residência cumprido',
    title: 'Naturalização por residência: conferir os outros requisitos',
    desc: 'O tempo indicado atinge o prazo da sua categoria. Confirme que cada período foi de residência legal. A lei permite somar períodos separados, dentro de um intervalo máximo de 9 anos para quem tem prazo de 7, ou de 12 anos para quem tem prazo de 10. São também exigidos conhecimentos, declaração solene, registo criminal e meios de subsistência. Referência de análise: {{prazo:naturalizacao}}.',
    docs: [
      'Títulos de residência e respetivas datas',
      'Certidão de nascimento (apostilada)',
      'Documento de identificação válido',
      'Registo criminal do país da naturalidade, da nacionalidade e dos países de residência',
      'Certificados das provas de conhecimentos e declaração solene',
      'Prova de meios de subsistência',
    ],
    relatedArticles: [ART.naturalizacao, ART.contar, ART.regulamento],
  },

  result_residencia_quase: {
    kind: 'result',
    type: 'yellow', icon: '⏳', tag: 'Falta tempo de residência',
    title: 'Naturalização: completar o prazo da sua nacionalidade',
    desc: 'O prazo é de 7 anos de residência legal para brasileiros, outros nacionais de países de língua oficial portuguesa e cidadãos da União Europeia. Para as outras nacionalidades, é de 10 anos. Se já tinha um pedido pendente em 19 de maio de 2026, aplica-se a lei anterior. Se ainda vai pedir, mantenha o título válido e guarde a prova de cada período.',
    docs: [
      'Títulos e renovações de residência, por ordem de data',
      'Certidão de nascimento',
    ],
    relatedArticles: [ART.contar, ART.naturalizacao],
  },

  result_residencia_cedo: {
    kind: 'result',
    type: 'orange', icon: '📅', tag: 'Falta tempo de residência',
    title: 'Naturalização: ainda falta tempo de residência legal',
    desc: 'O prazo geral é de 7 anos para brasileiros, outros nacionais de países de língua oficial portuguesa e cidadãos da União Europeia, e de 10 anos para as outras nacionalidades. Veja também se tem ascendência portuguesa ou é casado(a) com português(a), porque essas vias não exigem residência em Portugal.',
    docs: [],
    relatedArticles: [ART.naturalizacao, ART.guia],
  },

  // ── RESULTADOS: OUTROS ────────────────────────────────────
  result_nascido_portugal: {
    kind: 'result',
    type: 'yellow', icon: '👶', tag: 'Depende da residência dos pais',
    title: 'Nascido(a) em Portugal, com pais estrangeiros',
    desc: 'Nascer em Portugal não basta, por si só. A lei prevê a nacionalidade de origem se, no momento do nascimento, um dos pais residia legalmente em Portugal há pelo menos 5 anos e houver declaração (art. 1.º, n.º 1, al. f)). Há também regra própria quando um dos pais nasceu em Portugal e aí residia (al. e)), e uma via de naturalização para menores (art. 6.º, n.º 2). Se o nascimento foi antes de 19 de maio de 2026, confirme qual lei se aplica.',
    docs: [
      'Registo de nascimento em Portugal',
      'Títulos de residência dos pais, com as datas',
      'Documentos de identificação dos pais',
    ],
    relatedArticles: [ART.nascidos],
  },

  result_nenhum: {
    kind: 'result',
    type: 'red', icon: '🔎', tag: 'Vínculo não identificado',
    title: 'Nenhuma via identificada com estas respostas',
    desc: 'Com as respostas dadas, não aparece uma via. Se a família tem relatos de um antepassado português, procure documentos que o confirmem. Um sobrenome de origem portuguesa, sozinho, não prova a descendência.',
    docs: [],
    relatedArticles: [ART.guia, ART.genealogia],
  },
};

const NODES_RESOLVIDOS = resolverPrazosEm(NODES);
export { NODES_RESOLVIDOS as NODES };
