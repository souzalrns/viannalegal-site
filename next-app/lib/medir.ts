/**
 * Regista um sinal no Google Analytics. Só mede quem aceitou os cookies:
 * sem consentimento o gtag não existe e nada é enviado. Nunca passar nomes,
 * e-mails, telefones ou respostas de formulários.
 *
 * `whatsapp_clique` é intenção: a pessoa pode abrir a conversa e não escrever.
 * Os outros dois só são registados depois de o envio ser aceite. Nenhum prova
 * que o escritório recebeu o contacto: esse total vem do escritório.
 */
export function medir(sinal: "whatsapp_clique" | "formulario_enviado" | "quiz_enviado") {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", sinal, { pagina: window.location.pathname });
}
