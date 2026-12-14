import { GuideThumbnail } from "@/components/guide-thumbnail";
import type { Metadata } from "next";
import { getPage, getBlogPost } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";
import { HomeViaIcon, type HomeViaIconName } from "@/components/home-via-icon";
import { CtaBand } from "@/components/page-hero";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, jsonLd } from "@/lib/schema";
import { whatsappUrl } from "@/lib/site-config";

const content = getPage("home");

export const metadata: Metadata = buildMetadata({
  path: content.routePath,
  title: content.title,
  description: content.description,
  ogType: content.ogType,
});

const TRUST: { icon: IconName; figure: string; label: string; description: string }[] = [
  {
    icon: "prazos",
    figure: "20+",
    label: "anos de advocacia",
    description: "mais de 20 anos de advocacia entre o Brasil e Portugal, 10 dedicados à nacionalidade portuguesa",
  },
  {
    icon: "processo",
    figure: "800+",
    label: "processos acompanhados",
    description: "Mais de 800 processos acompanhados",
  },
  {
    icon: "seguranca",
    figure: "OA PT",
    label: "Inscrição n.º 56666p",
    description: "Advogada inscrita na Ordem dos Advogados (OA 56666p)",
  },
];

const WHY: { icon: IconName; title: string; detail: string }[] = [
  { icon: "seguranca", title: "Segurança jurídica", detail: "Atuação ética e em conformidade com a legislação portuguesa." },
  { icon: "pesquisa", title: "Estratégia personalizada", detail: "Análise individual e orientação adequada à sua realidade." },
  { icon: "filhos", title: "Acompanhamento próximo", detail: "Comunicação clara e suporte durante todo o processo." },
  { icon: "legislacao", title: "Experiência comprovada", detail: "Mais de 20 anos de advocacia entre o Brasil e Portugal." },
];

const VIAS: { title: string; icon: HomeViaIconName; href: string; description: string }[] = [
  { title: "Netos", icon: "netos", href: "/cidadania-portuguesa/netos", description: "Cidadania por origem familiar" },
  { title: "Bisnetos", icon: "descendencia", href: "/cidadania-portuguesa/bisnetos", description: "Regime de descendência" },
  { title: "Casamento e união estável", icon: "casamento", href: "/cidadania-portuguesa/conjuges", description: "Cidadania por vínculo familiar" },
  { title: "Residência", icon: "residencia", href: "/cidadania-portuguesa/residencia", description: "Residência legal em Portugal" },
  { title: "Documentos", icon: "documentos", href: "/documentos", description: "Certidões, transcrições e averbações" },
];

const ETAPAS: { title: string; description: string; icon: IconName }[] = [
  { title: "Análise inicial", description: "Avaliação do seu caso e definição da estratégia.", icon: "pesquisa" },
  { title: "Documentação", description: "Orientação e preparação de todos os documentos.", icon: "documentos" },
  { title: "Processo", description: "Acompanhamento jurídico junto às autoridades competentes.", icon: "legislacao" },
  { title: "Conclusão", description: "Suporte até à decisão final e próximos passos.", icon: "processo" },
];

const RECURSOS = [
  {
    entry: getBlogPost("como-tirar-cidadania-portuguesa"),
    title: "Como tirar a cidadania portuguesa: guia completo",
    image: "guia-arcadas",
    action: "Guia prático",
  },
  {
    entry: getPage("quanto-custa"),
    title: "Custos da cidadania portuguesa: taxas e emolumentos",
    image: "guia-certidoes",
    action: "Leia mais",
  },
  {
    entry: getPage("prazos-e-acompanhamento"),
    title: "Prazos da cidadania portuguesa: o que esperar",
    image: "guia-portugal",
    action: "Leia mais",
  },
];
const documents = getPage("documentos");

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationSchema())} />
      <main className="home">
      <section className="hero hero-mockup">
        <div className="container-width hero-grid">
          <div className="hero-copy">
            <p className="hero-tagline">Cidadania Portuguesa</p>
            <h1 className="hero-title">{content.h1}</h1>
            <p className="hero-lead">
              A herança que nenhum inventário divide. Descubra a via que pode se aplicar ao seu caso e conte com acompanhamento jurídico perante as autoridades portuguesas.
            </p>
          </div>
          <div className="hero-actions">
            <div className="hero-ctas">
              <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                Falar com a Kathia
              </a>
              <a className="btn btn-outline" href="/quiz-elegibilidade">
                Veja se tem direito
              </a>
            </div>
            <ul className="hero-trust">
              {TRUST.map(({ icon, figure, label }) => (
                <li key={figure}>
                  <span className="home-fact-display">
                    <Icon name={icon} size={29} />
                    <strong>{figure}</strong>
                    <span>{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="hero-photo">
            <picture>
              <img
                src="/kathia-vianna.jpg"
                alt="Kathia Vianna, advogada inscrita na Ordem dos Advogados de Portugal"
                width={800}
                height={873}
                fetchPriority="high"
              />
            </picture>
            <figcaption>
              <strong>Kathia Vianna</strong>
              <span>Advogada · Ordem dos Advogados · Inscrição n.º 56666p</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-ivory home-vias" aria-labelledby="vias-titulo">
        <div className="container-width">
          <div className="section-head">
            <p className="home-section-kicker">O seu caminho para Portugal</p>
            <h2 id="vias-titulo">Qual é o seu vínculo com Portugal?</h2>
            <p>Escolha o seu vínculo com Portugal e veja requisitos, documentos e etapas.</p>
          </div>
          <ul className="vias-grid">
            <li className="via-family">
              <div className="via-card">
                <span className="via-icon"><HomeViaIcon name="filhos" /></span>
                <span className="via-label">Filhos</span>
                <div className="via-options">
                  <a href="/cidadania-portuguesa/filhos-menores">Filhos menores</a>
                  <a href="/cidadania-portuguesa/filhos-maiores">Filhos maiores</a>
                </div>
              </div>
            </li>
            {VIAS.map(({ title, href, icon, description }) => (
              <li key={href}>
                <a href={href} className="via-card">
                  <span className="via-icon"><HomeViaIcon name={icon} /></span>
                  <span className="via-label">{title}</span>
                  <span className="via-description">{description}</span>
                  <span className="via-go" aria-hidden="true">
                    <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" focusable="false"><path d="M2 7h15m-4.5-4.5L17 7l-4.5 4.5" /></svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="vias-more"><a href="/cidadania-portuguesa">Ver o mapa completo das vias</a> · <a href="/quiz-elegibilidade">Fazer o teste de elegibilidade</a></p>
        </div>
      </section>

      <section className="home-story" aria-labelledby="historia-titulo">
        <div className="container-width">
          <div className="story">
            <div className="story-media">
              <img src="/design/mockup/heranca.webp" alt="" width={468} height={190} loading="lazy" />
            </div>
            <div className="story-copy">
              <p className="home-story-kicker">Mais do que um processo</p>
              <h2 id="historia-titulo">A cidadania é também uma história de família.</h2>
              <p>Recuperar a nacionalidade portuguesa é preservar origens, reforçar laços e abrir novas oportunidades para as próximas gerações.</p>
              <div className="home-story-links">
                <a href="/blog/como-tirar-cidadania-portuguesa">Ler o guia de cidadania portuguesa <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-stages" aria-labelledby="fases-titulo">
        <div className="container-width">
          <div className="section-head">
            <h2 id="fases-titulo">Como funciona o acompanhamento jurídico</h2>
          </div>
          <ol className="steps">
            {ETAPAS.map(({ title, description, icon }, i) => (
              <li key={title}>
                <span className="step-icon"><Icon name={icon} size={32} /></span>
                <span className="step-title">{i + 1}. {title}</span>
                <span className="step-description">{description}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section why" aria-labelledby="why-titulo">
        <div className="container-width">
          <div className="section-head">
            <h2 id="why-titulo">Por que escolher a ViannaLegal?</h2>
            <p>União de experiência, rigor jurídico e atendimento personalizado em Portugal.</p>
          </div>
          <ul className="why-grid">
            {WHY.map(({ icon, title, detail }) => (
              <li className="why-item" key={title}>
                <Icon name={icon} size={36} />
                <span><strong>{title}</strong> {detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-resources" aria-labelledby="home-resources-title">
        <div className="container-width">
          <div className="home-resources-heading">
            <div>
              <h2 id="home-resources-title">Conteúdo para decidir com segurança</h2>
              <p>Guias, análises e informações atualizadas sobre cidadania portuguesa.</p>
            </div>
            <a href="/blog">Ver todos os artigos →</a>
          </div>
          <ul className="resources">
            {RECURSOS.map(({ entry, title, image, action }) => (
              <li key={entry.routePath}>
                <a className="resource-card" href={entry.routePath}>
                  <GuideThumbnail image={image} width={128} height={92} />
                  <div className="resource-card-body">
                    <h3>{title}</h3>
                    <span className="home-resource-link">{action} <span aria-hidden="true">→</span></span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand whatsapp={whatsappUrl()} home />

      <details className="home-prose">
          <summary>Saiba mais</summary>
          <div className="home-editorial-notes">
            <p>Atualizado com a Lei Orgânica 1/2026</p>
            <p>Cidadania Portuguesa — a herança que nenhum inventário divide.</p>
            {TRUST.map(({ description }) => <p key={description}>{description}</p>)}
          </div>
          <div className="answer-block">{content.answerBlock}</div>
          <p>O portal da Justiça mostra quatro fases do pedido: Submetido, Em análise, Para decisão e Concluído. <a href="/blog/como-acompanhar-processo-cidadania-portuguesa">Como acompanhar o processo</a></p>
          <ul className="home-resource-summaries">
            {[...RECURSOS.map(({ entry }) => entry), documents].map(entry => (
              <li key={entry.routePath}><a href={entry.routePath}>{entry.h1}</a> · {entry.description}</li>
            ))}
          </ul>
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </details>

      </main>
    </>
  );
}
