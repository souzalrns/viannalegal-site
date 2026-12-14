"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppButton } from "./whatsapp-button";
import { NAV_ITEMS, whatsappUrl } from "@/lib/site-config";

const modalities = [
  ["Filhos menores", "filhos-menores"],
  ["Filhos maiores", "filhos-maiores"],
  ["Netos", "netos"],
  ["Bisnetos", "bisnetos"],
  ["Cônjuges", "conjuges"],
  ["Residência", "residencia"],
  ["Transcrição de casamento", "transcricao-casamento"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const desktopNav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => { if (!desktopNav.current?.contains(e.target as Node)) desktopNav.current?.querySelectorAll("details[open]").forEach(d => d.removeAttribute("open")); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") desktopNav.current?.querySelectorAll("details[open]").forEach(d => { if (d.contains(document.activeElement)) d.querySelector("summary")?.focus(); d.removeAttribute("open"); }); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);

  // Menu móvel: fecha com Escape e bloqueia o scroll do fundo enquanto está aberto.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="masthead-utility">
        <div className="container-width">
          <a href="/quem-somos">Advocacia em Portugal</a>
          <a href="/cidadania-portuguesa">Cidadania portuguesa</a>
          <a href="/cidadania-portuguesa/residencia">Residência</a>
          <a href={whatsappUrl()}>WhatsApp · +351 913 134 260</a>
        </div>
      </div>
      <nav aria-label="Navegação principal" className="nav-bar container-width">
        <a href="/" className="brand">
          <img src="/kv-monogram-v2-inverse.svg" alt="" width={64} height={44} />
          <span className="brand-name">ViannaLegal<small>Advocacia</small></span>
        </a>

        <div className="nav-links desktop-only" ref={desktopNav}>
          {[
            { label: "Cidadania portuguesa", paths: ["/cidadania-portuguesa"], showModalities: true },
            { label: "Serviços", paths: ["/quanto-custa", "/documentos", "/quiz-elegibilidade"] },
            { label: "Guias e artigos", paths: ["/blog", "/lei"] },
          ].map(group => (
            <details className="nav-group" key={group.label} onBlur={e => {
              // Fecha o menu quando o foco sai dele (Tab), não só com clique fora ou Esc.
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) e.currentTarget.removeAttribute("open");
            }} onToggle={e => {
              if (e.currentTarget.open) desktopNav.current?.querySelectorAll("details[open]").forEach(d => { if (d !== e.currentTarget) d.removeAttribute("open"); });
            }}>
              <summary>{group.label}</summary>
              <div className="nav-panel">
                {NAV_ITEMS.filter(item => group.paths.includes(item.href)).map(item => (
                  <a key={item.href} href={item.href}>{item.label}</a>
                ))}
                {group.showModalities && modalities.map(([label, slug]) => (
                  <a key={slug} href={`/cidadania-portuguesa/${slug}`}>{label}</a>
                ))}
              </div>
            </details>
          ))}
          <a href="/quiz-elegibilidade">Teste de elegibilidade</a>
          <a href="/quem-somos">Sobre a advogada</a>
          <a href="/contato">Contato</a>
          <a href="/blog#library-query" aria-label="Pesquisar na biblioteca jurídica" title="Pesquisar na biblioteca jurídica">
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

        <WhatsAppButton />
        <button
          type="button"
          className="menu-toggle mobile-only"
          ref={menuToggle}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      <div id="mobile-menu" className={`mobile-menu mobile-only${open ? " is-open" : ""}`}>
        <a href="/blog#library-query" onClick={() => setOpen(false)}>Pesquisar na biblioteca jurídica</a>
        <details className="mobile-modalities">
          <summary>Modalidades de cidadania</summary>
          {modalities.map(([label, slug]) => (
            <a key={slug} href={`/cidadania-portuguesa/${slug}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </details>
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
