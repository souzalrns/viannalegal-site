/* Gerado a partir de docs/design/viannalegal-v2/assets/icons (SVG 32x32, stroke 1.5, currentColor). */
import type { SVGProps } from "react";

const PATHS: Record<string, string> = {
  "biblioteca": "<path d=\"M3 6c5-2 9-1 13 2 4-3 8-4 13-2v21c-5-2-9-1-13 2-4-3-8-4-13-2zM16 8v21M7 12l5 1m-5 5 5 1m8-6 5-1m-5 7 5-1\"/>",
  "casamento": "<circle cx=\"12\" cy=\"17\" r=\"8\"/><circle cx=\"21\" cy=\"17\" r=\"8\"/><path d=\"m9 9 3-4 3 4\"/>",
  "consulta": "<path d=\"M4 5h24v18H15l-7 6v-6H4zM9 11h14M9 16h10\"/>",
  "contacto": "<rect x=\"3\" y=\"7\" width=\"26\" height=\"19\" rx=\"2\"/><path d=\"m4 9 12 10L28 9\"/>",
  "custos": "<rect x=\"7\" y=\"3\" width=\"18\" height=\"26\" rx=\"2\"/><path d=\"M11 7h10v5H11zM11 17h2m6 0h2m-10 5h2m6 0h2m-10 4h2m6 0h2\"/>",
  "descendencia": "<circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"7\" cy=\"26\" r=\"3\"/><circle cx=\"25\" cy=\"26\" r=\"3\"/><path d=\"M16 8v8M7 23v-7h18v7\"/>",
  "documentos": "<path d=\"M8 3h12l7 7v19H8zM20 3v8h7M12 16h11m-11 5h11m-11 4h7\"/>",
  "filhos": "<circle cx=\"16\" cy=\"8\" r=\"3\"/><circle cx=\"16\" cy=\"21\" r=\"3\"/><path d=\"M16 11v7M9 29v-2a7 7 0 0 1 14 0v2\"/>",
  "genealogia": "<rect x=\"12\" y=\"3\" width=\"8\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"23\" width=\"8\" height=\"6\" rx=\"1\"/><rect x=\"21\" y=\"23\" width=\"8\" height=\"6\" rx=\"1\"/><path d=\"M16 10v7H7v6m9-6h9v6\"/>",
  "legislacao": "<path d=\"M16 5v23M9 28h14M5 10h22M8 10 3 21h10L8 10zm16 0-5 11h10l-5-11z\"/><circle cx=\"16\" cy=\"4\" r=\"2\"/>",
  "netos": "<circle cx=\"16\" cy=\"5\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/><circle cx=\"16\" cy=\"27\" r=\"3\"/><path d=\"M16 8v5m0 6v5\"/>",
  "pesquisa": "<circle cx=\"13\" cy=\"13\" r=\"9\"/><path d=\"m20 20 9 9\"/>",
  "prazos": "<circle cx=\"16\" cy=\"16\" r=\"12\"/><path d=\"M16 8v9l6 3M16 4v2m12 10h-2M16 28v-2M4 16h2\"/>",
  "processo": "<rect x=\"6\" y=\"5\" width=\"21\" height=\"24\" rx=\"2\"/><path d=\"M12 5V3h9v5h-9zM10 15l2 2 4-5m3 3h5M10 23l2 2 4-5m3 3h5\"/>",
  "residencia": "<path d=\"m3 15 13-11 13 11M6 13v15h20V13M13 28V18h6v10\"/>",
  "seguranca": "<path d=\"m16 3 12 5v9c0 6-6 10-12 13C10 27 4 23 4 17V8zM10 16l4 4 8-9\"/>",
};

export type IconName = "biblioteca" | "casamento" | "consulta" | "contacto" | "custos" | "descendencia" | "documentos" | "filhos" | "genealogia" | "legislacao" | "netos" | "pesquisa" | "prazos" | "processo" | "residencia" | "seguranca";

export function Icon({ name, size = 32, title, ...rest }: { name: IconName; size?: number; title?: string } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
      dangerouslySetInnerHTML={{ __html: (title ? `<title>${title}</title>` : "") + PATHS[name] }}
    />
  );
}
