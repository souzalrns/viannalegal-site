export const GA_ID = "G-HLQ0ZPK4BP";
export const CHAVE = "vl-cookie-consent";

export type Escolha = "granted" | "denied";

// Só é usada quando o navegador não deixou guardar a escolha: vale nesta página.
let naPagina: Escolha | null = null;

function guardada(): Escolha | null {
  try {
    const v = localStorage.getItem(CHAVE);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/** Escolha em vigor agora. Lida sempre de novo, para valer o que mudou noutro separador. Uma recusa ganha sempre. */
export function escolhaVigente(): Escolha | null {
  const g = guardada();
  return g === "denied" || naPagina === "denied" ? "denied" : (naPagina ?? g);
}

/** Guarda a escolha. Devolve `false` se só ficou nesta página. */
export function guardarEscolha(c: Escolha): boolean {
  try {
    localStorage.setItem(CHAVE, c);
    naPagina = null;
    return true;
  } catch {
    naPagina = c;
    try {
      localStorage.removeItem(CHAVE); // não deixar um «aceito» antigo sobreviver a uma recusa
    } catch {
      /* sem armazenamento */
    }
    return false;
  }
}

/** Interruptor oficial do Google Analytics: desligado, a biblioteca já carregada não envia nada. */
export function acertarAnalytics() {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = escolhaVigente() !== "granted";
}
