"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, whatsappUrl } from "@/lib/site-config";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const desktopNav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => { if (!desktopNav.current?.contains(e.target as Node)) desktopNav.current?.querySelectorAll("details[open]").forEach(d => d.removeAttribute("open")); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") desktopNav.current?.querySelectorAll("details[open]").forEach(d => { d.removeAttribute("open"); if (d.contains(document.activeElement)) d.querySelector("summary")?.focus(); }); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);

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

        <div className="nav-links desktop-only" ref={desktopNav}>
          {[
            { label: "Serviços", paths: ["/cidadania-portuguesa", "/quanto-custa", "/documentos"] },
            { label: "Guias", paths: ["/blog", "/lei"] },
            { label: "Sobre", paths: ["/quem-somos", "/contato"] },
          ].map(group => (
            <details className="nav-group" key={group.label} onToggle={e => {
              if (e.currentTarget.open) desktopNav.current?.querySelectorAll("details[open]").forEach(d => { if (d !== e.currentTarget) d.removeAttribute("open"); });
            }}>
              <summary>{group.label}</summary>
              <div className="nav-panel">
                {NAV_ITEMS.filter(item => group.paths.includes(item.href)).map(item => (
                  <a key={item.href} href={item.href}>{item.label}</a>
                ))}
              </div>
            </details>
          ))}
          <a className="nav-highlight" href="/quiz-elegibilidade">Elegibilidade</a>
          <a href="/blog" aria-label="Pesquisar na biblioteca jurídica" title="Pesquisar na biblioteca jurídica">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          </a>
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
