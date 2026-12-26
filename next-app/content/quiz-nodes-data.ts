// Árvore de decisão real do quiz de elegibilidade — extraída de src/pages/Quiz.tsx
// do repo souzalrns/viannalegal-site. Interpolações dinâmicas de PRAZOS_IRN/TAXAS_IRN
// resolvidas para valores literais reais (ver relatório M2 para detalhe).
// NOTA: heroDuration de 'netos' em serviceContent.ts tinha o mesmo padrão de
// referência a PRAZOS_IRN sem import — bug real na fonte, corrigido aqui e em vias-data.ts.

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

const NODES: Record<string, QuizNode> = {

  // ════════════════════════════════════════════════════════════
  // PERGUNTA DE ENTRADA — duas linhas
  // ════════════════════════════════════════════════════════════
  q1: {
    kind: 'question',
    category: 'Ponto de partida',
    text: 'Como você pretende obter a cidadania portuguesa?',
    hint: 'Escolha a linha que melhor descreve a sua situação. Cada uma tem um fluxo completamente diferente.',
    options: [
      { icon: '🧬', label: 'Tenho ascendência portuguesa — tenho um familiar português', next: 'q_descendencia' },
      { icon: '🏡', label: 'Não tenho ascendência — mas tenho outro vínculo com Portugal', next: 'q_outros_vinculos' },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // LINHA A — DESCENDÊNCIA
  // ════════════════════════════════════════════════════════════
  q_descendencia: {
    kind: 'question',
    category: 'Linha A — Descendência',
    text: 'Qual é o parente português mais próximo que você tem na família?',
    hint: 'Quanto mais próxima a geração, mais simples e rápido tende a ser o processo.',
    options: [
      { icon: '👨‍👩‍👧', label: 'Pai ou Mãe',               next: 'q_filho_idade' },
      { icon: '👴👵', label: 'Avô ou Avó',                next: 'q_neto_pai_vivo' },
      { icon: '🧓',   label: 'Bisavô ou Bisavó',          next: 'q_bisneto_avo_vivo' },
      { icon: '👴',   label: 'Trisavô ou geração anterior', next: 'q_trisavo_bisavo_vivo' },
    ],
  },

  // ── FILHOS ────────────────────────────────────────────────
  q_filho_idade: {
    kind: 'question',
    category: 'Descendência — Filho(a)',
    text: 'Você tem menos de 18 anos?',
    hint: 'Para menores de idade o processo é muito mais rápido — leva {{prazo:filhos-menores}}, conforme seja por inscrição ou por transcrição.',
    options: [
      { icon: '🧒', label: 'Sim, sou menor de 18 anos',  next: 'result_filho_menor' },
      { icon: '🧑', label: 'Não, já sou maior de idade', next: 'result_filho_maior' },
    ],
  },

  // ── NETOS ─────────────────────────────────────────────────
  q_neto_pai_vivo: {
    kind: 'question',
    category: 'Descendência — Neto(a)',
    text: 'O seu pai ou mãe — filho(a) direto(a) do avô/avó português(a) — ainda está vivo(a)?',
    hint: 'Se o pai/mãe estiver vivo, existe uma estratégia muito mais vantajosa do que ir diretamente como neto.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',    next: 'q_neto_opcoes' },
      { icon: '🕊️', label: 'Não, já faleceu',     next: 'q_neto_avo_vivo' },
      { icon: '🤷', label: 'Não tenho certeza',   next: 'q_neto_opcoes' },
    ],
  },

  // Tela de comparação — coração do fluxo de netos
  q_neto_opcoes: {
    kind: 'comparison',
    category: 'Descendência — Neto(a)',
    text: 'Boas notícias — você tem duas opções. Qual prefere?',
    subtitle: 'Como o seu pai ou mãe está vivo(a), existe uma estratégia muito mais vantajosa do que ir diretamente como neto(a).',
    options: [
      {
        icon: '⚡',
        label: 'Opção 1 — Direta',
        tag: 'Um processo só',
        pros: [
          '⏱️ Prazo: {{prazo:netos}}',
          'Um único processo — você pede diretamente como neto(a)',
          'Investimento menor',
        ],
        cons: [
          'Precisa comprovar vínculo com Portugal (viagens, cultura, idioma)',
          'Mais risco se a documentação de vínculo for fraca',
        ],
        next: 'q_neto_avo_vivo',
      },
      {
        icon: '🛡️',
        label: 'Opção 2 — Via ascendente (recomendada)',
        tag: 'Mais rápida e sem vínculo',
        pros: [
          '⏱️ Prazo total: {{prazo:filhos-maiores-inscricao x2}} (dois processos de filho)',
          '1.º: pai/mãe pede como filho(a) do avô/avó → {{prazo:filhos-maiores-inscricao}}',
          '2.º: você pede como filho(a) do pai/mãe → {{prazo:filhos-maiores-inscricao}}',
          'Nenhum dos dois precisa comprovar vínculo com Portugal',
          'Juridicamente mais sólido — cadeia completa',
        ],
        cons: [
          'Investimento maior (dois processos)',
          'Requer que o pai/mãe queira participar',
        ],
        next: 'result_neto_via_pai',
      },
    ],
  },

  q_neto_avo_vivo: {
    kind: 'question',
    category: 'Descendência — Neto(a)',
    text: 'O avô ou avó português(a) ainda está vivo(a)?',
    hint: 'Isso determina quais documentos são necessários para provar a descendência.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',  next: 'q_neto_doc_avo' },
      { icon: '🕊️', label: 'Não, já faleceu',   next: 'q_neto_obito' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'q_neto_doc_avo' },
    ],
  },

  q_neto_obito: {
    kind: 'question',
    category: 'Descendência — Neto(a)',
    text: 'Você consegue obter a certidão de óbito do avô ou avó?',
    hint: 'Quando o avô/avó já faleceu, essa certidão é obrigatória para fechar a cadeia de descendência.',
    options: [
      { icon: '✅', label: 'Sim, tenho ou consigo obter', next: 'q_neto_doc_avo' },
      { icon: '⚠️', label: 'Não sei onde obter',         next: 'q_neto_municipio' },
    ],
  },

  q_neto_municipio: {
    kind: 'question',
    category: 'Descendência — Neto(a)',
    text: 'Você sabe em qual região ou cidade de Portugal o avô/avó nasceu?',
    hint: 'Com essa informação é possível pesquisar nos arquivos paroquiais e conservatórias portuguesas.',
    options: [
      { icon: '📍', label: 'Sim, sei a cidade ou região', next: 'q_neto_doc_avo' },
      { icon: '❌', label: 'Não tenho essa informação',   next: 'result_neto_pesquisa' },
    ],
  },

  q_neto_doc_avo: {
    kind: 'question',
    category: 'Descendência — Neto(a)',
    text: 'Você tem acesso à certidão de nascimento do avô ou avó emitida em Portugal?',
    hint: 'Esse é o documento central do processo de neto — sem ele não é possível comprovar a ascendência.',
    options: [
      { icon: '✅', label: 'Sim, tenho ou sei como obter',              next: 'result_neto_forte' },
      { icon: '⚠️', label: 'Não tenho, mas posso pesquisar',           next: 'result_neto_fraco' },
      { icon: '❌', label: 'Não tenho e não sei por onde começar',      next: 'result_neto_pesquisa' },
    ],
  },

  // ── BISNETOS ──────────────────────────────────────────────
  q_bisneto_avo_vivo: {
    kind: 'question',
    category: 'Descendência — Bisneto(a)',
    text: 'O seu avô ou avó — filho(a) direto(a) do bisavô/bisavó português(a) — ainda está vivo(a)?',
    hint: 'Se o avô/avó estiver vivo, ele pode pedir como filho(a) de português — muito mais simples e rápido.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',  next: 'result_bisneto_avo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu',   next: 'q_bisneto_pai_vivo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'result_bisneto_avo_vivo' },
    ],
  },

  q_bisneto_pai_vivo: {
    kind: 'question',
    category: 'Descendência — Bisneto(a)',
    text: 'E o seu pai ou mãe — neto(a) do bisavô/bisavó português(a) — ainda está vivo(a)?',
    hint: 'Se o pai/mãe estiver vivo, pode pedir como neto(a) de português e depois você pede como filho(a).',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',  next: 'result_bisneto_pai_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu',   next: 'q_bisneto_sem_ascendentes' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'result_bisneto_pai_vivo' },
    ],
  },

  q_bisneto_sem_ascendentes: {
    kind: 'question',
    category: 'Descendência — Bisneto(a)',
    text: 'Avô/avó e pai/mãe já faleceram. Você reside legalmente em Portugal?',
    hint: 'A Lei 1/2026 criou uma via para bisnetos com 5 anos de residência legal em Portugal. Existe também a via de naturalização por 7 anos de residência.',
    options: [
      { icon: '🇵🇹', label: 'Sim, resido em Portugal',          next: 'q_bisneto_anos_residencia' },
      { icon: '🇧🇷', label: 'Não, moro no Brasil',              next: 'result_bisneto_sem_saida' },
      { icon: '✈️',  label: 'Estou a planear mudar para Portugal', next: 'result_bisneto_planear' },
    ],
  },

  q_bisneto_anos_residencia: {
    kind: 'question',
    category: 'Descendência — Bisneto(a)',
    text: 'Há quantos anos reside legalmente em Portugal?',
    hint: 'A via de bisnetos exige 5 anos. A naturalização por residência exige 7 anos para brasileiros.',
    options: [
      { icon: '✅', label: '7 anos ou mais',    next: 'result_bisneto_naturalizacao' },
      { icon: '⏳', label: '5 a 6 anos',        next: 'result_bisneto_art6' },
      { icon: '📅', label: 'Menos de 5 anos',  next: 'result_bisneto_aguardar' },
    ],
  },

  // ── TRISAVÔ ───────────────────────────────────────────────
  q_trisavo_bisavo_vivo: {
    kind: 'question',
    category: 'Descendência — Trisavô',
    text: 'O seu bisavô ou bisavó — filho(a) direto(a) do trisavô português — ainda está vivo(a)?',
    hint: 'Se o bisavô/bisavó estiver vivo, ele pode pedir como filho(a) de português e a cadeia segue normalmente.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',  next: 'result_trisavo_bisavo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu',   next: 'q_trisavo_avo_vivo' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'result_trisavo_bisavo_vivo' },
    ],
  },

  q_trisavo_avo_vivo: {
    kind: 'question',
    category: 'Descendência — Trisavô',
    text: 'E o seu avô ou avó — neto(a) do trisavô português — ainda está vivo(a)?',
    hint: 'O avô pode pedir como neto(a) do trisavô português — pula uma geração, o que é permitido.',
    options: [
      { icon: '😊', label: 'Sim, está vivo(a)',  next: 'result_trisavo_avo_vivo' },
      { icon: '🕊️', label: 'Não, já faleceu',   next: 'result_trisavo_sem_saida' },
      { icon: '🤷', label: 'Não tenho certeza', next: 'result_trisavo_avo_vivo' },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // LINHA B — OUTROS VÍNCULOS
  // ════════════════════════════════════════════════════════════
  q_outros_vinculos: {
    kind: 'question',
    category: 'Linha B — Outros vínculos',
    text: 'Qual é o seu vínculo com Portugal?',
    options: [
      { icon: '💍', label: 'Sou casado(a) ou em união de facto com português(a)', next: 'q_conjuge_tempo' },
      { icon: '🏡', label: 'Resido legalmente em Portugal',                        next: 'q_residencia_anos' },
      { icon: '❓', label: 'Nenhum vínculo direto',                               next: 'result_nenhum' },
    ],
  },

  // ── CÔNJUGE ───────────────────────────────────────────────
  q_conjuge_tempo: {
    kind: 'question',
    category: 'Casamento / União de facto',
    text: 'Há quanto tempo dura este casamento ou união de facto?',
    hint: 'A lei exige mais de 3 anos de casamento ou união de facto com cidadão(ã) português(a).',
    options: [
      { icon: '📅', label: 'Até 3 anos', next: 'result_conjuge_cedo' },
      { icon: '✅', label: 'Mais de 3 anos',  next: 'result_conjuge_ok' },
    ],
  },

  // ── RESIDÊNCIA ────────────────────────────────────────────
  q_residencia_anos: {
    kind: 'question',
    category: 'Naturalização por residência',
    text: 'Há quantos anos reside legalmente em Portugal?',
    hint: 'A Lei 1/2026 fixou o prazo em 7 anos para brasileiros e cidadãos da CPLP. Para outras nacionalidades são 10 anos.',
    options: [
      { icon: '✅', label: '7 anos ou mais (brasileiro/CPLP)',   next: 'result_residencia_ok' },
      { icon: '✅', label: '10 anos ou mais (outras nationalidades)', next: 'result_residencia_ok' },
      { icon: '⏳', label: 'Entre 5 e 6 anos (brasileiro/CPLP)', next: 'result_residencia_quase' },
      { icon: '📅', label: 'Menos de 5 anos',                    next: 'result_residencia_cedo' },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // RESULTADOS — LINHA A (DESCENDÊNCIA)
  // ════════════════════════════════════════════════════════════

  result_filho_menor: {
    kind: 'result',
    type: 'green', icon: '🌟', tag: 'Via mais rápida de todas!',
    title: 'Ótima notícia — filho(a) menor de português(a)',
    desc: 'Como filho(a) menor de cidadão(ã) português(a), você tem o processo mais simples e mais rápido. Prazo estimado: {{prazo:filhos-menores}} (inscrição ou transcrição). Não é preciso viajar a Portugal para pedir; confirme com o serviço o canal e se é exigida a sua presença (art. 17.º da Lei da Nacionalidade).',
    docs: [
      'Certidão de nascimento do filho (apostilada)',
      'Certidão de nascimento do pai/mãe português(a)',
      'Prova de nationalidade portuguesa do pai/mãe',
      'Certidão de casamento dos pais (se aplicável)',
    ],
    relatedArticles: [
      { slug: 'cidadania-portuguesa-para-menores-de-idade-o-que-os-pais-precisam-saber', title: 'O que os pais precisam saber sobre cidadania para menores' },
      { slug: 'filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa', title: 'Filho vs. neto: quais são as diferenças?' },
    ],
  },

  result_filho_maior: {
    kind: 'result',
    type: 'green', icon: '✅', tag: 'Alta probabilidade',
    title: 'Filho(a) maior de português(a) — direito direto',
    desc: 'Como filho(a) maior de cidadão(ã) português(a), você tem direito direto à nacionalidade. Prazo estimado: {{prazo:filhos-maiores-inscricao}} por inscrição, conforme o serviço do IRN que analisa o pedido. Não é preciso viajar a Portugal para pedir e a via de filho não exige a prova de vínculo efetivo (art. 1.º, n.º 1, al. c)); confirme com o serviço o canal e se é exigida a sua presença (art. 17.º).',
    docs: [
      'Certidão de nascimento do requerente (apostilada)',
      'Certidão de nascimento do pai/mãe português(a)',
      'Prova de nationalidade portuguesa do pai/mãe',
      'Certidão de casamento dos pais ou reconhecimento de paternidade',
      'Certidão criminal federal + estadual (apostiladas)',
    ],
    relatedArticles: [
      { slug: 'filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa', title: 'Filho vs. neto: diferenças no processo' },
      { slug: 'cidadania-portuguesa-para-quem-tem-pai-falecido', title: 'E se o pai já faleceu? Ainda tenho direito?' },
      { slug: 'tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026', title: 'Quanto tempo leva na prática em 2026' },
    ],
  },

  result_neto_via_pai: {
    kind: 'result',
    type: 'green', icon: '🛡️', tag: 'Estratégia recomendada',
    title: 'Via ascendente — dois processos de filho, sem vínculo',
    desc: 'Esta costuma ser a estratégia mais rápida quando o pai/mãe está vivo e o pedido é analisado no Arquivo Central do Porto. Em vez de você pedir como neto ({{prazo:netos}} + comprovar vínculo), o pai/mãe pede primeiro como filho(a) do avô/avó português e depois você também pede como filho(a). A referência para duas inscrições de filhos maiores é de {{prazo:filhos-maiores-inscricao x2}}, sem contar a preparação entre pedidos. Compare com a via de neto e consulte a tabela de prazos do portal para ver o quadro de referência.',
    docs: [
      'Certidão de nascimento do avô/avó em Portugal (em inteiro teor)',
      'Certidão de nascimento do pai/mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Certidão criminal de ambos (apostiladas)',
    ],
    relatedArticles: [
      { slug: 'filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa', title: 'Filho vs. neto: diferenças no processo' },
      { slug: 'checklist-completa-de-documentos-para-netos-de-portugueses', title: 'Checklist completa de documentos para netos' },
    ],
  },

  result_neto_forte: {
    kind: 'result',
    type: 'green', icon: '🇵🇹', tag: 'Boa probabilidade',
    title: 'Neto(a) direto — processo viável',
    desc: 'Com a certidão de nascimento do avô ou avó em mãos, o processo tem base documental sólida. O IRN vai avaliar o vínculo com Portugal (viagens, conhecimento da língua, ligações à comunidade portuguesa). Prazo estimado: {{prazo:netos}}.',
    docs: [
      'Certidão de nascimento do avô/avó em Portugal (em inteiro teor)',
      'Certidão de casamento do avô/avó',
      'Certidão de óbito do avô/avó (se falecido)',
      'Certidão de nascimento do pai/mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Documentos de vínculo efetivo com Portugal',
      'Certidão criminal federal + estadual (apostiladas)',
    ],
    relatedArticles: [
      { slug: 'checklist-completa-de-documentos-para-netos-de-portugueses', title: 'Checklist completa de documentos para netos' },
      { slug: 'como-acompanhar-o-andamento-do-processo-de-cidadania-portuguesa', title: 'Como acompanhar o processo passo a passo' },
      { slug: 'tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026', title: 'Prazos reais de aprovação em 2026' },
    ],
  },

  result_neto_fraco: {
    kind: 'result',
    type: 'yellow', icon: '⚠️', tag: 'Análise necessária',
    title: 'Neto(a) — precisa localizar a certidão do avô/avó primeiro',
    desc: 'Sem a certidão de nascimento do avô ou avó em mãos, é preciso localizá-la nos arquivos portugueses antes de dar entrada no processo. Na maioria dos casos o registo existe em Portugal — mas requer pesquisa especializada. Não é um bloqueio, é um passo adicional.',
    docs: [
      'Pesquisa nos arquivos distritais portugueses (pela assessoria)',
      'Certidão de nascimento do avô/avó (a ser localizada em Portugal)',
      'Certidão de nascimento do pai/mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
    ],
    relatedArticles: [
      { slug: 'cidadania-portuguesa-para-quem-tem-documentos-perdidos', title: 'Como resolver quando não tem documentos do avô' },
      { slug: 'erros-comuns-na-arvore-genealogica-para-cidadania-portuguesa', title: 'Erros comuns na árvore genealógica' },
    ],
  },

  result_neto_pesquisa: {
    kind: 'result',
    type: 'yellow', icon: '🔍', tag: 'Pesquisa necessária',
    title: 'Antes de desistir — vale fazer uma pesquisa genealógica',
    desc: 'Não saber a origem do avô não fecha o processo automaticamente. Com o nome completo do avô e uma data aproximada, profissionais especializados conseguem rastrear os documentos nos arquivos portugueses. A maioria dos imigrantes tem registos preservados em Portugal.',
    docs: [
      'Nome completo do avô/avó',
      'Qualquer documento brasileiro que o mencione (certidão de casamento, óbito, RG antigo)',
      'Período e local aproximado de chegada ao Brasil',
    ],
    relatedArticles: [
      { slug: 'cidadania-portuguesa-para-quem-tem-documentos-perdidos', title: 'Como encontrar documentos do avô quando a família não tem nada' },
      { slug: 'cidadania-portuguesa-para-descendentes-de-emigrantes', title: 'Descendentes de emigrantes: onde estão os documentos' },
    ],
  },

  // ── RESULTADOS BISNETOS ───────────────────────────────────

  result_bisneto_avo_vivo: {
    kind: 'result',
    type: 'green', icon: '✨', tag: 'Excelente — caminho claro',
    title: 'Bisavô português e avô vivo — cadeia de filhos',
    desc: 'Esta é a situação mais favorável. O avô/avó é filho(a) direto do bisavô português — pode pedir como filho(a) em {{prazo:filhos-maiores-inscricao}}. Depois o pai/mãe pede como filho(a) — mais {{prazo:filhos-maiores-inscricao}}. Por fim você pede como filho(a) — mais {{prazo:filhos-maiores-inscricao}}. Total: {{prazo:filhos-maiores-inscricao x3}} para três processos. Nenhum precisa comprovar vínculo com Portugal.',
    docs: [
      'Certidão de nascimento do bisavô/bisavó em Portugal (em inteiro teor)',
      'Certidão de nascimento do avô/avó (apostilada)',
      'Certidão de nascimento do pai/mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Certidão criminal de cada requerente (apostiladas)',
    ],
    relatedArticles: [
      { slug: 'filho-vs-neto-diferencas-no-processo-de-cidadania-portuguesa', title: 'Filho vs. neto: diferenças no processo' },
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Todas as formas de obter cidadania em 2026' },
    ],
  },

  result_bisneto_pai_vivo: {
    kind: 'result',
    type: 'green', icon: '🇵🇹', tag: 'Caminho disponível',
    title: 'Bisavô português, avô falecido, pai/mãe vivo — via de neto',
    desc: 'O avô já faleceu, mas o pai/mãe ainda está vivo e pode pedir como neto(a) do bisavô português — prazo de {{prazo:netos}} com comprovação de vínculo. Depois você pede como filho(a) — mais {{prazo:filhos-maiores-inscricao}}. As duas etapas são sucessivas e a preparação entre pedidos pode acrescentar tempo. Apenas o pai/mãe precisa comprovar vínculo com Portugal.',
    docs: [
      'Certidão de nascimento do bisavô/bisavó em Portugal (em inteiro teor)',
      'Certidão de nascimento e óbito do avô/avó (apostiladas)',
      'Certidão de nascimento do pai/mãe (apostilada)',
      'Certidão de nascimento do requerente (apostilada)',
      'Documentos de vínculo efetivo com Portugal (para o processo do pai/mãe)',
    ],
    relatedArticles: [
      { slug: 'checklist-completa-de-documentos-para-netos-de-portugueses', title: 'Checklist de documentos para netos' },
      { slug: 'tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026', title: 'Prazos reais em 2026' },
    ],
  },

  result_bisneto_naturalizacao: {
    kind: 'result',
    type: 'green', icon: '🏠', tag: 'Duas vias disponíveis',
    title: 'Bisneto com 7+ anos em Portugal — naturalização ou Art. 6.º n.º 8',
    desc: 'Com 7 ou mais anos de residência legal em Portugal, você tem duas vias disponíveis: naturalização por residência (prazo de análise: {{prazo:naturalizacao}}) e a via de bisneto do Art. 6.º n.º 8 da Lei 1/2026 (requisitos e documentos no art. 22.º-A do Regulamento, em vigor a partir de 1 de janeiro de 2027). A assessoria avalia qual é mais vantajosa no seu caso específico.',
    docs: [
      'Autorização de residência legal em Portugal (histórico de 7 anos)',
      'Certidão de nascimento do bisavô/bisavó em Portugal',
      'Certidão de nascimento do requerente (apostilada)',
      'Certidão criminal (Brasil e Portugal)',
      'Prova de meios de subsistência',
    ],
    relatedArticles: [
      { slug: 'naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026', title: 'Naturalização por residência: requisitos 2026' },
      { slug: 'atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026', title: 'O que mudou com a Lei 1/2026' },
    ],
  },

  result_bisneto_art6: {
    kind: 'result',
    type: 'green', icon: '🆕', tag: 'Via disponível — Lei 1/2026',
    title: 'Bisneto com 5 a 6 anos em Portugal — Art. 6.º n.º 8',
    desc: 'A Lei Orgânica 1/2026 criou uma via específica para bisnetos de portugueses que residam legalmente em Portugal há pelo menos 5 anos. Você cumpre esse requisito. Os documentos estão no art. 22.º-A do Regulamento da Nacionalidade (Decreto-Lei n.º 234/2026), em vigor a partir de 1 de janeiro de 2027. O pedido exige também provas de conhecimentos, declaração solene e meios de subsistência.',
    docs: [
      'Certidão de nascimento do bisavô/bisavó em Portugal (em inteiro teor)',
      'Certidão de nascimento do avô/avó e do pai/mãe',
      'Certidão de nascimento do requerente (apostilada)',
      'Prova de residência legal em Portugal (mínimo 5 anos)',
      'Autorização de residência válida',
      'Certidão criminal (Brasil e Portugal)',
    ],
    relatedArticles: [
      { slug: 'atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026', title: 'O que mudou com a Lei Orgânica 1/2026' },
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Todas as formas de obter cidadania em 2026' },
    ],
  },

  result_bisneto_aguardar: {
    kind: 'result',
    type: 'yellow', icon: '⏳', tag: 'Quase lá',
    title: 'Bisneto em Portugal — acumular o tempo de residência',
    desc: 'Você está em Portugal mas ainda não completou os 5 anos exigidos pelo Art. 6.º n.º 8 da Lei 1/2026. Use o tempo para organizar toda a documentação genealógica — quando completar o prazo, o processo começa mais rapidamente.',
    docs: [
      'Certidão de nascimento do bisavô/bisavó em Portugal (começar a pesquisar já)',
      'Comprovantes de residência legal acumulados',
    ],
    relatedArticles: [
      { slug: 'atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026', title: 'Requisitos da Lei 1/2026 para bisnetos' },
    ],
  },

  result_bisneto_sem_saida: {
    kind: 'result',
    type: 'orange', icon: '⚠️', tag: 'Situação a analisar',
    title: 'Bisavô português, avô e pai falecidos, sem residência em Portugal',
    desc: 'Com os dois ascendentes intermédios já falecidos e sem residência em Portugal, as vias diretas de descendência não estão disponíveis. A via de bisneto do Art. 6.º n.º 8 da Lei 1/2026 exige 5 anos de residência legal em Portugal, e o Regulamento em vigor a partir de 1 de janeiro de 2027 confirma essa condição. Outra via seria a naturalização por residência após mudar para Portugal (7 anos para brasileiros). Recomendamos análise jurídica individualizada para explorar todas as opções.',
    docs: [],
    relatedArticles: [
      { slug: 'atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026', title: 'O que a Lei 1/2026 prevê para bisnetos' },
      { slug: 'naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026', title: 'Naturalização por residência em Portugal' },
    ],
  },

  result_bisneto_planear: {
    kind: 'result',
    type: 'yellow', icon: '🗓️', tag: 'Planear para o futuro',
    title: 'Bisneto a planear a mudança — comece a preparar já',
    desc: 'Quando completar 5 anos de residência legal em Portugal, a via do Art. 6.º n.º 8 da Lei 1/2026 estará disponível. Enquanto isso, organize a árvore genealógica e os documentos do bisavô — são processos demorados que vale a pena iniciar agora.',
    docs: [
      'Certidão de nascimento do bisavô/bisavó em Portugal (pesquisar nos arquivos)',
      'Certidão de nascimento do avô/avó e pai/mãe (apostiladas)',
    ],
    relatedArticles: [
      { slug: 'atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026', title: 'O que mudou com a Lei 1/2026 para bisnetos' },
    ],
  },

  // ── RESULTADOS TRISAVÔ ────────────────────────────────────

  result_trisavo_bisavo_vivo: {
    kind: 'result',
    type: 'green', icon: '✨', tag: 'Caminho disponível',
    title: 'Trisavô português e bisavô vivo — cadeia de filhos',
    desc: 'O bisavô/bisavó é filho(a) direto(a) do trisavô português e pode pedir a nationalidade como filho(a) — prazo de {{prazo:filhos-maiores-inscricao}}. A partir daí a cadeia segue: avô como filho(a), pai/mãe como filho(a), você como filho(a). Cada processo leva {{prazo:filhos-maiores-inscricao}}. Nenhum precisa comprovar vínculo com Portugal.',
    docs: [
      'Certidão de nascimento do trisavô/trisavó em Portugal (em inteiro teor)',
      'Documentos de cada geração intermédia (apostilados)',
    ],
    relatedArticles: [
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Todas as formas de obter cidadania em 2026' },
    ],
  },

  result_trisavo_avo_vivo: {
    kind: 'result',
    type: 'yellow', icon: '⚠️', tag: 'Possível — com vínculo',
    title: 'Trisavô português, bisavô falecido, avô vivo — via de neto',
    desc: 'O bisavô já faleceu, mas o avô/avó pode pedir como neto(a) do trisavô português — prazo de {{prazo:netos}} com comprovação de vínculo. A partir daí a cadeia segue como filho(a): pai/mãe ({{prazo:filhos-maiores-inscricao}}), você ({{prazo:filhos-maiores-inscricao}}). O avô/avó é o ponto crítico — precisa comprovar o vínculo com Portugal.',
    docs: [
      'Certidão de nascimento do trisavô/trisavó em Portugal',
      'Certidão de nascimento e óbito do bisavô/bisavó',
      'Documentos de vínculo efetivo com Portugal (para o processo do avô/avó)',
    ],
    relatedArticles: [
      { slug: 'checklist-completa-de-documentos-para-netos-de-portugueses', title: 'Checklist de documentos para netos' },
    ],
  },

  result_trisavo_sem_saida: {
    kind: 'result',
    type: 'red', icon: '❌', tag: 'Via não disponível pela descendência',
    title: 'Trisavô português, bisavô e avô falecidos — sem via por descendência',
    desc: 'Com bisavô e avô já falecidos, não há ascendente vivo que possa iniciar a cadeia de processos pela via de descendência. A única via disponível atualmente é a naturalização por residência legal em Portugal (7 anos para brasileiros). Recomendamos análise jurídica para confirmar se existe alguma outra possibilidade específica do seu caso.',
    docs: [],
    relatedArticles: [
      { slug: 'naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026', title: 'Naturalização por residência em Portugal' },
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Todas as formas de obter cidadania em 2026' },
    ],
  },

  // ════════════════════════════════════════════════════════════
  // RESULTADOS — LINHA B (OUTROS VÍNCULOS)
  // ════════════════════════════════════════════════════════════

  result_conjuge_ok: {
    kind: 'result',
    type: 'green', icon: '💍', tag: 'Via possível',
    title: 'Casamento ou união de facto com português(a)',
    desc: 'A duração indicada cumpre o requisito de mais de três anos. A declaração deve ser feita enquanto o casamento subsiste ou a união de facto se mantém. Confirme a prova da relação e as restantes condições. A referência da fila é {{prazo:casamento}} para casamento e {{prazo:uniao-de-facto}} para união de facto.',
    docs: [
      'Se casado(a): assento português de casamento ou dados do registo',
      'Se em união de facto: decisão judicial de reconhecimento e declaração de manutenção',
      'Certidão de nascimento do requerente, com legalização aplicável',
      'Dados do assento de nascimento da pessoa portuguesa',
      'Comprovativo de nacionalidade e registos criminais aplicáveis',
    ],
    relatedArticles: [
      { slug: 'cidadania-portuguesa-por-casamento-ou-uniao-de-facto', title: 'Nacionalidade por casamento ou união de facto' },
      { slug: 'documentos-nacionalidade-portuguesa-por-casamento', title: 'Documentos para a nacionalidade por casamento' },
    ],
  },

  result_conjuge_cedo: {
    kind: 'result',
    type: 'orange', icon: '⏳', tag: 'Ainda não elegível',
    title: 'Casamento ou união de facto — falta ultrapassar três anos',
    desc: 'A lei exige mais de três anos à data da declaração. Confira a data da celebração ou o período da convivência e identifique o documento que prova a relação.',
    docs: [
      'Casamento: confirme se já existe assento português',
      'União de facto: confira como obter o reconhecimento judicial',
    ],
    relatedArticles: [
      { slug: 'como-contar-tres-anos-casamento-nacionalidade-portuguesa', title: 'Como contar e provar o tempo de casamento' },
      { slug: 'reconhecimento-judicial-uniao-de-facto-nacionalidade', title: 'Como preparar o reconhecimento da união de facto' },
    ],
  },

  result_residencia_ok: {
    kind: 'result',
    type: 'green', icon: '🏠', tag: 'Elegível',
    title: 'Naturalização — prazo cumprido!',
    desc: 'Você atingiu o prazo mínimo de residência legal em Portugal exigido pela Lei 1/2026. Prazo de análise após protocolar: {{prazo:naturalizacao}}.',
    docs: [
      'Autorização de residência (histórico completo)',
      'Certidão de nascimento (apostilada)',
      'Comprovantes de residência contínua',
      'Certidão criminal (Brasil e Portugal)',
      'Prova de meios de subsistência',
    ],
    relatedArticles: [
      { slug: 'naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026', title: 'Naturalização por residência: requisitos 2026' },
      { slug: 'cidadania-portuguesa-para-cidadaos-da-cplp', title: 'Cidadania para cidadãos da CPLP' },
    ],
  },

  result_residencia_quase: {
    kind: 'result',
    type: 'yellow', icon: '⏳', tag: 'Quase lá',
    title: 'Naturalização — falta pouco para o prazo',
    desc: 'Para brasileiros e cidadãos da CPLP o prazo é de 7 anos de residência legal (Lei 1/2026). Você está perto — use o tempo para organizar toda a documentação para protocolar logo que completar o prazo.',
    docs: [
      'Continuar acumulando comprovantes de residência legal',
      'Certidão de nascimento (apostilada — preparar já)',
      'Certidão criminal',
    ],
    relatedArticles: [
      { slug: 'naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026', title: 'O que exige a Lei 1/2026 para naturalização' },
    ],
  },

  result_residencia_cedo: {
    kind: 'result',
    type: 'orange', icon: '📅', tag: 'Ainda falta tempo',
    title: 'Naturalização — ainda precisa acumular tempo',
    desc: 'Para brasileiros o prazo mínimo é 7 anos de residência legal em Portugal. Verifique se tem também ascendência portuguesa — pode haver uma via por descendência muito mais rápida disponível para o seu caso.',
    docs: [],
    relatedArticles: [
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Explore todas as formas de obter cidadania' },
    ],
  },

  result_nenhum: {
    kind: 'result',
    type: 'red', icon: '🔎', tag: 'Vínculo não identificado',
    title: 'Não encontramos um caminho direto — mas vale investigar',
    desc: 'Às vezes as famílias têm origens portuguesas que não estão documentadas ou foram esquecidas ao longo das gerações. Antes de concluir que não há caminho, vale fazer uma pesquisa genealógica básica — especialmente se há algum sobrenome de origem portuguesa na família.',
    docs: [],
    relatedArticles: [
      { slug: 'guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026', title: 'Todas as formas de obter cidadania portuguesa em 2026' },
      { slug: 'cidadania-portuguesa-para-descendentes-de-emigrantes', title: 'Como pesquisar origens portuguesas na família' },
    ],
  },
};

const NODES_RESOLVIDOS = resolverPrazosEm(NODES);
export { NODES_RESOLVIDOS as NODES };
