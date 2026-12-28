/**
 * Regista um contacto no Google Analytics. Só mede quem aceitou os cookies:
 * sem consentimento o gtag não existe e nada é enviado. Nunca passar nomes,
 * e-mails, telefones ou respostas de formulários.
 */
export function medirContacto(canal: "whatsapp" | "formulario" | "quiz") {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", "contacto", { canal, pagina: window.location.pathname });
}
