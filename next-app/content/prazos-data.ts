// ViannaLegal — FONTE ÚNICA dos prazos do IRN.
// Quadros de outubro de 2026 (Arquivo Central do Porto e Conservatória dos Registos Centrais),
// compilados em cidadaniaevisto.com.br (atualizado em 19/11/2026).
// Para mudar um prazo, altere SÓ aqui: a tabela, os textos (.mdx), as páginas das vias e o quiz leem daqui.
//
// Nos textos usa-se o marcador {{prazo:chave}}, ex.: {{prazo:netos-maiores}} -> "36 a 56 meses".
// {{prazo:chave x2}} soma duas vezes o mesmo prazo (cadeias de dois processos).
// {{prazos:tabela}} gera a tabela completa.

export interface PrazoRow {
  key: string;
  label: string;
  acp: number | null; // Arquivo Central do Porto, em meses
  crc: number | null; // Conservatória dos Registos Centrais, em meses
  /** Texto fixo quando o prazo não vem dos quadros numéricos. */
  texto?: string;
  nota?: string;
}

export const PRAZOS: PrazoRow[] = [
  { key: "filhos-menores-inscricao", label: "Filhos menores — inscrição", acp: 4, crc: 3 },
  { key: "filhos-menores-transcricao", label: "Filhos menores — transcrição", acp: 11, crc: 12 },
  { key: "filhos-maiores-inscricao", label: "Filhos maiores — inscrição", acp: 7, crc: 34 },
  { key: "filhos-maiores-transcricao", label: "Filhos maiores — transcrição", acp: 15, crc: 53 },
  { key: "netos-menores", label: "Netos menores", acp: 6, crc: 6 },
  { key: "netos-maiores", label: "Netos maiores", acp: 36, crc: 56 },
  { key: "casamento", label: "Casamento", acp: null, crc: 59 },
  { key: "uniao-de-facto", label: "União de facto", acp: null, crc: 59 },
  {
    key: "transcricao-casamento",
    label: "Transcrição de casamento (etapa prévia; prazo da atuação do escritório)",
    acp: null,
    crc: null,
    texto: "1 a 4 meses",
  },
  { key: "naturalizacao", label: "Naturalização por residência (todos os países)", acp: 33, crc: 27 },
];

// Chaves compostas: união dos valores de várias linhas.
const GRUPOS: Record<string, string[]> = {
  "filhos-menores": ["filhos-menores-inscricao", "filhos-menores-transcricao"],
  "casamento-e-uniao": ["casamento", "uniao-de-facto"],
};

function valores(keys: string[]): number[] {
  const out: number[] = [];
  for (const k of keys) {
    const r = PRAZOS.find((p) => p.key === k);
    if (!r) throw new Error(`Prazo desconhecido: "${k}" (ver content/prazos-data.ts)`);
    if (r.acp != null) out.push(r.acp);
    if (r.crc != null) out.push(r.crc);
  }
  return out;
}

function formata(min: number, max: number): string {
  return min === max ? `${min} meses` : `${min} a ${max} meses`;
}

export function prazo(key: string, vezes = 1): string {
  const row = PRAZOS.find((p) => p.key === key);
  if (row?.texto && vezes === 1) return row.texto;
  const v = valores(GRUPOS[key] ?? [key]);
  if (v.length === 0) throw new Error(`Prazo sem valores numéricos: "${key}"`);
  return formata(Math.min(...v) * vezes, Math.max(...v) * vezes);
}

export function tabelaMarkdown(): string {
  const cel = (n: number | null, texto?: string) => (texto ? "—" : n == null ? "—" : `${n} meses`);
  const linhas = PRAZOS.map((r) => {
    const crc = r.texto ? `${r.texto}*` : cel(r.crc);
    return `| ${r.label} | ${cel(r.acp, r.texto)} | ${crc} |`;
  });
  linhas.push("| Bisnetos (Art. 6.º n.º 8, naturalização) | Sem prazo divulgado | Sem prazo divulgado |");
  return ["| Via | ACP (Porto) | CRC (Lisboa) |", "|---|---|---|", ...linhas].join("\n");
}

/** Substitui os marcadores {{prazo:...}} e {{prazos:tabela}} em qualquer texto. */
export function resolverPrazos(texto: string): string {
  return texto
    .replace(/\{\{prazos:tabela\}\}/g, () => tabelaMarkdown())
    .replace(/\{\{prazo:([a-z0-9-]+)(?: x(\d+))?\}\}/g, (_m, k: string, x?: string) =>
      prazo(k, x ? Number(x) : 1)
    );
}

/** Aplica resolverPrazos a todas as strings de uma estrutura (usado nas vias e no quiz). */
export function resolverPrazosEm<T>(valor: T): T {
  if (typeof valor === "string") return resolverPrazos(valor) as unknown as T;
  if (Array.isArray(valor)) return valor.map((v) => resolverPrazosEm(v)) as unknown as T;
  if (valor && typeof valor === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor as Record<string, unknown>)) o[k] = resolverPrazosEm(v);
    return o as T;
  }
  return valor;
}
