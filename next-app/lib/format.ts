/** "2026-11-29" -> "29/11/2026"; devolve o texto original se não for uma data ISO. */
export function formatDatePt(iso?: string): string {
  if (!iso) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
}
