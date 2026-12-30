/** @type {import('next').NextConfig} */
// Cabeçalhos de segurança: os mesmos do site actual (vercel.json da raiz), mais
// o que esta versão precisa. Google Analytics 4 (gtag, ver app/layout.tsx) está
// permitido em script-src e connect-src; sem Google Fonts aqui. O formulário de contacto fala com a API do Web3Forms (connect-src). O Next
// injecta scripts inline para a hidratação, daí o 'unsafe-inline' em script-src.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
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
  // O repositório tem outro package-lock na raiz (site antigo): fixa a raiz desta app.
  turbopack: { root: __dirname },

  async headers() {
    const headers = [...SECURITY_HEADERS];
    if (process.env.VERCEL_ENV === "preview") {
      headers.push({ key: "X-Robots-Tag", value: "noindex" });
    }
    return [{ source: "/(.*)", headers }];
  },

  // 301s aprovados no M0/M4 — ver redirects.json para o histórico completo.
  // NOTA (06/12/2026): bisnetos-via1-vs-via2-cidadania-portuguesa estava fora
  // desta lista (29/08/2026), à espera da revisão da Kathia sobre Via1/Via2.
  // Esse texto já não existe: a página /cidadania-portuguesa/bisnetos foi
  // reescrita só pelo art. 6.º n.º 8 (DUVIDAS 29 a 31). Sem o 301, a URL do
  // sitemap antigo daria 404 no corte do domínio.
  async redirects() {
    return [
      // Guias gerais duplicados -> hub
      { source: "/blog/guia-completo-cidadania-portuguesa-2025", destination: "/blog/como-tirar-cidadania-portuguesa", permanent: true },
      { source: "/blog/guia-definitivo-todas-as-formas-de-obter-cidadania-portuguesa-em-2026", destination: "/blog/como-tirar-cidadania-portuguesa", permanent: true },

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
      { source: "/blog/como-acompanhar-o-andamento-do-processo-de-cidadania-portuguesa", destination: "/blog/como-acompanhar-processo-cidadania-portuguesa", permanent: true },

      // Locais BR (8 posts thin) -> página fundida nova
      { source: "/blog/cidadania-portuguesa-para-brasileiros-que-moram-no-brasil-em-2026", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-sao-paulo", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-rio-de-janeiro", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-sul-do-brasil", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-belo-horizonte-e-minas-gerais", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-curitiba-e-parana", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-no-nordeste", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-brasileiros-em-brasilia-e-centro-oeste", destination: "/cidadania-portuguesa/quem-mora-no-brasil", permanent: true },

      { source: "/blog/bisnetos-via1-vs-via2-cidadania-portuguesa", destination: "/cidadania-portuguesa/bisnetos", permanent: true },
      // URLs antigas sem página equivalente -> destino mais próximo (301). Revisar com a Kathia.
      { source: "/quiz", destination: "/quiz-elegibilidade", permanent: true },
      { source: "/busca-documentos", destination: "/documentos", permanent: true },
      { source: "/termos-uso", destination: "/politica-privacidade", permanent: true },
      { source: "/blog/veto-tribunal-constitucional-dezembro-2025", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/backlog-irn-prazos-reais-2025", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/protocolo-antes-lei-1-2026-o-que-muda", destination: "/blog/como-provar-o-protocolo-antes-de-19-de-maio-de-2026", permanent: true },
      { source: "/checklist-documentos-cidadania-portuguesa-2026.pdf", destination: "/documentos", permanent: true },
      { source: "/blog/700-mil-processos-irn-o-que-significa-para-voce", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/quanto-custa-o-processo-de-cidadania-portuguesa-para-netos", destination: "/quanto-custa", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-conjuges-3-ou-6-anos-de-casamento", destination: "/cidadania-portuguesa/conjuges", permanent: true },
      { source: "/blog/checklist-completa-de-documentos-para-netos-de-portugueses", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-menores-de-idade-o-que-os-pais-precisam-saber", destination: "/cidadania-portuguesa/filhos-menores", permanent: true },
      { source: "/blog/beneficios-de-ter-passaporte-portugues-em-2026", destination: "/blog/dupla-cidadania-brasil-portugal-vantagens", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-direito-de-votar-na-europa", destination: "/blog/dupla-cidadania-brasil-portugal-vantagens", permanent: true },
      { source: "/blog/como-acelerar-o-processo-de-cidadania-portuguesa", destination: "/blog/cidadania-portuguesa-para-quem-tem-processo-parado-ha-anos", permanent: true },
      { source: "/blog/atualizacao-de-dados-no-processo-de-cidadania-ja-iniciado", destination: "/blog/como-acompanhar-processo-cidadania-portuguesa", permanent: true },
      { source: "/blog/atualizacoes-da-lei-da-nacionalidade-portuguesa-em-2026", destination: "/cidadania-portuguesa", permanent: true },
      { source: "/blog/como-usar-o-portal-eportugal-no-processo-de-cidadania", destination: "/blog/como-buscar-certidoes-portuguesas-portugal", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-descendentes-de-emigrantes", destination: "/blog/como-buscar-certidoes-portuguesas-portugal", permanent: true },
      { source: "/blog/checklist-final-antes-de-entregar-o-processo-de-cidadania-portuguesa", destination: "/documentos", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-nome-portugues-como-alterar-apos-a-aprovacao", destination: "/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-acesso-a-universidade-na-europa", destination: "/blog/dupla-cidadania-brasil-portugal-vantagens", permanent: true },
      { source: "/blog/tempo-medio-de-aprovacao-por-tipo-de-processo-em-2026", destination: "/prazos-e-acompanhamento", permanent: true },
      { source: "/blog/cidadania-portuguesa-para-descendentes-de-emigrantes-que-voltaram-a-portugal", destination: "/blog/como-buscar-certidoes-portuguesas-portugal", permanent: true },
      { source: "/blog/cidadania-portuguesa-e-acesso-a-beneficios-sociais-na-europa", destination: "/blog/dupla-cidadania-brasil-portugal-vantagens", permanent: true },
      { source: "/blog/como-manter-a-cidadania-portuguesa-ativa-apos-a-aprovacao", destination: "/blog/o-que-fazer-apos-a-aprovacao-da-cidadania-portuguesa", permanent: true },
    ];
  },
};

module.exports = nextConfig;
