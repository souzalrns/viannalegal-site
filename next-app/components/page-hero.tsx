import type { ReactNode } from "react";
import { EditorialImage, type ImageId } from "@/components/responsive-image";
import { Icon, type IconName } from "@/components/icons";

export type Crumb = { label: string; href?: string };

/** Faixa de abertura das páginas internas (mockups 02, 03, 04, 09): trilho, rótulo, título, resposta curta, imagem. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  crumbs?: Crumb[];
  image?: ImageId;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      {image && (
        <div className="page-hero-media" aria-hidden="true">
          <EditorialImage id={image} sizes="50vw" priority />
        </div>
      )}
      <div className="container-width page-hero-inner">
        {crumbs && (
          <nav className="page-hero-crumbs" aria-label="Localização">
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && " / "}
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <div className="answer-block">{lead}</div>}
        {children}
      </div>
    </header>
  );
}

const FACTS: [IconName, string, string][] = [
  ["prazos", "20+", "anos de advocacia entre o Brasil e Portugal"],
  ["processo", "800+", "processos acompanhados"],
  ["seguranca", "OA 56666p", "Inscrita na Ordem dos Advogados de Portugal"],
  ["residencia", "Presença em Portugal", "Atendimento direto e acompanhamento local"],
];

/** Faixa de credenciais (mockups 01 e 02), só com factos já publicados no site. */
export function CredentialStrip() {
  return (
    <section className="cred-strip" aria-label="Credenciais da advogada">
      <ul className="container-width">
        {FACTS.map(([icon, big, small]) => (
          <li key={big}>
            <Icon name={icon} size={32} />
            <span>
              <strong>{big}</strong>
              <small>{small}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const ITEMS: [string, IconName, string, string][] = [
  ["requisitos", "legislacao", "Requisitos", "Quem pode pedir"],
  ["documentos", "documentos", "Documentos", "O que reunir para o pedido"],
  ["etapas", "processo", "Etapas e prazos", "Do pedido à decisão"],
  ["perguntas", "consulta", "Perguntas frequentes", "Respostas sobre esta via"],
];

/** Faixa de atalhos com ícone (mockup 03) sobre as âncoras que já existem nas páginas de via. */
export function ServiceStrip() {
  return (
    <nav className="cred-strip service-strip" aria-label="Nesta página">
      <ul className="container-width">
        {ITEMS.map(([id, icon, label, detail]) => (
          <li key={id}>
            <a href={`#${id}`}>
              <Icon name={icon} size={32} />
              <span className="icon-copy"><strong>{label}</strong><small>{detail}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CtaBand({ whatsapp, home = false }: { whatsapp: string; home?: boolean }) {
  return (
    <section className={home ? "cta-final cta-band home-contact" : "cta-final cta-band"}>
      <div className="band-media" aria-hidden="true">
        {!home && <EditorialImage id="patrimonio-urbano" sizes="100vw" />}
      </div>
      <div className="container-width">
        <h2>{home ? "Vamos conhecer a sua história?" : "Falar com a Kathia"}</h2>
        {home && <p>Fale diretamente com a advogada e receba uma orientação segura e personalizada sobre a sua situação.</p>}
        <div className="hero-ctas">
          <a className="btn btn-gold" href={whatsapp} target="_blank" rel="noopener noreferrer">
            {home ? "Entrar em contacto" : "Falar com a Kathia"}
          </a>
          {!home && <a className="btn btn-outline" href="/quiz-elegibilidade">Veja se tem direito</a>}
        </div>
      </div>
    </section>
  );
}

const MARCOS = [
  { ano: "2004", titulo: "Início da carreira no Brasil" },
  {
    ano: "2017",
    titulo: "Inscrição na Ordem dos Advogados de Portugal",
    detalhe: "OA n.º 56666p, com atuação presencial nas Conservatórias e Tribunais portugueses.",
  },
  {
    ano: "Hoje",
    titulo: "Mais de 800 processos de nacionalidade acompanhados",
    detalhe: "Atuação entre o Brasil e Portugal.",
  },
];

/** Trajetória e frase (mockup 02). Datas confirmadas pela advogada/Ordem; frase sem atribuição. */
export function ProfileTimeline() {
  return (
    <section className="section profile-timeline" aria-labelledby="trajetoria-titulo">
      <div className="container-width profile-timeline-grid">
        <div>
          <h2 id="trajetoria-titulo">Trajetória profissional</h2>
          <ol className="timeline">
            {MARCOS.map(({ ano, titulo, detalhe }) => (
              <li key={ano}>
                <strong>{ano}</strong>
                <span className="icon-copy">
                  <strong>{titulo}</strong>
                  {detalhe && <small>{detalhe}</small>}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <figure className="pullquote">
          <div className="profile-quote-image" aria-hidden="true" />
          <blockquote>Acompanha cada família do primeiro contato até à certidão de nascimento portuguesa.</blockquote>
        </figure>
      </div>
    </section>
  );
}

const AREAS: [IconName, string, string, string][] = [
  ["filhos", "Cidadania por descendência", "Filhos, netos e bisnetos", "/cidadania-portuguesa"],
  ["casamento", "Casamento e união estável", "Cidadania por vínculo familiar", "/cidadania-portuguesa/conjuges"],
  ["residencia", "Residência", "Residência legal em Portugal", "/cidadania-portuguesa/residencia"],
  ["documentos", "Documentos e pesquisa genealógica", "Certidões, transcrições e averbações", "/documentos"],
];

export function ProfileAreas() {
  return (
    <section className="section section-ivory" aria-labelledby="areas-titulo">
      <div className="container-width">
        <div className="section-head"><h2 id="areas-titulo">Áreas de atuação</h2></div>
        <ul className="vias-grid areas-grid">
          {AREAS.map(([icon, label, detail, href]) => (
            <li key={href}>
              <a href={href} className="via-card">
                <span className="via-icon"><Icon name={icon} size={40} /></span>
                <span className="icon-copy"><strong className="via-label">{label}</strong><small>{detail}</small></span>
                <span className="via-go" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
