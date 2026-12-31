// Ao enviar, o formulário desaparece e a página encolhe: leva a confirmação para a vista e para o leitor de ecrã.
export function mostrarConfirmacao(el: HTMLElement | null) {
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "center", behavior: "instant" });
}
