import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { jsonLd, breadcrumbSchema } from "@/lib/schema";
import { QuizApp } from "@/components/quiz-app";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = buildMetadata({
  path: "/quiz-elegibilidade",
  title: "Quiz — Tenho Direito à Cidadania Portuguesa? | ViannaLegal",
  description:
    "Responda 5 perguntas e veja em 2 minutos qual via de cidadania portuguesa pode se aplicar ao seu caso. Atualizado com a Lei Orgânica 1/2026.",
  ogType: "website",
});

export default function QuizPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Quiz de Elegibilidade para Cidadania Portuguesa",
    description:
      "Ferramenta interativa que ajuda a identificar a via mais adequada de cidadania portuguesa conforme o perfil do usuário.",
    url: "https://viannalegal.com.br/quiz-elegibilidade",
  };

  return (
    <main className="quiz-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Quiz de elegibilidade", path: "/quiz-elegibilidade" }]))} />
    <PageHero eyebrow="Teste de elegibilidade" title="Você tem direito à cidadania portuguesa?" image="heranca-chave" crumbs={[{label:"Início",href:"/"},{label:"Elegibilidade"}]} lead={<>Responda algumas perguntas e descubra qual é o caminho mais adequado para o seu caso — leva cerca de 2 minutos. O resultado é indicativo; a Kathia Vianna confirma o seu caso específico depois.</>}>
      <ul className="quiz-hero-points" aria-label="Como funciona">
        <li><Icon name="prazos" /><span><strong>Cerca de 2 minutos</strong> Perguntas sobre o seu caso.</span></li>
        <li><Icon name="processo" /><span><strong>Resultado indicativo</strong> Veja as vias que podem aplicar-se.</span></li>
        <li><Icon name="consulta" /><span><strong>Análise individual</strong> Confirme o seu caso com a Kathia Vianna.</span></li>
      </ul>
    </PageHero>
    <section className="quiz-panel" aria-label="Questionário">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <QuizApp />
    </section>
    </main>
  );
}
