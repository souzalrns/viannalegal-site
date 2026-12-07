/** Contactos e textos de WhatsApp — iguais aos do site atual (src/config/site.ts). */
export const WHATSAPP_NUMBER = "351913134260";
export const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site e quero avaliar o meu caso para cidadania portuguesa.";

export function whatsappUrl(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: "Quem sou", href: "/quem-somos" },
  { label: "Cidadania", href: "/cidadania-portuguesa" },
  { label: "Quanto Custa", href: "/quanto-custa" },
  { label: "Documentos", href: "/documentos" },
  { label: "Biblioteca jurídica", href: "/blog" },
  { label: "Legislação", href: "/lei" },
  { label: "Elegibilidade", href: "/quiz-elegibilidade", highlight: true },
  { label: "Contato", href: "/contato" },
] as const;
