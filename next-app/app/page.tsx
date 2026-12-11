import type { Metadata } from "next";
import { getPage, getBlogPost } from "@/lib/content";
import { Icon, type IconName } from "@/components/icons";
import { HomeViaIcon, type HomeViaIconName } from "@/components/home-via-icon";
import { EditorialImage, type ImageId } from "@/components/responsive-image";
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

const WHY: [IconName, string][] = [
  ["seguranca", "Advogada inscrita na Ordem dos Advogados de Portugal"],
  ["residencia", "Atuação presencial nas Conservatórias portuguesas"],
  ["processo", "Acompanhamento do processo nas quatro fases do portal da Justiça (Submetido, Em análise, Para decisão, Concluído) e das notificações"],
  ["legislacao", "Atualizada com a Lei Orgânica 1/2026"],
];

const VIAS: { title: string; icon: HomeViaIconName; href: string; description: string }[] = [
  { title: "Netos", icon: "netos", href: "/cidadania-portuguesa/netos", description: "Cidadania por origem familiar" },
  { title: "Bisnetos", icon: "descendencia", href: "/cidadania-portuguesa/bisnetos", description: "Regime de descendência" },
  { title: "Casamento e união estável", icon: "casamento", href: "/cidadania-portuguesa/conjuges", description: "Cidadania por vínculo familiar" },
  { title: "Residência", icon: "residencia", href: "/cidadania-portuguesa/residencia", description: "Residência legal em Portugal" },
  { title: "Documentos", icon: "documentos", href: "/documentos", description: "Certidões, transcrições e averbações" },
];

const FASES: [string, IconName][] = [
  ["Submetido", "documentos"],
  ["Em análise", "pesquisa"],
  ["Para decisão", "legislacao"],
  ["Concluído", "processo"],
];

const RECURSOS: { href: string; title: string; text: string; img: ImageId }[] = [
  ...["como-tirar-cidadania-portuguesa", "como-acompanhar-processo-cidadania-portuguesa"].map((slug, i) => {
    const post = getBlogPost(slug);
    return { href: post.routePath, title: post.h1, text: post.description, img: (["pesquisa-origens", "organizacao-processos"] as ImageId[])[i] };
  }),
  (() => {
    const page = getPage("documentos");
    return { href: page.routePath, title: page.h1, text: page.description, img: "materiais-juridicos" as ImageId };
  })(),
];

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
              A dupla cidadania é o presente que você deixa para os filhos, passando de geração em geração.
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
              <source srcSet="/kathia-vianna.webp" type="image/webp" />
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

      <section className="home-story" aria-label="Biblioteca jurídica">
        <div className="container-width">
          <div className="story">
            <div className="story-media">
              <img src="/design/mockup/heranca.webp" alt="" width={468} height={190} loading="lazy" />
            </div>
            <div className="story-copy">
              <h2>Guia de cidadania portuguesa</h2>
              <p>Conheça as vias de nacionalidade, os documentos e as etapas do pedido.</p>
              <p><a className="btn btn-gold" href="/blog/como-tirar-cidadania-portuguesa">Consultar o guia completo</a></p>
              <p><a href="/blog">Biblioteca jurídica</a></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-stages" aria-labelledby="fases-titulo">
        <div className="container-width">
          <div className="section-head">
            <h2 id="fases-titulo">Acompanhe o pedido no portal da Justiça</h2>
            <p>São as quatro fases que o portal mostra. <a href="/blog/como-acompanhar-processo-cidadania-portuguesa">Como acompanhar o processo</a></p>
          </div>
          <ol className="steps">
            {FASES.map(([f, icon], i) => (
              <li key={f}>
                <span className="step-icon"><Icon name={icon} size={32} /></span>
                <span className="step-n">Fase {i + 1}</span>
                <span className="step-title">{f}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section why" aria-labelledby="why-titulo">
        <div className="container-width">
          <div className="section-head">
            <h2 id="why-titulo">Por que a ViannaLegal</h2>
          </div>
          <ul className="why-grid">
            {WHY.map(([icon, text]) => (
              <li className="why-item" key={text}>
                <Icon name={icon} size={36} />
                <strong>{text}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section home-resources" aria-labelledby="home-resources-title">
        <div className="container-width">
          <div className="home-resources-heading">
            <h2 id="home-resources-title">Conteúdo para decidir com segurança</h2>
            <a href="/blog">Ver todos os artigos →</a>
          </div>
          <ul className="resources">
            {RECURSOS.map((r) => (
              <li key={r.href}>
                <a className="resource-card" href={r.href}>
                  <EditorialImage id={r.img} sizes="(min-width: 768px) 33vw, 100vw" />
                  <div className="resource-card-body">
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="home-prose">
          <div className="home-editorial-notes">
            <p>Atualizado com a Lei Orgânica 1/2026</p>
            <p>Cidadania Portuguesa — a herança que nenhum inventário divide.</p>
            <p>Atuação presencial em Portugal</p>
            {TRUST.map(({ description }) => <p key={description}>{description}</p>)}
          </div>
          <div className="answer-block">{content.answerBlock}</div>
        <article dangerouslySetInnerHTML={{ __html: content.bodyHtml }} />
      </div>

      </main>
    </>
  );
}
