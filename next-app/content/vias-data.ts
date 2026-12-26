// Conteúdo real das 7 vias de cidadania — extraído de src/data/serviceContent.ts
// do repo souzalrns/viannalegal-site. Um bug real foi corrigido nesta extracção:
// heroDuration de 'netos' usava PRAZOS_IRN sem import (ReferenceError em runtime);
// substituído pelo valor real confirmado em src/config/prazos.ts.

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

const servicesContentRaw: Record<string, ServiceContent> = {
  netos: {
    slug: 'netos',
    metaTitle: 'Cidadania Portuguesa para Netos: Requisitos e Prazos',
    metaDescription:
      'Cidadania portuguesa para netos: vínculo efetivo, documentos e prazos do IRN ({{prazo:netos}}, quadros de out/2026).',
    breadcrumbLabel: 'Cidadania para Netos',
    heroTitle: 'Cidadania Portuguesa para Netos',
    heroSubtitle:
      'Você é neto de um português ou portuguesa e quer entender se tem direito à cidadania europeia? Veja os requisitos reais, o que muda com a Lei Orgânica 1/2026 e quanto tempo leva.',
    heroDuration: '{{prazo:netos}}*',
    heroDurationNote: '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido.',
    intro: [
      'Ter um avô ou avó nascido em Portugal é, hoje, um dos caminhos mais buscados por brasileiros para conquistar a cidadania europeia. A lei portuguesa prevê esse caminho. Diferente do processo para filhos, porém, o caminho dos netos exige a comprovação de um "vínculo efetivo com a comunidade nacional portuguesa" — um critério que costuma gerar dúvidas.',
      'Esse requisito existe desde a reforma da Lei da Nacionalidade de 2020 e continua valendo com a Lei Orgânica n.º 1/2026 (em vigor desde 19 de maio de 2026), que reforçou o rigor na análise documental sem eliminar a via de netos. Na prática, isso significa que ser neto de português, por si só, não basta: é preciso reunir provas concretas de que você mantém uma ligação real com Portugal e a cultura portuguesa.',
      'Apesar dessa exigência, a via continua aberta a quem consegue reunir as provas certas, no formato certo, desde o início — por isso a organização documental pesa tanto neste caminho.',
    ],
    whoQualifiesIntro:
      'Você pode ter direito à cidadania portuguesa como neto se puder demonstrar:',
    whoQualifies: [
      'Filiação comprovada: seu pai ou sua mãe é filho(a) de um avô ou avó nascido em Portugal (ou que tenha adquirido a nacionalidade portuguesa antes do seu nascimento).',
      'Certidões em ordem: existência de certidões de nascimento, casamento e, quando aplicável, óbito, que estabeleçam a cadeia completa avô → pai/mãe → você.',
      'Vínculo efetivo demonstrável: conhecimento básico do idioma português (o que normalmente já é atendido por brasileiros nativos), histórico de visitas a Portugal, participação em associações ou comunidades lusófonas, ou outros laços culturais e familiares documentáveis.',
      'Ausência de condenação penal grave que, segundo a lei portuguesa, impeça a aquisição da nacionalidade.',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento do avô/avó português(a)', note: 'Em inteiro teor, emitida pela conservatória portuguesa de origem.' },
      { item: 'Certidão de nascimento e casamento do pai/mãe', note: 'Atualizadas e, se brasileiras, apostiladas com Apostila de Haia.' },
      { item: 'Sua certidão de nascimento', note: 'Apostilada com Apostila de Haia.' },
      { item: 'Documento de identificação válido', note: 'RG ou passaporte.' },
      { item: 'Provas de vínculo efetivo', note: 'A lei usa o conceito de ligação efetiva; a prova concreta depende da via e é apreciada pelo serviço.' },
      { item: 'Procuração para a advogada', note: 'Modelo fornecido por nós, reconhecida em cartório.' },
    ],
    timeline: [
      { stage: 'Análise inicial e montagem da estratégia de vínculo efetivo', duration: 'Varia conforme o caso' },
      { stage: 'Localização e regularização de certidões', duration: 'Varia conforme o caso' },
      { stage: 'Montagem e distribuição do processo na conservatória', duration: 'Varia conforme o caso' },
      { stage: 'Análise pelo IRN (Instituto dos Registos e do Notariado)', duration: '{{prazo:netos}}' },
      { stage: 'Registro da nacionalidade e emissão do cartão de cidadão/passaporte', duration: 'Varia conforme o caso' },
    ],
    commonMistakes: [
      'Reunir provas de vínculo efetivo genéricas ou sem data, que não conseguem ser verificadas pela conservatória.',
      'Dar entrada no processo com certidões desatualizadas ou sem apostilamento correto, gerando diligência e meses de atraso.',
      'Subestimar o tempo de localização de registros antigos (pré-1911), que muitas vezes exige pesquisa em arquivos paroquiais.',
      'Não considerar que o processo é avaliado caso a caso — o que foi aceito como vínculo efetivo para um parente pode não bastar para outro, dependendo da conservatória.',
    ],
    faqs: [
      {
        question: 'Meu avô nunca registrou nada em Portugal depois que emigrou. Ainda tenho direito?',
        answer:
          'Sim, na maioria dos casos. O que importa é a certidão de nascimento do seu avô em Portugal, não um registro posterior. Fazemos a localização desse registro diretamente nos arquivos portugueses quando a família não tem o documento original.',
      },
      {
        question: 'Quanto conhecimento de português eu preciso comprovar?',
        answer:
          'Para brasileiros, o idioma raramente é um obstáculo, já que o português é a língua nativa. O ponto de atenção está nos outros elementos do vínculo efetivo — viagens, laços culturais e familiares — que costumam pesar mais na análise.',
      },
      {
        question: 'Posso iniciar o processo mesmo sem nunca ter visitado Portugal?',
        answer:
          'Sim, é possível, mas a ausência de visitas exige reforçar outros elementos de vínculo efetivo (participação em comunidades, certificados de idioma, manutenção de laços familiares). Avaliamos quais provas fazem sentido reunir no seu caso específico antes de dar entrada no processo.',
      },
    ],
    relatedServices: ['filhos-menores', 'transcricao-casamento'],
  },

  'filhos-menores': {
    slug: 'filhos-menores',
    metaTitle: 'Cidadania Portuguesa para Filhos Menores',
    metaDescription:
      'Filhos menores de portugueses: documentos, prazos do IRN ({{prazo:filhos-menores}}, conforme inscrição ou transcrição) e como dar entrada no pedido.',
    breadcrumbLabel: 'Cidadania para Filhos Menores',
    heroTitle: 'Cidadania Portuguesa para Filhos Menores',
    heroSubtitle:
      'Se um dos pais é cidadão português, o filho menor de idade pode ter direito à nacionalidade portuguesa, sem exigência de prova de vínculo efetivo, ao contrário do caminho dos netos.',
    heroDuration: '{{prazo:filhos-menores}}',
    heroDurationNote: '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido. Inscrição: {{prazo:filhos-menores-inscricao}}; transcrição: {{prazo:filhos-menores-transcricao}}.',
    intro: [
      'Entre todos os processos de cidadania por descendência, o de filhos menores é um dos mais diretos. A lei portuguesa prevê a atribuição da nacionalidade aos filhos de português; não é necessário provar vínculo cultural ou afetivo com Portugal, como ocorre no caso dos netos.',
      'Isso significa que, sendo confirmada a filiação com as certidões corretas, o processo costuma seguir um trâmite relativamente previsível, com foco em garantir que toda a documentação esteja completa e correta desde a primeira submissão.',
      'O ponto de atenção mais comum nesse tipo de processo costuma estar nos detalhes formais: tradução, apostilamento e prazo de validade das certidões brasileiras.',
    ],
    whoQualifiesIntro: 'O filho menor de idade tem direito à cidadania portuguesa quando:',
    whoQualifies: [
      'Um dos pais é cidadão português, seja por nascimento, naturalização ou outro processo de aquisição já concluído.',
      'A filiação está devidamente registrada em certidão de nascimento.',
      'O menor está representado legalmente pelos pais ou responsável legal no processo (procuração específica).',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento do menor', note: 'Em inteiro teor, apostilada e com tradução juramentada se necessário.' },
      { item: 'Certidão de nacionalidade portuguesa do pai/mãe português(a)', note: 'Ou documento equivalente que comprove a cidadania já adquirida.' },
      { item: 'Documento de identidade dos pais', note: 'RG, passaporte ou cartão de cidadão.' },
      { item: 'Certidão de casamento dos pais', note: 'Quando aplicável.' },
      { item: 'Procuração assinada pelos responsáveis legais', note: 'Reconhecida em cartório.' },
    ],
    timeline: [
      { stage: 'Análise inicial e checklist de documentos', duration: 'Varia conforme o caso' },
      { stage: 'Regularização e apostilamento de certidões', duration: 'Varia conforme o caso' },
      { stage: 'Distribuição do processo na conservatória competente', duration: 'Varia conforme o caso' },
      { stage: 'Análise e registo pelo IRN', duration: '{{prazo:filhos-menores-inscricao}} (inscrição) / {{prazo:filhos-menores-transcricao}} (transcrição)' },
    ],
    commonMistakes: [
      'Submeter certidão de nascimento sem o nome do pai/mãe português atualizado corretamente (erros de grafia geram diligência).',
      'Esquecer de apostilar documentos emitidos no Brasil antes do envio.',
      'Não regularizar previamente o nome do progenitor português caso ele tenha alterado o nome após casamento ou outro processo civil.',
    ],
    faqs: [
      {
        question: 'Meu filho nasceu no Brasil. Isso afeta o direito à cidadania portuguesa?',
        answer:
          'Não. O local de nascimento não importa para filhos de português — o direito é transmitido pela filiação, independentemente de o filho ter nascido no Brasil, em Portugal ou em qualquer outro país.',
      },
      {
        question: 'Os dois pais precisam ser portugueses?',
        answer:
          'Não, basta que um dos pais seja cidadão português no momento do nascimento do filho ou que tenha adquirido a nacionalidade depois, desde que a filiação esteja comprovada.',
      },
      {
        question: 'O processo muda se o filho completar 18 anos durante a tramitação?',
        answer:
          'O processo segue as regras vigentes na data de entrada do pedido. Avalie com a advogada o enquadramento do caso antes de apresentar o pedido.',
      },
    ],
    relatedServices: ['filhos-maiores', 'netos'],
  },

  'filhos-maiores': {
    slug: 'filhos-maiores',
    metaTitle: 'Cidadania Portuguesa para Filhos Maiores de Idade',
    metaDescription:
      'Filhos maiores de portugueses: processo próprio, documentos e prazos do IRN ({{prazo:filhos-maiores-inscricao}} por inscrição, conforme o serviço).',
    breadcrumbLabel: 'Cidadania para Filhos Maiores',
    heroTitle: 'Cidadania Portuguesa para Filhos Maiores de Idade',
    heroSubtitle:
      'Já é adulto e um dos seus pais é português? O direito à cidadania continua válido — o processo apenas segue um trâmite próprio, um pouco mais longo que o de menores de idade.',
    heroDuration: '{{prazo:filhos-maiores-inscricao}}*',
    heroDurationNote: '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido. Inscrição: {{prazo:filhos-maiores-inscricao}}; transcrição: {{prazo:filhos-maiores-transcricao}}.',
    intro: [
      'Muita gente acredita, erroneamente, que o direito à cidadania portuguesa por filiação só vale enquanto o filho é menor de idade. Não é verdade: filhos maiores de cidadãos portugueses mantêm o mesmo direito à nacionalidade, sem exigência de vínculo efetivo (esse critério é exclusivo para netos).',
      'A diferença prática está no trâmite: o processo de filhos maiores corre fora do regime simplificado de menores e, por isso, tende a levar um pouco mais de tempo na fila de análise da conservatória ou consulado.',
      'É um processo bastante comum entre brasileiros adultos que descobrem, ao organizar a documentação da família, que um dos pais nunca havia formalizado a própria cidadania portuguesa — ou que formalizou, mas o filho nunca deu entrada no próprio pedido.',
    ],
    whoQualifiesIntro: 'O filho maior de idade tem direito à cidadania portuguesa quando:',
    whoQualifies: [
      'Um dos pais é (ou foi, antes de eventual falecimento) cidadão português, com a nacionalidade comprovada por documento próprio.',
      'A filiação está corretamente registrada em certidão de nascimento, sem divergências de nome ou data.',
      'Não há impedimento legal por condenação penal grave conforme a legislação portuguesa.',
    ],
    documentsNeeded: [
      { item: 'Certidão de nascimento em inteiro teor', note: 'Apostilada, mostrando a filiação com o pai/mãe português.' },
      { item: 'Certidão de nacionalidade portuguesa do progenitor', note: 'Ou certidão de nascimento portuguesa do pai/mãe, conforme o caso.' },
      { item: 'Documento de identificação válido', note: 'RG ou passaporte.' },
      { item: 'Certidão de casamento dos pais', note: 'Quando aplicável à linha de filiação.' },
      { item: 'Procuração para a advogada', note: 'Reconhecida em cartório.' },
    ],
    timeline: [
      { stage: 'Análise inicial e checklist de documentos', duration: 'Varia conforme o caso' },
      { stage: 'Regularização e apostilamento de certidões', duration: 'Varia conforme o caso' },
      { stage: 'Distribuição do processo na conservatória ou consulado', duration: 'Varia conforme o caso' },
      { stage: 'Análise e registo pelo IRN', duration: '{{prazo:filhos-maiores-inscricao}} (inscrição) / {{prazo:filhos-maiores-transcricao}} (transcrição)' },
    ],
    commonMistakes: [
      'Assumir que, por ser maior de idade, o filho perdeu o direito — gerando anos de atraso em iniciar um processo que já era válido.',
      'Não atualizar a certidão de nascimento quando há divergência de nome entre a certidão brasileira e o documento português do progenitor.',
      'Deixar para reunir documentação do pai/mãe português apenas no momento de dar entrada, sem antecipar eventuais inconsistências.',
    ],
    faqs: [
      {
        question: 'Tenho 40 anos e meu pai nunca formalizou a cidadania dele. Ainda dá tempo?',
        answer:
          'Sim. Se seu pai já é (ou tem direito a ser) cidadão português, você mantém o direito independentemente da sua idade atual. O primeiro passo costuma ser regularizar a documentação do progenitor, quando ainda não formalizada.',
      },
      {
        question: 'O processo de filho maior é mais caro que o de menor de idade?',
        answer:
          'O custo varia conforme a complexidade documental de cada família, não pela idade do requerente. Apresentamos um orçamento específico para o seu caso.',
      },
      {
        question: 'Posso incluir meus próprios filhos no mesmo processo?',
        answer:
          'Não no mesmo pedido, mas uma vez reconhecida sua cidadania portuguesa, seus filhos (netos do cidadão português original) passam a ter direito próprio, seguindo as regras aplicáveis a cada geração.',
      },
    ],
    relatedServices: ['filhos-menores', 'netos'],
  },

  conjuges: {
    slug: 'conjuges',
    metaTitle: 'Cidadania Portuguesa por Casamento ou União de Facto',
    metaDescription:
      'Casado ou em união de facto com português(a): requisitos, prazos do IRN (casamento {{prazo:casamento}} e união de facto {{prazo:uniao-de-facto}}) e transcrição.',
    breadcrumbLabel: 'Cidadania por Casamento',
    heroTitle: 'Cidadania Portuguesa por Casamento ou União Estável',
    heroSubtitle:
      'Estar casado(a) com um cidadão português ou portuguesa há mais de 3 anos abre caminho para a nacionalidade. Entenda os requisitos e os documentos que realmente fazem diferença na análise.',
    heroDuration: '{{prazo:casamento}}*',
    heroDurationNote: '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido. Casamento: {{prazo:casamento}}. União de facto: {{prazo:uniao-de-facto}}.',
    intro: [
      'A cidadania por casamento ou união estável é um dos caminhos previstos na Lei da Nacionalidade para quem construiu vida conjugal com um cidadão português. Diferente do processo por descendência, aqui o vínculo que precisa ser comprovado é a relação em si — sua duração, estabilidade e o fato de o casamento ser civilmente reconhecido tanto no Brasil quanto, depois da transcrição, em Portugal.',
      'É comum que esse processo seja confundido com a transcrição de casamento, mas são etapas diferentes: a transcrição registra o casamento brasileiro nos livros civis portugueses e costuma ser pré-requisito; a cidadania por casamento, em si, é o pedido de nacionalidade baseado nesse vínculo já formalizado.',
      'O requisito de tempo mínimo de casamento (3 anos) é um dos pontos mais perguntados — e um dos mais simples de confirmar antes mesmo de iniciar qualquer documentação.',
    ],
    whoQualifiesIntro: 'Você pode solicitar cidadania portuguesa por casamento se:',
    whoQualifies: [
      'É casado(a) civilmente ou possui união de facto reconhecida judicialmente com cidadão português há, no mínimo, 3 anos.',
      'O casamento ou união está (ou será) registrado junto à conservatória portuguesa, via transcrição.',
      'Mantém o vínculo matrimonial durante toda a tramitação do processo — separação ou divórcio durante o processo pode interromper o pedido.',
      'Não há impedimento por condenação penal grave conforme legislação portuguesa.',
    ],
    documentsNeeded: [
      { item: 'Certidão de casamento', note: 'Em inteiro teor, apostilada, com tradução se necessário.' },
      { item: 'Certidão de nacionalidade portuguesa do cônjuge', note: 'Ou documento equivalente comprovando a cidadania.' },
      { item: 'Comprovação de tempo de relação', note: 'Documentos que demonstrem a vida em comum quando aplicável à união de facto.' },
      { item: 'Documento de identidade de ambos os cônjuges', note: 'RG, passaporte ou cartão de cidadão.' },
      { item: 'Procuração para a advogada', note: 'Reconhecida em cartório por ambas as partes, quando aplicável.' },
    ],
    timeline: [
      { stage: 'Análise inicial e verificação do tempo de casamento', duration: 'Varia conforme o caso' },
      { stage: 'Transcrição do casamento (se ainda não feita)', duration: '{{prazo:transcricao-casamento}}' },
      { stage: 'Montagem e distribuição do processo de cidadania', duration: 'Varia conforme o caso' },
      { stage: 'Análise pelo IRN', duration: '{{prazo:casamento}} (casamento) e {{prazo:uniao-de-facto}} (união de facto)' },
    ],
    commonMistakes: [
      'Dar entrada no pedido de cidadania antes de concluir a transcrição do casamento, gerando indeferimento ou suspensão.',
      'Não reunir provas suficientes da união de facto em casos sem casamento civil formalizado.',
      'Desconsiderar que separações informais (sem divórcio formal) podem ser interpretadas como rompimento do vínculo durante a análise.',
    ],
    faqs: [
      {
        question: 'Casamento e união estável têm o mesmo tratamento legal para esse fim?',
        answer:
          'Ambos são reconhecidos pela lei, mas a união de facto exige reconhecimento judicial e provas mais robustas de convivência, já que não existe registro civil automático como no casamento.',
      },
      {
        question: 'Preciso fazer a transcrição de casamento mesmo morando no Brasil?',
        answer:
          'Sim, a transcrição é o que torna seu casamento "visível" para o sistema civil português e é normalmente pré-requisito para o pedido de cidadania. O processo é feito a distância, sem necessidade de viajar a Portugal.',
      },
      {
        question: 'E se eu me divorciar depois de já ter a cidadania portuguesa?',
        answer:
          'Uma vez concedida e registrada a nacionalidade, ela não é automaticamente revertida por divórcio posterior. O vínculo conjugal precisa estar mantido apenas durante a tramitação do próprio pedido.',
      },
    ],
    relatedServices: ['transcricao-casamento', 'residencia'],
  },

  residencia: {
    slug: 'residencia',
    metaTitle: 'Nacionalidade Portuguesa por Residência',
    metaDescription:
      'Naturalização por residência legal em Portugal: 7 anos para CPLP, documentos e prazos de análise do IRN ({{prazo:naturalizacao}}).',
    breadcrumbLabel: 'Nacionalidade por Residência',
    heroTitle: 'Nacionalidade Portuguesa por Residência (Naturalização)',
    heroSubtitle:
      'Reside legalmente em Portugal e quer formalizar a nacionalidade portuguesa? Entenda o caminho da naturalização, que segue regras diferentes dos processos por descendência.',
    heroDuration: '{{prazo:naturalizacao}}*',
    heroDurationNote: '* Todos os prazos deste site baseiam-se em informação do IRN (quadros de outubro de 2026 do Arquivo Central do Porto e da Conservatória dos Registos Centrais). Variam consoante o serviço que analisa o pedido.',
    intro: [
      'A naturalização é o caminho para quem construiu vida em Portugal através de residência legal, sem vínculo de descendência ou casamento com cidadão português. É um dos pontos que mais mudou com a Lei Orgânica n.º 1/2026 (em vigor desde 19 de maio de 2026): o prazo mínimo de residência legal exigido para brasileiros e demais cidadãos da CPLP subiu de 5 para 7 anos. Para nacionais de outros países, o prazo exigido é ainda maior.',
      'Antes da aprovação final, uma versão anterior do projeto havia sido parcialmente invalidada pelo Tribunal Constitucional (Acórdão n.º 1133/2025, dez/2025) — mas a decisão atingiu principalmente uma norma específica de proteção contra demora da administração pública, não o aumento do prazo de residência em si. O texto final, já em vigor, manteve o aumento para 7 anos.',
      'Quem já tinha processo formalmente pendente antes de 18 de maio de 2026 segue as regras anteriores (5 anos). Para quem ainda não protocolou, recomendamos confirmar com precisão em qual prazo seu caso se encaixa antes de organizar a documentação.',
    ],
    whoQualifiesIntro: 'Você pode solicitar naturalização por residência se:',
    whoQualifies: [
      'Reside legalmente em Portugal há, no mínimo, 7 anos (cidadãos da CPLP, incluindo brasileiros) ou pelo prazo aplicável a outras nacionalidades, com título de residência válido durante todo o período.',
      'Possui conhecimento suficiente da língua portuguesa (comprovado por certificado ou habilitações escolares em português; nacionais de países lusófonos têm presunção de cumprimento desse requisito).',
      'Não possui condenação penal que, segundo a lei portuguesa, impeça a naturalização.',
      'Mantém ligação efetiva com a comunidade portuguesa, seja por residência continuada, trabalho ou vida familiar em território nacional.',
    ],
    documentsNeeded: [
      { item: 'Título de residência válido em Portugal', note: 'Comprovando o prazo exigido — 7 anos para CPLP/brasileiros desde maio de 2026.' },
      { item: 'Certificado de registo criminal português e do país de origem', note: 'Emitidos dentro da validade exigida.' },
      { item: 'Certificado de conhecimento da língua portuguesa', note: 'CIPLE ou equivalente, salvo dispensa aplicável.' },
      { item: 'Certidão de nascimento', note: 'Apostilada e traduzida, se necessário.' },
      { item: 'Comprovativo de meios de subsistência', note: 'Documentos dos 12 meses anteriores ao pedido (art. 25.º-C do Regulamento, em vigor a partir de 1 de janeiro de 2027).' },
    ],
    timeline: [
      { stage: 'Análise inicial do tempo de residência e elegibilidade', duration: 'Varia conforme o caso' },
      { stage: 'Reunião e regularização de documentos e certificados', duration: 'Varia conforme o caso' },
      { stage: 'Submissão do processo ao IRN', duration: 'Varia conforme o caso' },
      { stage: 'Análise e decisão', duration: '{{prazo:naturalizacao}}' },
    ],
    commonMistakes: [
      'Submeter o pedido antes de completar o prazo de residência legal contínua exigido por lei (7 anos para CPLP desde maio de 2026, antes 5 anos).',
      'Não providenciar o certificado de língua portuguesa quando exigido, mesmo sendo falante nativo de português brasileiro.',
      'Deixar de renovar o título de residência durante o período de espera, criando uma lacuna que pode comprometer a contagem do tempo.',
    ],
    faqs: [
      {
        question: 'Brasileiro que já fala português precisa mesmo de certificado de idioma?',
        answer:
          'Nacionais de países de língua oficial portuguesa têm presunção de cumprimento do requisito de idioma, salvo se a falta de domínio for evidenciada de forma manifesta. Mesmo assim, avaliamos a documentação específica do seu caso na análise inicial.',
      },
      {
        question: 'O prazo de residência realmente subiu para 7 anos?',
        answer:
          'Sim, para brasileiros e demais cidadãos da CPLP, a <a href="https://dre.pt" target="_blank" rel="noopener noreferrer">Lei Orgânica 1/2026</a> (em vigor desde 19/5/2026) elevou o prazo de 5 para 7 anos. Quem já tinha processo formalmente pendente antes dessa data segue a regra anterior de 5 anos.',
      },
      {
        question: 'Posso solicitar a naturalização enquanto ainda tenho outro processo de cidadania em andamento (ex: por descendência)?',
        answer:
          'Avaliamos isso caso a caso, para definir qual pedido se aplica e evitar tramitar dois pedidos ao mesmo tempo.',
      },
    ],
    relatedServices: ['conjuges', 'transcricao-casamento'],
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
      'O artigo 6.º n.º 8 da Lei da Nacionalidade, na redação da Lei Orgânica n.º 1/2026, de 18 de maio, dispensa os bisnetos do requisito geral de residência da alínea b) do n.º 1 (sete anos para nacionais de países de língua oficial portuguesa, dez para os restantes) e exige, em vez disso, cinco anos de residência legal em território nacional.',
      'A dispensa é só da alínea b). Os outros requisitos do n.º 1 do artigo 6.º, como a idade, o conhecimento da língua e da cultura, a declaração de adesão aos princípios do Estado de direito democrático, a ausência das condenações e ameaças previstas nas alíneas f) a h) e a capacidade para assegurar a subsistência, não são dispensados pelo texto do n.º 8.',
      'O Decreto-Lei n.º 234/2026, em vigor a partir de 1 de janeiro de 2027, aditou ao Regulamento o art. 22.º-A, que confirma os requisitos e lista os documentos desta via. Não encontrámos fonte oficial sobre o prazo de análise.',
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
      { item: 'Procuração, se houver procurador', note: 'Forma prevista nas minutas do IRN: ver Quem mora no Brasil.' },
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
          'O texto do n.º 8 não menciona laços de ligação efetiva. Para quem pede atribuição como neto, a alínea d) do art. 1.º n.º 1 menciona-os expressamente. Como se aplica essa exigência aos bisnetos é ponto por esclarecer.',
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
          'O n.º 8 refere descendentes em 3.º grau na linha reta. Esta página não trata de outros graus.',
      },
    ],
    relatedServices: ['netos', 'residencia'],
    atualizadoEm: '29/11/2026',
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
      { label: 'Declaração de Retificação n.º 17/2026/1 (n.º 11 do art. 6.º)', url: 'https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996' },
      { label: 'RERN, art. 18.º, anexo n.º 2.2.1 (IRN, Custos dos serviços)', url: 'https://irn.justica.gov.pt/Custos-dos-servicos' },
    ],
  },

  'transcricao-casamento': {
    slug: 'transcricao-casamento',
    metaTitle: 'Transcrição de Casamento em Portugal',
    metaDescription:
      'Quando é necessária a transcrição de casamento brasileiro em Portugal, documentos exigidos e prazo ({{prazo:transcricao-casamento}}).',
    breadcrumbLabel: 'Transcrição de Casamento',
    heroTitle: 'Transcrição de Casamento em Portugal',
    heroSubtitle:
      'Casou no Brasil e um dos cônjuges tem nacionalidade portuguesa? A transcrição regista em Portugal o casamento celebrado perante a autoridade brasileira.',
    heroDuration: '{{prazo:transcricao-casamento}}',
    intro: [
      'A transcrição de casamento é o procedimento que torna um casamento celebrado no Brasil "visível" para o sistema de registo civil português. Sem ela, o casamento existe legalmente no Brasil, mas não produz efeitos automáticos em Portugal — o que pode travar pedidos de cidadania por casamento, herança ou outros atos civis em território português.',
      'É, na prática, o processo mais objetivo entre os que conduzimos: depende quase exclusivamente da qualidade e atualidade das certidões apresentadas, sem os critérios subjetivos de vínculo efetivo que existem no processo de netos, por exemplo.',
      'Costuma ser o primeiro passo para quem pretende, depois, seguir com o pedido de cidadania por casamento, mas também é solicitado de forma independente por quem só precisa formalizar o casamento perante o sistema português.',
    ],
    whoQualifiesIntro: 'A transcrição de casamento é necessária ou recomendada quando:',
    whoQualifies: [
      'Um dos cônjuges é cidadão português, ou está em processo de se tornar.',
      'O casal pretende, no futuro, solicitar cidadania portuguesa por casamento.',
      'Há necessidade de uso do casamento para fins legais em Portugal (herança, registo de imóveis, atos notariais).',
    ],
    documentsNeeded: [
      { item: 'Certidão de casamento brasileira', note: 'Em inteiro teor.' },
      { item: 'Apostila de Haia', note: 'Aplicada na certidão pelo cartório competente no Brasil.' },
      { item: 'Documentos de identidade de ambos os cônjuges', note: 'RG, passaporte ou cartão de cidadão.' },
      { item: 'Certidão de nascimento de ambos', note: 'Quando exigida pela conservatória responsável.' },
      { item: 'Procuração para a advogada', note: 'Reconhecida em cartório.' },
    ],
    timeline: [
      { stage: 'Análise inicial e checklist de documentos', duration: 'Varia conforme o caso' },
      { stage: 'Apostilamento e regularização da certidão', duration: 'Varia conforme o caso' },
      { stage: 'Submissão à conservatória portuguesa', duration: 'Varia conforme o caso' },
      { stage: 'Confirmação do registro', duration: 'Varia conforme o caso' },
    ],
    commonMistakes: [
      'Apresentar certidão de casamento desatualizada ou sem apostilamento, gerando devolução do pedido.',
      'Não verificar divergências de nome entre a certidão de casamento e os documentos de identidade dos cônjuges.',
      'Achar que a transcrição já concede a cidadania — ela apenas registra o casamento; o pedido de nacionalidade é uma etapa separada.',
    ],
    faqs: [
      {
        question: 'A transcrição já me dá direito à cidadania portuguesa?',
        answer:
          'Não diretamente. A transcrição registra o casamento no sistema português; o pedido de cidadania por casamento é uma etapa separada, que normalmente parte da transcrição já concluída.',
      },
      {
        question: 'Quanto tempo demora, na prática?',
        answer:
          'Para casos com documentação completa e correta, costuma levar {{prazo:transcricao-casamento}}. O maior fator de atraso é certidão desatualizada ou sem apostilamento.',
      },
      {
        question: 'Preciso viajar a Portugal para fazer a transcrição?',
        answer:
          'A possibilidade de preparar o pedido à distância depende do canal escolhido. Consulte o <a href="/blog/como-transcrever-casamento-brasileiro-em-portugal">guia de transcrição de casamento brasileiro</a> para conferir o posto consular ou a conservatória e os requisitos de representação.',
      },
    ],
    relatedServices: ['conjuges', 'netos'],
  },
};

export const servicesContent: Record<string, ServiceContent> = resolverPrazosEm(servicesContentRaw);
export const serviceSlugs = Object.keys(servicesContent);

