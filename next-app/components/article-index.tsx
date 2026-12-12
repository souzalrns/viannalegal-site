"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ArticleIndex({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const index = panel.current;
    if (!index) return;
    const wide = matchMedia("(min-width: 1100px)");
    const adapt = () => { index.open = wide.matches; };
    adapt();
    wide.addEventListener("change", adapt);
    return () => wide.removeEventListener("change", adapt);
  }, []);

  return <details className="article-index" ref={panel}>{children}</details>;
}
