import styles from "./editorial-guide.module.css";
import type { ContentPiece } from "@/lib/content";
import { formatDatePt } from "@/lib/format";

export function EditorialGuide({ content }: { content: ContentPiece }) {
  const sections: { id: string; label: string; topics: { id: string; label: string }[] }[] = [];
  const html = content.bodyHtml.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (original, level: string, heading: string) => {
    const label = heading.replace(/<[^>]*>/g, "");
    if (level === "2") {
      const id = "capitulo-" + (sections.length + 1);
      sections.push({ id, label, topics: [] });
      return `<h2 id="${id}">${heading}</h2>`;
    }

    const section = sections[sections.length - 1];
    if (!section) return original;
    const id = section.id + "-topico-" + (section.topics.length + 1);
    section.topics.push({ id, label });
    return `<h3 id="${id}">${heading}</h3>`;
  });
  const index = sections.map(({ id, label, topics }) => (
    <li key={id}>
      <a href={"#" + id}>{label}</a>
      {topics.length > 0 && (
        <ul className={styles.subindex}>
          {topics.map((topic) => <li key={topic.id}><a href={"#" + topic.id}>{topic.label}</a></li>)}
        </ul>
      )}
    </li>
  ));
  return (
    <div className={styles.guide}>
      <header className={styles.cover}>
        <div className={styles.coverInner}>
          <p className={styles.eyebrow}>Biblioteca jurídica · Guia de referência</p>
          <h1>{content.h1}</h1>
          <p>{content.description}</p>
          <div className={styles.meta}>
            {content.author?.includes("Kathia") && <img src="/kathia-vianna.webp" width={52} height={52} alt="" />}
            <span><a href="/quem-somos">{content.author ?? "ViannaLegal"}</a> · Atualizado em {formatDatePt(content.dateModified ?? content.datePublished)}</span>
          </div>
        </div>
      </header>
      <nav className={styles.crumb} aria-label="Localização"><a href="/">Início</a> / <a href="/blog">Biblioteca jurídica</a> / Guia de cidadania</nav>
      <div className={styles.grid}>
        <nav className={styles.index} aria-label="Índice do guia">
          <p className={styles.eyebrow}>Índice do guia</p><ol>{index}</ol>
        </nav>
        <div className={styles.reading}>
          <details className={styles.mobileIndex}><summary>Índice do guia</summary><ol>{index}</ol></details>
          <div className="answer-block">{content.answerBlock}</div>
          <article dangerouslySetInnerHTML={{ __html: html }} />
          {content.faq.length > 0 && content.faqFromBody.length === 0 && <section aria-label="Perguntas frequentes"><h2>Perguntas frequentes</h2>{content.faq.map(item => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</section>}
        <p className="meta-line">Conteúdo informativo — não substitui a análise jurídica individual.</p>
        </div>
        <aside className={styles.context}>
          <p className={styles.eyebrow}>Recursos relacionados</p>
          <ul><li><a href="/documentos">Documentos necessários</a></li><li><a href="/quanto-custa">Taxas oficiais</a></li><li><a href="/prazos-e-acompanhamento">Prazos e acompanhamento</a></li></ul>
          <div className={styles.resource}><h2>Qual é a sua via?</h2><p>Conheça as vias de nacionalidade e os requisitos aplicáveis.</p><a className="btn btn-gold" href="/cidadania-portuguesa">Consultar as vias</a></div>
        </aside>
      </div>
    </div>
  );
}
