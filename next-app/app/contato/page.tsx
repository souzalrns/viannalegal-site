import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema, jsonLd, breadcrumbSchema } from "@/lib/schema";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = buildMetadata({
  path: "/contato",
  title: "Contato | Cidadania Portuguesa",
  description:
    "Fale com a ViannaLegal sobre o seu processo de cidadania portuguesa. Contato por formulário, e-mail ou WhatsApp.",
  ogType: "website",
});

export default function ContatoPage() {
  return (
    <main className="contact-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Contato", path: "/contato" }]))} />
      <PageHero
        eyebrow="Contato"
        title="Entre em contato"
        image="pesquisa-juridica"
        crumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
        lead={<>Como posso falar com a ViannaLegal? Preencha o formulário abaixo com o seu caso — a Kathia Vianna lê a sua mensagem e responde pelos canais indicados. Se preferir, fale pelo WhatsApp.</>}
      >
        <ul className="contact-hero-points" aria-label="Canais e atendimento">
          <li><Icon name="consulta" /><a className="icon-copy" href="#formulario-contacto"><strong>Avaliação do seu caso</strong><small>Conte a sua situação no formulário</small></a></li>
          <li><img className="contact-portrait" src="/kathia-vianna.webp" width={52} height={52} alt="" /><a className="icon-copy" href="/quem-somos"><strong>Kathia Vianna</strong><small>Ordem dos Advogados · n.º 56666p</small></a></li>
          <li><Icon name="contacto" /><a className="icon-copy" href="#whatsapp-contacto"><strong>Atendimento por WhatsApp</strong><small>Consulte o número e o horário</small></a></li>
        </ul>
      </PageHero>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          webPageSchema({
            headline: "Contato ViannaLegal",
            description: "Fale com a ViannaLegal sobre o seu processo de cidadania portuguesa.",
            path: "/contato",
            type: "ContactPage",
          })
        )}
      />

      <section className="contact-panel" id="formulario-contacto" aria-labelledby="formulario-contacto-titulo">
        <h2 id="formulario-contacto-titulo"><Icon name="processo" /> Formulário</h2>
        <ContactForm />
      </section>
      <aside className="contact-channel" id="whatsapp-contacto">
        <h2><Icon name="consulta" /> WhatsApp</h2>
        <p>
          <a href="https://wa.me/351913134260" target="_blank" rel="noopener noreferrer">
            +351 913 134 260
          </a>{" "}
          — Segunda a sexta, 9h às 18h.
        </p>
        <a href="/quem-somos">Kathia Vianna · OA n.º 56666p</a>
      </aside>
    </main>
  );
}
