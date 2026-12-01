"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, whatsappUrl } from "@/lib/site-config";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  // Menu móvel: fecha com Escape e bloqueia o scroll do fundo enquanto está aberto.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav aria-label="Navegação principal" className="nav-bar container-width">
        <a href="/" className="brand" aria-label="Kathia Vianna — Advogada, página inicial">
          <img src="/kv-monogram-v2.svg" alt="" width={64} height={44} />
          <span className="brand-name">Kathia Vianna<small>Advogada</small></span>
        </a>

        <div className="nav-links desktop-only">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={"highlight" in item ? "nav-highlight" : undefined}>
              {item.label}
            </a>
          ))}
        </div>

        <a
          className="btn btn-gold btn-sm desktop-only"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Avaliar o meu caso
        </a>

        <button
          type="button"
          className="menu-toggle mobile-only"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      <div className={`mobile-menu mobile-only${open ? " is-open" : ""}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={"highlight" in item ? "nav-highlight" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a className="btn btn-gold" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          Avaliar o meu caso
        </a>
      </div>
    </header>
  );
}
