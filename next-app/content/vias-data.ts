// Conteúdo das 7 páginas de serviço. Lido por inteiro e revisto pela lei em 29/12/2026
// (docs/conferencia/LEITURA-PAGINAS-FIXAS.txt). Prazos: só pelos marcadores de prazos-data.ts.

import { resolverPrazosEm } from './prazos-data';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDocument {
  item: string;
  note?: string;
}

export interface TimelineStage {
  stage: string;
  duration: string;
}

export interface ServiceContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumbLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDuration: string;
  heroDurationNote?: string;
  intro: string[];
  whoQualifiesIntro: string;
  whoQualifies: string[];
  documentsNeeded: ServiceDocument[];
  timeline: TimelineStage[];
  commonMistakes: string[];
  faqs: ServiceFaq[];
  relatedServices: string[];
  /** Opcionais (páginas reescritas pela lei): data, texto de lei copiado de docs/fontes e fontes com link. */
  atualizadoEm?: string;
  leiTexto?: { titulo: string; citacao: string }[];
  fontes?: { label: string; url: string }[];
}

const NOTA_PRAZOS =
  '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido.';

// Reutilizados em várias páginas.
const DOC_PROCURACAO: ServiceDocument = {
  item: 'Procuração, se houver advogado ou solicitador',
  note: 'Assinada à mão. Passada a advogado ou solicitador, não exige reconhecimento de firma. O IRN não aceita assinatura pelo gov.br nem por certificado ICP-Brasil.',
};
const FONTE_LEI = { label: 'Lei da Nacionalidade, na redação da Lei Orgânica n.º 1/2026', url: 'https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975' };
const FONTE_DL234 = { label: 'Decreto-Lei n.º 234/2026 (Regulamento da Nacionalidade, em vigor a partir de 1 de janeiro de 2027)', url: 'https://diariodarepublica.pt/dr/detalhe/decreto-lei/234-2026-1206154012' };
const FONTE_CUSTOS = { label: 'IRN, Custos dos serviços', url: 'https://irn.justica.gov.pt/Custos-dos-servicos' };
const REVISTO = '29/12/2026';

const servicesContentRaw: Record<string, ServiceContent> = {
  netos: {
    slug: 'netos',
    metaTitle: 'Cidadania Portuguesa para Netos: Requisitos e Prazos',
    metaDescription:
      'Cidadania portuguesa para netos: ligação efetiva, documentos, taxa e prazos do IRN ({{prazo:netos}}, quadros de out/2026).',
    breadcrumbLabel: 'Cidadania para Netos',
    heroTitle: 'Cidadania Portuguesa para Netos',
    heroSubtitle:
      'O neto de português ou portuguesa de origem pode pedir a nacionalidade sem morar em Portugal. Veja o que a lei exige depois da Lei Orgânica n.º 1/2026 e quais documentos ligam as três gerações.',
    heroDuration: '{{prazo:netos}}*',
    heroDurationNote: NOTA_PRAZOS,
    intro: [
      'A lei reconhece a nacionalidade de origem a quem tem um avô ou uma avó de nacionalidade portuguesa originária que não a tenha perdido, declare que quer ser português e tenha laços de efetiva ligação à comunidade nacional (art. 1.º, n.º 1, al. d)).',
      'Desde 19 de maio de 2026, o neto tem também de cumprir as alíneas c) a h) do n.º 1 do art. 6.º: conhecimentos sobre a língua, a cultura e a organização do Estado, declaração de adesão aos princípios democráticos, ausência das condenações previstas na lei e requisitos de segurança. A língua presume-se para brasileiros. A residência em Portugal e os meios de subsistência não fazem parte desta lista.',
      'A partir de 1 de janeiro de 2027, os conhecimentos provam-se com certificados de aprovação em provas, e a declaração é escrita e lida de viva-voz perante o serviço. O regulamento das provas depende de portaria, que ainda não está disponível.',
    ],
    whoQualifiesIntro: 'O neto pode pedir a nacionalidade portuguesa quando:',
    whoQualifies: [
      'O avô ou a avó tem nacionalidade portuguesa de origem e não a perdeu. Quem se tornou português por casamento ou residência não abre esta via. O falecimento do avô ou da avó não a exclui.',
      'As certidões ligam as três gerações: avô ou avó, pai ou mãe, e quem pede. O pai ou a mãe não precisa de pedir a nacionalidade primeiro.',
      'Declara que quer ser português e tem ligação efetiva à comunidade nacional, com os conhecimentos e a declaração que a lei pede.',
      'Não foi condenado, com decisão definitiva, a pena de prisão efetiva superior a 3 anos pelos crimes que a lei indica, nem está nas situações de segurança e de medidas restritivas previstas nas alíneas g) e h).',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento do avô ou da avó', note: 'Pode ser dispensada se o nascimento estiver registado em Portugal e forem indicados a conservatória, o ano e o número do registo.' },
      { item: 'Certidão de nascimento do pai ou da mãe', note: 'É a peça que liga as gerações. Se for brasileira, com Apostila de Haia.' },
      { item: 'Certidão de nascimento de quem pede', note: 'Em princípio, cópia integral emitida por fotocópia do livro, com Apostila de Haia.' },
      { item: 'Documento de identificação válido', note: 'Legível e com o nome atual.' },
      { item: 'Registo criminal', note: 'Do país da naturalidade, da nacionalidade e dos países de residência a partir dos 16 anos.' },
      { item: 'Provas de conhecimentos e declaração solene', note: 'A partir de 1 de janeiro de 2027 (art. 10.º-A do Regulamento). As provas dependem de portaria.' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Conferência da linha familiar e da nacionalidade do avô ou da avó', duration: 'Varia conforme o caso' },
      { stage: 'Localização e preparação das certidões', duration: 'Varia conforme o caso' },
      { stage: 'Apresentação do pedido', duration: 'Varia conforme o caso' },
      { stage: 'Análise pelo IRN (Instituto dos Registos e do Notariado)', duration: '{{prazo:netos}}' },
      { stage: 'Registo da nacionalidade e pedido do Cartão de Cidadão e do passaporte', duration: 'Varia conforme o caso' },
    ],
    commonMistakes: [
      'Presumir que qualquer avô com documento português serve: a lei exige nacionalidade de origem que não tenha sido perdida.',
      'Pagar por cursos, testes ou certificados antes de saber quem os pode emitir e se são os que a lei pede.',
      'Reunir fotografias e bilhetes de viagem como prova principal: a lei não traz uma lista de provas informais de ligação. Confira primeiro as alíneas c) a h).',
      'Apostilar as certidões antes de conferir se os nomes e as datas batem certo entre as três gerações.',
    ],
    faqs: [
      {
        question: 'Meu avô nunca registrou nada em Portugal depois que emigrou. Ainda tenho direito?',
        answer:
          'A lei não exige que o avô tenha pedido documentos portugueses em vida. Exige que tenha nacionalidade portuguesa de origem e que não a tenha perdido. O primeiro passo é localizar o registo de nascimento ou de batismo em Portugal. Se ele se naturalizou brasileiro, veja <a href="/blog/cidadania-portuguesa-para-quem-tem-avo-que-perdeu-a-nacionalidade">o que muda quando há perda da nacionalidade</a>.',
      },
      {
        question: 'Preciso fazer prova de português?',
        answer:
          'O conhecimento da língua presume-se para brasileiros e outros nacionais de países de língua oficial portuguesa, salvo falta manifesta de domínio. A presunção é só da língua. A cultura, a história, os símbolos nacionais e os direitos e deveres têm prova própria. Veja <a href="/blog/vinculo-efetivo-como-comprovar">o que a lei pede ao neto</a>.',
      },
      {
        question: 'Posso pedir sem nunca ter visitado Portugal?',
        answer:
          'Sim. A lei não exige viagens nem residência em Portugal para o pedido de neto. O que conta são os requisitos escritos nas alíneas c) a h) do n.º 1 do art. 6.º.',
      },
      {
        question: 'Quanto custa a taxa oficial?',
        answer:
          'A atribuição referente a maior tem taxa de €175. Para menores, o pedido é gratuito. Certidões, apostilas e honorários são despesas separadas. Veja <a href="/quanto-custa">quanto custa</a>.',
      },
    ],
    relatedServices: ['filhos-maiores', 'filhos-menores', 'bisnetos'],
    atualizadoEm: REVISTO,
    fontes: [FONTE_LEI, FONTE_DL234, { label: 'Portal da Justiça, neto de um português', url: 'https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/E-neto-de-um-portugues' }, FONTE_CUSTOS],
  },

  'filhos-menores': {
    slug: 'filhos-menores',
    metaTitle: 'Cidadania Portuguesa para Filhos Menores',
    metaDescription:
      'Filhos menores de portugueses: documentos, prazos do IRN ({{prazo:filhos-menores}}, conforme inscrição ou transcrição) e como dar entrada no pedido.',
    breadcrumbLabel: 'Cidadania para Filhos Menores',
    heroTitle: 'Cidadania Portuguesa para Filhos Menores',
    heroSubtitle:
      'O filho menor de pai ou mãe portuguesa pode ter a nacionalidade reconhecida sem prova de ligação a Portugal. O pedido é feito pelos representantes legais.',
    heroDuration: '{{prazo:filhos-menores}}*',
    heroDurationNote: NOTA_PRAZOS + ' Inscrição: {{prazo:filhos-menores-inscricao}}; transcrição: {{prazo:filhos-menores-transcricao}}.',
    intro: [
      'São portugueses de origem os filhos de mãe portuguesa ou de pai português nascidos no estrangeiro, se tiverem o nascimento inscrito no registo civil português ou se declararem que querem ser portugueses (art. 1.º, n.º 1, al. c)). Esta via não exige prova de ligação efetiva, ao contrário da via de netos.',
      'Há uma pergunta que muda a via: o pai ou a mãe já era português quando o filho nasceu, ou é português de origem? Se sim, verifica-se a atribuição, com efeitos desde o nascimento. Se o progenitor só adquiriu a nacionalidade depois, por casamento ou residência, a via é a do art. 2.º: aquisição por declaração, enquanto o filho é menor ou incapaz.',
      'O pedido de atribuição e o registo referentes a menor são gratuitos. As certidões e as apostilas são despesas separadas.',
    ],
    whoQualifiesIntro: 'O filho menor pode pedir quando:',
    whoQualifies: [
      'O pai ou a mãe é português de origem, ou já era português quando o filho nasceu (atribuição, art. 1.º).',
      'Ou o pai ou a mãe adquiriu a nacionalidade depois do nascimento e o filho ainda é menor ou incapaz (aquisição, art. 2.º). Neste caso, o Ministério Público pode opor-se nas situações do art. 9.º.',
      'A filiação está estabelecida no registo de nascimento.',
      'O pedido é assinado pelos representantes legais do menor.',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento do menor', note: 'Em princípio, cópia integral emitida por fotocópia do livro, com Apostila de Haia. A certidão brasileira não precisa de tradução.' },
      { item: 'Certidão de nascimento portuguesa do pai ou da mãe', note: 'Pode ser dispensada se forem indicados a conservatória, o ano e o número do registo.' },
      { item: 'Documento de identificação do menor', note: 'A partir dos 14 anos.' },
      { item: 'Identificação dos representantes legais', note: 'Se os pais vivem separados, verifique quem exerce a representação e tenha à mão a decisão ou o acordo.' },
      { item: 'Certidão de casamento dos pais', note: 'Quando explica uma mudança de nome ou ajuda a provar a filiação.' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Conferência da filiação e da nacionalidade do progenitor', duration: 'Varia conforme o caso' },
      { stage: 'Certidões e apostilas', duration: 'Varia conforme o caso' },
      { stage: 'Apresentação do pedido', duration: 'Varia conforme o caso' },
      { stage: 'Análise e registo pelo IRN', duration: '{{prazo:filhos-menores-inscricao}} (inscrição) / {{prazo:filhos-menores-transcricao}} (transcrição)' },
    ],
    commonMistakes: [
      'Não verificar se o progenitor é português de origem ou se adquiriu a nacionalidade: a resposta muda a via do filho.',
      'Deixar passar os 18 anos quando a via é a do art. 2.º, que é só para filhos menores ou incapazes.',
      'Enviar a certidão com o nome do progenitor diferente do registo português, sem o documento que explica a diferença.',
      'Apostilar uma certidão que ainda precisa de correção ou averbamento.',
    ],
    faqs: [
      {
        question: 'Meu filho nasceu no Brasil. Isso afeta o direito à cidadania portuguesa?',
        answer:
          'Não. A lei prevê expressamente os filhos de portugueses nascidos no estrangeiro. É preciso inscrever o nascimento no registo civil português ou declarar que quer ser português.',
      },
      {
        question: 'Os dois pais precisam ser portugueses?',
        answer:
          'Não, basta um. Se esse progenitor adquiriu a nacionalidade depois do nascimento do filho, a via é a aquisição do art. 2.º, enquanto o filho for menor. Veja <a href="/blog/transmitir-nacionalidade-portuguesa-aos-filhos">como a nacionalidade passa aos filhos</a>.',
      },
      {
        question: 'O processo muda se o filho completar 18 anos durante a tramitação?',
        answer:
          'Na atribuição, a via não tem limite de idade: o pedido continua, e o filho atualiza a identificação e pode ter de confirmar a declaração em nome próprio. Na aquisição do art. 2.º, a declaração deve ser feita enquanto é menor. Guarde a prova da data.',
      },
      {
        question: 'O consulado aceita procuração?',
        answer:
          'Não. A partir de 1 de janeiro de 2027, o consulado não admite procurador nas declarações de nacionalidade. Pelo menor, comparece o representante legal. Fora do consulado, o pedido pode ser apresentado por advogado ou solicitador.',
      },
    ],
    relatedServices: ['filhos-maiores', 'netos'],
    atualizadoEm: REVISTO,
    fontes: [FONTE_LEI, FONTE_DL234, { label: 'Portal da Justiça, filho de português nascido no estrangeiro', url: 'https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/Nasceu-no-estrangeiro-e-e-filho-de-um-portugues' }, FONTE_CUSTOS],
  },

  'filhos-maiores': {
    slug: 'filhos-maiores',
    metaTitle: 'Cidadania Portuguesa para Filhos Maiores de Idade',
    metaDescription:
      'Filhos maiores de portugueses: requisitos, documentos e prazos do IRN ({{prazo:filhos-maiores-inscricao}} por inscrição, conforme o serviço).',
    breadcrumbLabel: 'Cidadania para Filhos Maiores',
    heroTitle: 'Cidadania Portuguesa para Filhos Maiores de Idade',
    heroSubtitle:
      'É adulto e o seu pai ou a sua mãe é português? A idade não retira esta via. O que importa é quando a filiação foi estabelecida e como o progenitor se tornou português.',
    heroDuration: '{{prazo:filhos-maiores-inscricao}}*',
    heroDurationNote: NOTA_PRAZOS + ' Inscrição: {{prazo:filhos-maiores-inscricao}}; transcrição: {{prazo:filhos-maiores-transcricao}}.',
    intro: [
      'O filho adulto de português nascido no estrangeiro segue a mesma regra do filho menor: a nacionalidade é de origem, com a inscrição do nascimento no registo civil português ou a declaração de que quer ser português (art. 1.º, n.º 1, al. c)). Não há limite de idade.',
      'Esta via não exige prova de ligação efetiva, prova de língua nem residência em Portugal. Esses requisitos pertencem a outras vias.',
      'Dois pontos merecem atenção. Em regra, só a filiação estabelecida durante a menoridade produz efeitos na nacionalidade (art. 14.º). E, se o progenitor adquiriu a nacionalidade por casamento ou residência depois de você nascer, a via de filho adulto pode não se aplicar.',
    ],
    whoQualifiesIntro: 'O filho maior de idade pode pedir quando:',
    whoQualifies: [
      'O pai ou a mãe é português de origem, mesmo que já tenha falecido, ou já era português quando o filho nasceu.',
      'A filiação foi estabelecida durante a menoridade. Se foi estabelecida na maioridade, por decisão judicial, há um prazo de três anos após a decisão se tornar definitiva (art. 14.º, n.os 2 e 3).',
      'Os registos permitem identificar as mesmas pessoas: o nome do progenitor na certidão brasileira corresponde ao registo português, ou há documento que explica a diferença.',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento do requerente', note: 'Em princípio, cópia integral emitida por fotocópia do livro, com Apostila de Haia.' },
      { item: 'Certidão de nascimento portuguesa do pai ou da mãe', note: 'Pode ser dispensada se forem indicados a conservatória, o ano e o número do registo.' },
      { item: 'Documento de identificação do requerente', note: 'Legível e com o nome atual.' },
      { item: 'Certidão de casamento dos pais', note: 'Quando explica uma mudança de nome ou ajuda a provar a filiação.' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Conferência da filiação e da nacionalidade do progenitor', duration: 'Varia conforme o caso' },
      { stage: 'Certidões e apostilas', duration: 'Varia conforme o caso' },
      { stage: 'Apresentação do pedido', duration: 'Varia conforme o caso' },
      { stage: 'Análise e registo pelo IRN', duration: '{{prazo:filhos-maiores-inscricao}} (inscrição) / {{prazo:filhos-maiores-transcricao}} (transcrição)' },
    ],
    commonMistakes: [
      'Pensar que o direito termina aos 18 anos: na via de filho de português, não há limite de idade.',
      'Não verificar se o progenitor é português de origem ou se adquiriu a nacionalidade depois do nascimento do filho.',
      'Ignorar a data em que a filiação foi estabelecida, sobretudo quando houve reconhecimento na vida adulta.',
      'Reunir provas de ligação a Portugal que esta via não pede.',
    ],
    faqs: [
      {
        question: 'Tenho 40 anos e meu pai nunca formalizou a cidadania dele. Ainda dá tempo?',
        answer:
          'A idade não é obstáculo. Se o seu pai nasceu em Portugal e é português de origem, comece pelo registo de nascimento dele. Se o português era o seu avô, o seu pai pode pedir como filho e você pede depois, ou você pode verificar a <a href="/cidadania-portuguesa/netos">via de neto</a>.',
      },
      {
        question: 'Meu pai já faleceu. Posso pedir?',
        answer:
          'Sim. A lei não exige que o progenitor esteja vivo. Exige que a filiação esteja estabelecida e que ele tivesse nacionalidade portuguesa. Veja <a href="/blog/cidadania-portuguesa-para-quem-tem-pai-falecido">como preparar o pedido quando o ascendente faleceu</a>.',
      },
      {
        question: 'O processo de filho maior é mais caro que o de menor de idade?',
        answer:
          'A taxa oficial é diferente: €175 para maiores e gratuita para menores. Certidões, apostilas e honorários dependem de cada caso. Veja <a href="/quanto-custa">quanto custa</a>.',
      },
      {
        question: 'Posso incluir meus próprios filhos no mesmo processo?',
        answer:
          'Não. Cada pessoa tem o seu pedido. Como a nacionalidade reconhecida nesta via é de origem e produz efeitos desde o nascimento, os seus filhos podem depois verificar a via de filho, sejam menores ou maiores.',
      },
    ],
    relatedServices: ['filhos-menores', 'netos'],
    atualizadoEm: REVISTO,
    fontes: [FONTE_LEI, { label: 'Portal da Justiça, filho de português nascido no estrangeiro', url: 'https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/Nasceu-no-estrangeiro-e-e-filho-de-um-portugues' }, FONTE_CUSTOS],
  },

  conjuges: {
    slug: 'conjuges',
    metaTitle: 'Cidadania Portuguesa por Casamento ou União de Facto',
    metaDescription:
      'Casado ou em união de facto com português(a) há mais de 3 anos: requisitos, documentos e prazos do IRN (casamento {{prazo:casamento}}; união de facto {{prazo:uniao-de-facto}}).',
    breadcrumbLabel: 'Cidadania por Casamento',
    heroTitle: 'Cidadania Portuguesa por Casamento ou União Estável',
    heroSubtitle:
      'Quem é casado ou vive em união de facto há mais de 3 anos com português ou portuguesa pode pedir a nacionalidade por declaração, sem morar em Portugal.',
    heroDuration: '{{prazo:casamento}}*',
    heroDurationNote: NOTA_PRAZOS + ' Casamento: {{prazo:casamento}}. União de facto: {{prazo:uniao-de-facto}}.',
    intro: [
      'O estrangeiro casado há mais de três anos com nacional português pode adquirir a nacionalidade por declaração feita durante o casamento (art. 3.º, n.º 1). A união de facto, que corresponde à união estável no Brasil, também abre esta via, mas depende de decisão judicial que a reconheça (n.º 3).',
      'A transcrição e o pedido de nacionalidade são etapas diferentes. A transcrição regista em Portugal o casamento celebrado no Brasil. A partir de 1 de janeiro de 2027, o casamento tem de já estar no registo civil português na data da declaração.',
      'Esta via é uma aquisição, com efeitos a partir do registo. O Ministério Público pode opor-se no prazo de dois anos a contar do registo, por exemplo por falta de ligação efetiva à comunidade nacional. Essa oposição fica limitada quando a relação tem mais de seis anos ou há filhos comuns portugueses.',
    ],
    whoQualifiesIntro: 'Você pode pedir a nacionalidade pelo casamento ou pela união de facto se:',
    whoQualifies: [
      'É casado(a) há mais de 3 anos com português(a), ou vive em união de facto há mais de 3 anos, reconhecida por decisão judicial.',
      'O casamento já está registado em Portugal. Se foi celebrado no Brasil, a transcrição vem antes do pedido.',
      'Está casado(a) ou em união de facto na data em que faz a declaração. Se o casamento foi até 2 de outubro de 1981, a mulher estrangeira casada com português tem regra própria e mantém o direito mesmo divorciada ou viúva.',
      'Não está em nenhuma das situações das alíneas f) a h) do n.º 1 do art. 6.º: condenações nas condições da lei, segurança e medidas restritivas.',
    ],
    documentsNeeded: [
      { item: 'Casamento: assento português', note: 'Certidão portuguesa ou indicação da conservatória, do ano e do número do registo.' },
      { item: 'União de facto: decisão judicial', note: 'A partir de 1 de janeiro de 2027, de tribunal português competente e já definitiva. Uma sentença brasileira pode precisar de revisão em Portugal.' },
      { item: 'Dados do registo de nascimento do cônjuge português', note: 'Conservatória, ano e número, ou certidão.' },
      { item: 'Certidão de nascimento de quem pede', note: 'Cópia integral quando possível, com Apostila de Haia.' },
      { item: 'Comprovativo de nacionalidade e documento de identificação', note: 'De quem faz a declaração.' },
      { item: 'Registo criminal', note: 'Do país da naturalidade, da nacionalidade e dos países de residência a partir dos 16 anos.' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Conferência do tempo de casamento ou de união', duration: 'Varia conforme o caso' },
      { stage: 'Transcrição do casamento, se ainda não foi feita', duration: '{{prazo:transcricao-casamento}}' },
      { stage: 'Preparação e apresentação da declaração', duration: 'Varia conforme o caso' },
      { stage: 'Análise pelo IRN', duration: '{{prazo:casamento}} (casamento) e {{prazo:uniao-de-facto}} (união de facto)' },
    ],
    commonMistakes: [
      'Pedir a nacionalidade antes de o casamento estar registado em Portugal.',
      'Apresentar só a escritura de união estável: a lei exige decisão judicial de reconhecimento.',
      'Adiar a declaração quando há divórcio em curso: a lei exige que seja feita durante o casamento.',
      'Ignorar a oposição: com menos de seis anos de relação e sem filhos comuns portugueses, prepare também os elementos de ligação à comunidade nacional.',
    ],
    faqs: [
      {
        question: 'Casamento e união estável têm o mesmo tratamento legal para esse fim?',
        answer:
          'O tempo exigido é o mesmo: mais de três anos. A prova é diferente. O casamento prova-se pelo registo português. A união de facto exige decisão judicial de reconhecimento e tem de se manter na data da declaração.',
      },
      {
        question: 'Preciso fazer a transcrição de casamento mesmo morando no Brasil?',
        answer:
          'Sim. A partir de 1 de janeiro de 2027, o casamento tem de já estar registado em Portugal quando faz a declaração. Veja <a href="/blog/como-transcrever-casamento-brasileiro-em-portugal">como transcrever o casamento brasileiro</a>.',
      },
      {
        question: 'E se eu me divorciar durante o processo?',
        answer:
          'A lei exige que a declaração seja feita durante o casamento e não regula expressamente o divórcio posterior. Há uma decisão judicial favorável, de 2016, mas o tema é controverso: o serviço pode questionar o pedido e o Ministério Público pode opor-se. Veja <a href="/blog/divorcio-durante-pedido-nacionalidade-portuguesa">divórcio durante o pedido</a> e <a href="/blog/falecimento-conjuge-durante-nacionalidade-portuguesa">falecimento do cônjuge</a>.',
      },
      {
        question: 'E se eu me divorciar depois de já ter a nacionalidade registada?',
        answer:
          'A Lei da Nacionalidade não prevê a perda por divórcio: perde a nacionalidade quem, tendo outra, declare que não quer ser português (art. 8.º). O prazo de oposição do Ministério Público é de dois anos a contar do registo.',
      },
    ],
    relatedServices: ['transcricao-casamento', 'residencia'],
    atualizadoEm: REVISTO,
    fontes: [FONTE_LEI, FONTE_DL234, { label: 'Portal da Justiça, casado ou em união de facto com um português', url: 'https://justica.gov.pt/Como-obter-nacionalidade-portuguesa/E-casado-ou-vive-em-uniao-de-facto-com-um-portugues-ha-mais-de-3-anos' }, { label: 'TCA Sul, proc. 13069/16, de 7 de abril de 2016', url: 'https://www.dgsi.pt/jtca.nsf/-/F052A38BF81DD5F880257F9C0047288D' }, { label: 'Consulado-Geral de Portugal em Valência, casamento até 02/10/1981', url: 'https://valencia.consuladoportugal.mne.gov.pt/images/aquisicao_nacionalidade_portuguesa_pelo_casamento_-_ate_02-10-1981.pdf' }],
  },

  residencia: {
    slug: 'residencia',
    metaTitle: 'Nacionalidade Portuguesa por Residência',
    metaDescription:
      'Naturalização por residência legal em Portugal: 7 anos para brasileiros, requisitos, documentos e prazos de análise do IRN ({{prazo:naturalizacao}}).',
    breadcrumbLabel: 'Nacionalidade por Residência',
    heroTitle: 'Nacionalidade Portuguesa por Residência (Naturalização)',
    heroSubtitle:
      'Quem reside legalmente em Portugal pode pedir a nacionalidade depois de 7 ou 10 anos, conforme a nacionalidade que tem. O tempo é uma das condições, não a única.',
    heroDuration: '{{prazo:naturalizacao}}*',
    heroDurationNote: NOTA_PRAZOS,
    intro: [
      'O prazo é de sete anos de residência legal para nacionais de países de língua oficial portuguesa, como o Brasil, e para cidadãos da União Europeia. Para as outras nacionalidades, é de dez anos (art. 6.º, n.º 1, al. b)).',
      'A lei permite somar períodos de residência legal seguidos ou separados. Quem tem prazo de sete anos soma os períodos dentro de um intervalo máximo de nove anos. Quem tem prazo de dez, dentro de doze (art. 15.º, n.º 3).',
      'Aos procedimentos pendentes em 19 de maio de 2026 aplica-se a lei anterior, com cinco anos de residência legal na via geral. Os pedidos posteriores seguem a lei nova, mesmo que os cinco anos já estivessem completos.',
    ],
    whoQualifiesIntro: 'Você pode pedir a naturalização por residência se:',
    whoQualifies: [
      'É maior de idade segundo a lei portuguesa.',
      'Reside legalmente em Portugal há pelo menos 7 anos (países de língua oficial portuguesa e União Europeia) ou 10 anos (outras nacionalidades).',
      'Conhece a língua e a cultura portuguesas, a história e os símbolos nacionais, os direitos e deveres fundamentais e a organização política do Estado. A língua presume-se para brasileiros.',
      'Declara solenemente a adesão aos princípios do Estado de direito democrático.',
      'Não está nas situações das alíneas f) a h): condenação definitiva a prisão efetiva superior a 3 anos pelos crimes que a lei indica, ameaça à segurança ou medidas restritivas.',
      'Tem capacidade para assegurar a sua subsistência.',
    ],
    documentsNeeded: [
      { item: 'Títulos de residência e respetivas datas', note: 'Guarde os títulos e as renovações por ordem. O tempo de residência é confirmado junto da AIMA (art. 27.º-A do Regulamento).' },
      { item: 'Certidão de nascimento', note: 'Com Apostila de Haia, e com tradução se estiver noutra língua.' },
      { item: 'Documento de identificação válido' },
      { item: 'Registo criminal', note: 'Do país da naturalidade, da nacionalidade e dos países de residência a partir dos 16 anos. O português é obtido pelos serviços.' },
      { item: 'Certificados das provas de conhecimentos', note: 'Cultura, história e símbolos; direitos, deveres e organização política (arts. 25.º e 25.º-A do Regulamento, a partir de 1 de janeiro de 2027). As provas dependem de portaria.' },
      { item: 'Prova de língua', note: 'Só para quem não beneficia da presunção dos países de língua oficial portuguesa.' },
      { item: 'Declaração solene', note: 'Escrita e lida de viva-voz perante o serviço (art. 25.º-B do Regulamento).' },
      { item: 'Prova de meios de subsistência', note: 'Documentos dos 12 meses anteriores ao pedido (art. 25.º-C do Regulamento).' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Contagem dos períodos de residência legal', duration: 'Varia conforme o caso' },
      { stage: 'Preparação dos documentos e certificados', duration: 'Varia conforme o caso' },
      { stage: 'Apresentação do pedido', duration: 'Varia conforme o caso' },
      { stage: 'Análise e decisão', duration: '{{prazo:naturalizacao}}' },
    ],
    commonMistakes: [
      'Contar o tempo desde a chegada a Portugal, sem confirmar desde quando a residência era legal.',
      'Contar com os cinco anos da lei anterior num pedido apresentado depois de 19 de maio de 2026.',
      'Pensar que falar português dispensa tudo: a presunção cobre a língua, não a cultura, a história nem os direitos e deveres.',
      'Deixar caducar o título de residência e perder a prova de um período.',
    ],
    faqs: [
      {
        question: 'Brasileiro que já fala português precisa mesmo de certificado de idioma?',
        answer:
          'O conhecimento da língua presume-se para nacionais de países de língua oficial portuguesa, salvo falta manifesta de domínio (art. 6.º, n.º 10). Os outros conhecimentos têm prova própria. Veja <a href="/blog/prova-portugues-naturalizacao-portuguesa">teste, certificado e presunção</a>.',
      },
      {
        question: 'O prazo de residência realmente subiu para 7 anos?',
        answer:
          'Sim. A <a href="https://diariodarepublica.pt/dr/legislacao-consolidada/lei-organica/2026-1123746975" target="_blank" rel="noopener noreferrer">Lei Orgânica n.º 1/2026</a>, em vigor desde 19 de maio de 2026, fixou 7 anos para brasileiros, outros nacionais de países de língua oficial portuguesa e cidadãos da União Europeia, e 10 anos para os restantes. Os procedimentos pendentes nessa data seguem a lei anterior.',
      },
      {
        question: 'Posso somar períodos separados de residência?',
        answer:
          'Sim, desde que sejam de residência legal e caibam no intervalo máximo da lei: 9 anos para quem tem prazo de 7, e 12 anos para quem tem prazo de 10. Veja <a href="/blog/como-contar-residencia-legal-naturalizacao-portuguesa">como contar a residência legal</a>.',
      },
      {
        question: 'Tenho ascendência portuguesa. Preciso esperar os 7 anos?',
        answer:
          'Não necessariamente. As vias de <a href="/cidadania-portuguesa/filhos-maiores">filho</a> e de <a href="/cidadania-portuguesa/netos">neto</a> não exigem residência em Portugal. O <a href="/cidadania-portuguesa/bisnetos">bisneto</a> tem via própria com 5 anos de residência legal.',
      },
      {
        question: 'Qual é a taxa oficial?',
        answer:
          'A naturalização referente a maior tem taxa de €250. Veja <a href="/quanto-custa">quanto custa</a>.',
      },
    ],
    relatedServices: ['bisnetos', 'conjuges'],
    atualizadoEm: REVISTO,
    fontes: [FONTE_LEI, FONTE_DL234, FONTE_CUSTOS],
  },

  bisnetos: {
    slug: 'bisnetos',
    metaTitle: 'Cidadania Portuguesa para Bisnetos: Naturalização',
    metaDescription:
      'Bisnetos de portugueses originários com 5 anos de residência legal em Portugal: naturalização com dispensa do prazo geral (art. 6.º n.º 8), requisitos e taxa oficial.',
    breadcrumbLabel: 'Cidadania para Bisnetos',
    heroTitle: 'Cidadania Portuguesa para Bisnetos',
    heroSubtitle:
      'A Lei da Nacionalidade prevê que o Governo pode conceder a nacionalidade a descendentes em 3.º grau na linha reta de portugueses originários que residam legalmente em Portugal há pelo menos cinco anos (art. 6.º n.º 8). É uma naturalização, e a residência em Portugal é requisito.',
    heroDuration: 'Sem prazo divulgado pelo IRN',
    heroDurationNote:
      'Os quadros do IRN de outubro de 2026 não trazem prazo para esta via. Os prazos das outras vias estão em Prazos do IRN e como acompanhar seu processo.',
    intro: [
      'O artigo 6.º n.º 8 da Lei da Nacionalidade, na redação da Lei Orgânica n.º 1/2026, de 18 de maio, dispensa os bisnetos do requisito geral de residência da alínea b) do n.º 1 (sete anos para nacionais de países de língua oficial portuguesa e cidadãos da União Europeia, dez para os restantes) e exige, em vez disso, cinco anos de residência legal em território nacional.',
      'A dispensa é só da alínea b). Os outros requisitos do n.º 1 do artigo 6.º, como a idade, o conhecimento da língua e da cultura, a declaração de adesão aos princípios do Estado de direito democrático, a ausência das condenações e ameaças previstas nas alíneas f) a h) e a capacidade para assegurar a subsistência, não são dispensados pelo texto do n.º 8.',
      'O Decreto-Lei n.º 234/2026, em vigor a partir de 1 de janeiro de 2027, aditou ao Regulamento o art. 22.º-A, que confirma os requisitos e lista os documentos desta via. Não há prazo oficial de análise publicado.',
    ],
    whoQualifiesIntro: 'Quem pode pedir a naturalização como bisneto, segundo o art. 6.º n.º 8:',
    whoQualifies: [
      'Descendente em 3.º grau na linha reta de português originário (bisneto).',
      'Com residência legal em território português há pelo menos cinco anos.',
      'Que cumpra os restantes requisitos do artigo 6.º n.º 1, com exceção da alínea b).',
    ],
    documentsNeeded: [
      { item: 'Prova da descendência em 3.º grau de português originário', note: 'Certidões de nascimento do requerente, do bisavô ou da bisavó portuguesa e dos ascendentes intermédios (art. 22.º-A, n.º 2, do Regulamento).' },
      { item: 'Prova de residência legal em Portugal há pelo menos cinco anos', note: 'Art. 6.º n.º 8 da Lei. O comprovativo é pedido pelos serviços à AIMA (art. 27.º-A do Regulamento). Guarde os seus títulos de residência.' },
      { item: 'Provas de conhecimentos', note: 'Certificados de aprovação em cultura, história e símbolos e em direitos, deveres e organização política (arts. 25.º e 25.º-A do Regulamento). O formato depende de portaria. A língua presume-se para nacionais de países de língua oficial portuguesa, salvo falta manifesta de domínio.' },
      { item: 'Declaração solene de adesão aos princípios democráticos', note: 'Escrita e lida de viva-voz perante o serviço (art. 25.º-B do Regulamento).' },
      { item: 'Certificados de registo criminal', note: 'Art. 6.º n.º 11: de Portugal e do país do nascimento, do país da nacionalidade e dos países de residência, quando neles tenha residido depois de completar a idade de imputabilidade penal.' },
      { item: 'Prova de capacidade para assegurar a subsistência', note: 'Documentos dos 12 meses anteriores ao pedido (art. 25.º-C do Regulamento).' },
      { item: 'Documento de identificação válido' },
      DOC_PROCURACAO,
    ],
    timeline: [
      { stage: 'Residência legal em Portugal', duration: 'Pelo menos 5 anos (art. 6.º n.º 8)' },
      { stage: 'Pedido de naturalização, a requerimento do interessado', duration: 'Art. 7.º n.º 1' },
      { stage: 'Decisão do Ministro da Justiça', duration: 'Sem prazo divulgado pelo IRN' },
    ],
    commonMistakes: [
      'Entender que a dispensa do n.º 8 abrange todos os requisitos do n.º 1: ela vale só para a alínea b), a do prazo de residência.',
      'Presumir que quem vive no Brasil pode pedir esta via sem residir legalmente em Portugal: o n.º 8 exige cinco anos de residência legal em território nacional.',
      'Presumir um prazo de análise: o IRN não divulga prazo para esta via.',
    ],
    faqs: [
      {
        question: 'Bisnetos precisam de morar em Portugal?',
        answer:
          'Sim. O artigo 6.º n.º 8 exige residência legal em território nacional há pelo menos cinco anos.',
      },
      {
        question: 'A lei exige vínculo efetivo ou laços de ligação à comunidade nacional dos bisnetos?',
        answer:
          'O texto do n.º 8 não os exige como requisito próprio. É diferente do pedido de neto, em que a alínea d) do n.º 1 do art. 1.º os menciona expressamente. O bisneto tem de cumprir os restantes requisitos do n.º 1 do art. 6.º, com exceção do prazo geral de residência.',
      },
      {
        question: 'Qual é a taxa oficial?',
        answer:
          'Taxa oficial: €250 para naturalização referente a maiores, segundo o anexo do RERN (art. 18.º, n.º 2.2.1). Em caso de indeferimento liminar, os emolumentos são devidos na totalidade (n.º 2.4).',
      },
      {
        question: 'A decisão é automática se eu cumprir os requisitos?',
        answer:
          'O texto do n.º 8 diz que o Governo pode conceder a nacionalidade. A naturalização é concedida a requerimento do interessado, por decisão do Ministro da Justiça (art. 7.º n.º 1).',
      },
      {
        question: 'Trinetos (4.º grau) têm essa via?',
        answer:
          'Não por esta via: o n.º 8 só abrange descendentes em 3.º grau na linha reta. Verifique se um dos seus pais ou avós tem via própria, no <a href="/quiz-elegibilidade">teste de elegibilidade</a>.',
      },
    ],
    relatedServices: ['netos', 'residencia'],
    atualizadoEm: REVISTO,
    leiTexto: [
      {
        titulo: 'Artigo 6.º n.º 8',
        citacao:
          '«8 - O Governo pode conceder a nacionalidade, com dispensa do requisito previsto na alínea b) do n.º 1, aos indivíduos que sejam descendentes em 3.º grau na linha reta de portugueses originários e que tenham residência legal em território nacional há pelo menos cinco anos.»',
      },
      {
        titulo: 'Artigo 6.º n.º 1, alínea b)',
        citacao:
          '«b) Residirem legalmente no território português há pelo menos sete anos, no caso de nacionais de países de língua oficial portuguesa e de cidadãos de Estados-Membros da União Europeia, ou 10 anos, no caso de nacionais de outros países;»',
      },
      {
        titulo: 'Artigo 7.º n.º 1',
        citacao:
          '«1 - A naturalização é concedida, a requerimento do interessado, por decisão do Ministro da Justiça.»',
      },
    ],
    fontes: [
      { label: 'Lei Orgânica n.º 1/2026, de 18 de maio, anexo (republicação da Lei n.º 37/81), Diário da República, 1.ª série, n.º 95, de 18/05/2026', url: 'https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996' },
      { label: 'Declaração de Retificação n.º 17/2026/1 (n.º 11 do art. 6.º)', url: 'https://diariodarepublica.pt/dr/detalhe/declaracao-retificacao/17-2026-1123539997' },
      FONTE_DL234,
      { label: 'RERN, art. 18.º, anexo n.º 2.2.1 (IRN, Custos dos serviços)', url: 'https://irn.justica.gov.pt/Custos-dos-servicos' },
    ],
  },

  'transcricao-casamento': {
    slug: 'transcricao-casamento',
    metaTitle: 'Transcrição de Casamento em Portugal',
    metaDescription:
      'Quando é necessária a transcrição de casamento brasileiro em Portugal, documentos, taxa e prazo ({{prazo:transcricao-casamento}}).',
    breadcrumbLabel: 'Transcrição de Casamento',
    heroTitle: 'Transcrição de Casamento em Portugal',
    heroSubtitle:
      'Casou no Brasil e um dos cônjuges tem nacionalidade portuguesa? A transcrição regista em Portugal o casamento celebrado perante a autoridade brasileira.',
    heroDuration: '{{prazo:transcricao-casamento}}',
    heroDurationNote: 'Referência indicativa. Confirme no posto consular ou na conservatória que recebe o pedido.',
    intro: [
      'A transcrição cria o registo português com base na certidão do casamento celebrado perante a autoridade estrangeira. Depois de feito, o registo produz efeitos desde a data da celebração, com a ressalva dos direitos de terceiros (Código do Registo Civil, arts. 187.º e 188.º).',
      'É um passo prévio para quem vai pedir a nacionalidade pelo casamento. A partir de 1 de janeiro de 2027, o casamento tem de já estar registado em Portugal na data da declaração.',
      'Também serve a quem só precisa atualizar o estado civil em Portugal. Antes de emitir certidões, confirme se o casamento já foi transcrito.',
    ],
    whoQualifiesIntro: 'A transcrição de casamento é necessária ou recomendada quando:',
    whoQualifies: [
      'Um dos cônjuges é português, por origem ou por aquisição, e o casamento celebrado no estrangeiro ainda não consta do registo português.',
      'O cônjuge estrangeiro pretende pedir a nacionalidade pelo casamento.',
      'O casamento precisa constar em Portugal para outro ato, como documentos com o novo nome, herança ou compra de imóvel.',
    ],
    documentsNeeded: [
      { item: 'Certidão de casamento brasileira', note: 'No formato que o serviço pedir, com Apostila de Haia. Confirme se a exigência é de inteiro teor.' },
      { item: 'Certidão de nascimento do cônjuge estrangeiro', note: 'Confirme o tipo de certidão e a legalização pedida.' },
      { item: 'Dados do registo de nascimento do cônjuge português', note: 'Conservatória, ano e número.' },
      { item: 'Convenção antenupcial (pacto), se existir', note: 'O registo próprio tem taxa separada.' },
      { item: 'Identificação dos cônjuges', note: 'Conforme a lista do posto consular ou da conservatória.' },
      { item: 'Procuração, se outra pessoa apresentar o pedido', note: 'Confirme com o serviço a forma e os poderes exigidos para o ato de registo civil.' },
    ],
    timeline: [
      { stage: 'Verificar se já existe registo português do casamento', duration: 'Varia conforme o caso' },
      { stage: 'Certidões e apostilas', duration: 'Varia conforme o caso' },
      { stage: 'Pedido no posto consular ou na conservatória', duration: 'Varia conforme o caso' },
      { stage: 'Transcrição e conferência dos dados do registo', duration: '{{prazo:transcricao-casamento}}' },
    ],
    commonMistakes: [
      'Emitir e apostilar novas certidões sem verificar se o casamento já está registado em Portugal.',
      'Não verificar divergências de nome entre a certidão de casamento, o nascimento e os documentos de identidade.',
      'Achar que a transcrição já concede a nacionalidade: ela regista o casamento; o pedido de nacionalidade é outro ato.',
      'Esquecer um casamento anterior ou um divórcio que ainda não consta do registo português.',
    ],
    faqs: [
      {
        question: 'A transcrição já me dá direito à cidadania portuguesa?',
        answer:
          'Não. A transcrição regista o casamento em Portugal. A nacionalidade depende de um pedido próprio, com mais de três anos de casamento e os outros requisitos da <a href="/cidadania-portuguesa/conjuges">via do casamento</a>.',
      },
      {
        question: 'Quanto tempo demora, na prática?',
        answer:
          'A referência indicativa é de {{prazo:transcricao-casamento}}. Confirme no serviço que recebe o pedido. A preparação das certidões não está incluída.',
      },
      {
        question: 'Quanto custa?',
        answer:
          'A taxa oficial da transcrição é de €120. Se houver convenção antenupcial a registar, acresce uma taxa de €30. Certidões, apostilas e envio são despesas separadas. Nos consulados, o valor é cobrado em moeda local.',
      },
      {
        question: 'Preciso viajar a Portugal para fazer a transcrição?',
        answer:
          'Não é preciso viajar só para isso: quem mora no Brasil pode pedir no posto consular da sua área. A lei também permite pedir em qualquer conservatória. Veja o <a href="/blog/como-transcrever-casamento-brasileiro-em-portugal">guia de transcrição de casamento brasileiro</a>.',
      },
    ],
    relatedServices: ['conjuges', 'netos'],
    atualizadoEm: REVISTO,
    fontes: [{ label: 'Código do Registo Civil, arts. 184.º a 188.º', url: 'https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/1995-34525275' }, { label: 'gov.pt, transcrição do casamento celebrado no estrangeiro', url: 'https://www.gov.pt/servicos/realizar-o-processo-de-transcricao-do-assento-de-casamento-no-estrangeiro' }, FONTE_DL234, FONTE_CUSTOS],
  },
};

export const servicesContent: Record<string, ServiceContent> = resolverPrazosEm(servicesContentRaw);
export const serviceSlugs = Object.keys(servicesContent);
