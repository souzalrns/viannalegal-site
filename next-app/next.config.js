/** @type {import('next').NextConfig} */
// Cabeçalhos de segurança: os mesmos do site actual (vercel.json da raiz), mais
// o que esta versão precisa. Sem Google Analytics nem Google Fonts aqui; o
// formulário de contacto fala com a API do Web3Forms (connect-src). O Next
// injecta scripts inline para a hidratação, daí o 'unsafe-inline' em script-src.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },

  // 301s aprovados no M0/M4 — ver redirects.json para o histórico completo.
  // NOTA: bisnetos-via1-vs-via2-cidadania-portuguesa foi deixado FORA de
  // propósito — bloqueado por revisão jurídica final da Kathia sobre Via1/Via2,
  // ainda pendente. Não redireccionar nem apagar até essa revisão fechar.
  async redirects() {
    return [
      // Guias gerais duplicados -> hub
      { source: "/blog/guia-completo-cidadania-portuguesa-2025", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026", destination: "/cidadania-portuguesa", permanent: true },

      // Netos duplicados -> hub de netos
      { source: "/blog/cidadania-portuguesa-netos-guia-definitivo-2025", destination: "/cidadania-portuguesa/netos", permanent: true },
      { source: "/blog/nacionalidade-portuguesa-para-netos-guia-completo-2026", destination: "/cidadania-portuguesa/netos", permanent: true },

      // Filhos -> filhos-menores (ASSUMPTION confirmada por omissão; rever com
      // Luiz/Kathia se o destino correcto for filhos-maiores)
      { source: "/blog/nacionalidade-portuguesa-para-filhos-guia-completo-2026", destination: "/cidadania-portuguesa/filhos-menores", permanent: true },

      // Casamento/união de facto duplicados -> hub de cônjuges
      { source: "/blog/cidadania-portuguesa-por-casamento-guia-completo", destination: "/cidadania-portuguesa/conjuges", permanent: true },
      { source: "/blog/nacionalidade-portuguesa-por-casamento-uniao-facto-2026", destination: "/cidadania-portuguesa/conjuges", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-casais-em-uniao-de-facto-uniao-estavel", destination: "/cidadania-portuguesa/conjuges", permanent: true },

      // Residência duplicados -> hub de residência
      { source: "/blog/cidadania-portuguesa-por-residencia-passo-a-passo", destination: "/cidadania-portuguesa/residencia", permanent: true },
      { source: "/blog/naturalizacao-por-residencia-em-portugal-requisitos-atualizados-2026", destination: "/cidadania-portuguesa/residencia", permanent: true },

      // Slug renomeado (removido "especialista" por regra da Ordem)
      { source: "/blog/como-escolher-um-advogado-especialista-em-cidadania-portuguesa", destination: "/blog/como-escolher-um-advogado-de-cidadania-portuguesa", permanent: true },

      // Custos duplicado -> página de serviço
      { source: "/blog/quanto-custa-nacionalidade-portuguesa-2026", destination: "/quanto-custa", permanent: true },

      // Acompanhar processo (2 quase-duplicados) -> página fundida nova
      { source: "/blog/como-acompanhar-processo-cidadania-portuguesa", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/como-acompanhar-o-andamento-do-processo-de-cidadania-portuguesa", destination: "/prazos-e-acompanhamento", permanent: true },

      // Locais BR (8 posts thin) -> página fundida nova
      { source: "/blog/cidadania-portuguesa-para-brasileiros-que-moram-no-brasil-em-2026", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-sao-paulo", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-rio-de-janeiro", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-sul-do-brasil", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-belo-horizonte-e-minas-gerais", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-curitiba-e-parana", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-nordeste", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-brasilia-e-centro-oeste", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },

      // BLOQUEADO — NÃO adicionar sem revisão jurídica da Kathia:
      // { source: "/blog/bisnetos-via1-vs-via2-cidadania-portuguesa", destination: "/cidadania-portuguesa/bisnetos", permanent: true },
      // URLs antigas sem página equivalente -> destino mais próximo (301). Revisar com a Kathia.
      { source: "/quiz", destination: "/quiz-elegibilidade", permanent: true },
      { source: "/busca-documentos", destination: "/documentos", permanent: true },
      { source: "/termos-uso", destination: "/politica-privacidade", permanent: true },
      { source: "/blog/veto-tribunal-constitucional-dezembro-2025", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/backlog-irn-prazos-reais-2025", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/dupla-cidadania-brasil-portugal-vantagens", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-buscar-certidoes-portuguesas-portugal", destination: "/documentos", permanent: true },
      { source: "/blog/protocolo-antes-lei-1-2026-o-que-muda", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/700-mil-processos-irn-o-que-significa-para-voce", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/passaporte-portugues-como-solicitar-apos-aprovacao-da-cidadania", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/quanto-custa-o-processo-de-cidadania-portuguesa-para-netos", destination: "/quanto-custa", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-conjuges-3-ou-6-anos-de-casamento", destination: "/cidadania-portuguesa/conjuges", permanent: true },
      { source: "/blog/checklist-completa-de-documentos-para-netos-de-portugueses", destination: "/documentos", permanent: true },
      { source: "/blog/prazo-de-validade-dos-documentos-na-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-menores-de-idade-o-que-os-pais-precisam-saber", destination: "/cidadania-portuguesa/filhos-menores", permanent: true },
      { source: "/blog/como-obter-a-certidao-de-antecedentes-criminais-para-portugal", destination: "/documentos", permanent: true },
      { source: "/blog/beneficios-de-ter-passaporte-portugues-em-2026", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-corrigir-erros-em-certidoes-para-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-direito-de-votar-na-europa", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-filhos-de-pais-separados", destination: "/cidadania-portuguesa/filhos-menores", permanent: true },
      { source: "/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/traducao-juramentada-de-documentos-para-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/como-acelerar-o-processo-de-cidadania-portuguesa", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/atualizacao-de-dados-no-processo-de-cidadania-ja-iniciado", destination: "/documentos", permanent: true },
      { source: "/blog/atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-usar-o-portal-eportugal-no-processo-de-cidadania", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-descendentes-de-emigrantes", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/checklist-final-antes-de-entregar-o-processo-de-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-quem-tem-documentos-perdidos", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-filhos-nascidos-fora-do-casamento", destination: "/cidadania-portuguesa/filhos-menores", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-nome-portugues-como-alterar-apos-a-aprovacao", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-acesso-a-universidade-na-europa", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/erros-comuns-na-arvore-genealogica-para-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/consulado-de-portugal-no-brasil-onde-fica-e-para-que-serve", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/documentos-digitais-vs-fisicos-no-processo-de-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/beneficios-fiscais-para-novos-cidadaos-portugueses", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-preparar-a-entrevista-no-irn-para-cidadania-portuguesa", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-descendentes-de-emigrantes-que-voltaram-a-portugal", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-acesso-a-beneficios-sociais-na-europa", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-manter-a-cidadania-portuguesa-ativa-apos-a-aprovacao", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-quem-tem-processo-parado-ha-anos", destination: "/prazos-e-acompanhamento", permanent: true },
    ];
  },
};

module.exports = nextConfig;
