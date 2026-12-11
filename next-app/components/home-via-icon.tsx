import type { ReactNode } from "react";

const drawings = {
  filhos: (
    <>
      <circle cx="12" cy="10" r="5" />
      <circle cx="27" cy="11" r="4.3" />
      <path d="M2 28v-2c0-4.1 3.8-7 10-7s10 2.9 10 7v2zM22 28h16v-2c0-4-4.2-6.8-10.1-6.8-1.6 0-3.1.2-4.5.6" />
    </>
  ),
  netos: (
    <>
      <circle cx="12" cy="10.5" r="4.6" />
      <circle cx="27.5" cy="9" r="5.1" />
      <path d="M2 28v-2c0-4.2 4.1-7.4 10-7.4 2.5 0 4.7.5 6.4 1.5M2 28h13.5v-2c0-4.5 4.5-8 12-8s11 3.5 11 8v2z" />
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
