import type { ReactNode } from "react";

const drawings = {
  filhos: (
    <>
      <circle cx="13" cy="8" r="5" />
      <circle cx="30" cy="16" r="3.5" />
      <path d="M2 30v-5c0-5.3 4.5-9 11-9 4.5 0 7.8 1.8 9.7 4.6M2 30h36v-2c0-4-3.5-6-8-6s-8 2-8 6v2" />
    </>
  ),
  netos: (
    <>
      <circle cx="20" cy="6" r="4" />
      <path d="M20 10v4M9 18v-4h22v4" />
      <circle cx="9" cy="21" r="3" />
      <circle cx="31" cy="21" r="3" />
      <path d="M2 31c0-7 14-7 14 0zM24 31c0-7 14-7 14 0z" />
    </>
  ),
  descendencia: (
    <>
      <circle cx="20" cy="8" r="5.1" />
      <circle cx="8" cy="12.5" r="3.5" />
      <circle cx="32" cy="12.5" r="3.5" />
      <path d="M10 28v-2c0-4.3 4.1-8 10-8s10 3.7 10 8v2zM10 28H1.5v-1.5c0-3.9 3.4-6.7 7.5-6.7m21 8.2h8.5v-1.5c0-3.9-3.4-6.7-7.5-6.7" />
    </>
  ),
  casamento: (
    <>
      <circle cx="20" cy="18.8" r="11.6" />
      <path d="M15 2.8h10l-2.7 5L20 11l-2.3-3.2zM17.7 7.8h4.6" />
    </>
  ),
  residencia: (
    <path d="M3.3 17.4 20 3.1l16.7 14.3M7 16v13.8h9.5V19.6h7v10.2H33V16" />
  ),
  documentos: (
    <>
      <rect x="7" y="2.7" width="26" height="28" rx="2" />
      <path d="M14 2.7v6l-2 1.4-2-1.4m17-6v6M13 16.7h14m-14 6h14" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type HomeViaIconName = keyof typeof drawings;

export function HomeViaIcon({ name }: { name: HomeViaIconName }) {
  return (
    <svg
      viewBox="0 0 40 34"
      width={54}
      height={46}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {drawings[name]}
    </svg>
  );
}
