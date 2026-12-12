"use client";

import { useEffect, useState, type ReactNode } from "react";

interface LibraryEntry {
  href: string;
  title: string;
  description: string;
  topic?: string;
  featuredGuide?: boolean;
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

interface LibraryTopic {
  id: string;
  label: string;
}

export function LibrarySearch({ entries, topics, introduction, facts, discovery, shortcuts }: {
  entries: LibraryEntry[];
  topics: LibraryTopic[];
  introduction: ReactNode;
  facts: ReactNode;
  discovery: ReactNode;
  shortcuts: ReactNode;
}) {
  const [refining, setRefining] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  useEffect(() => {
    function restoreTopic() {
      setQuery(window.history.state?.libraryQuery ?? "");
      const requested = new URLSearchParams(window.location.search).get("tema");
      setSelectedTopic(topics.find(({ id }) => id === requested)?.id ?? "");
    }

    restoreTopic();
    window.addEventListener("popstate", restoreTopic);
    return () => window.removeEventListener("popstate", restoreTopic);
  }, [topics]);

  function selectTopic(id: string) {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("tema", id);
    else url.searchParams.delete("tema");
    window.history.replaceState(window.history.state, "", url);
    setSelectedTopic(id);
  }

  function saveSearch() {
    // Conservar a pesquisa ao regressar do artigo sem expor o termo no URL.
    window.history.replaceState({ ...window.history.state, libraryQuery: query }, "");
  }

  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(({ title, description, topic, featuredGuide }) => {
    if (featuredGuide && !terms.length) return false;
    if (selectedTopic && topic !== selectedTopic) return false;
    const text = normalize(`${title} ${description}`);
    return terms.every((term) => text.includes(term));
  });

  const groups = [
    ...topics,
    { id: "", label: "Outros artigos" },
  ].map(({ id, label }) => ({ id, label, entries: results.filter((entry) => (entry.topic ?? "") === id) }))
    .filter((group) => group.entries.length > 0);

  // Só reordenar ao pesquisar. Manter a ordem editorial nos empates.
  if (terms.length) {
    const rank = new Map(results.map(entry => {
      const title = normalize(entry.title);
      const words = title.split(/[^a-z0-9]+/);
      const score = terms.reduce((total, term) =>
        total + (words.includes(term) ? 2 : title.includes(term) ? 1 : 0), 0);
      return [entry, score] as const;
    }));
    const score = (entry: LibraryEntry) => rank.get(entry) ?? 0;
    for (const group of groups) group.entries.sort((a, b) => score(b) - score(a));
    groups.sort((a, b) => score(b.entries[0]) - score(a.entries[0]) ||
      b.entries.filter(e => score(e) > 0).length - a.entries.filter(e => score(e) > 0).length);
  }

  return (
    <>
      <header className="library-intro">
        {introduction}
        <form className="library-search" role="search" aria-label="Biblioteca jurídica" onSubmit={(event) => {
          event.preventDefault();
          saveSearch();
          const heading = document.getElementById("library-results-heading");
          heading?.focus({ preventScroll: true });
          heading?.scrollIntoView();
        }}>
          <label htmlFor="library-query">Pesquisar artigos</label>
          <div className="library-query-bar">
            <input id="library-query" type="search" placeholder="Ex.: certidões, netos, casamento"
              value={query} onChange={(event) => setQuery(event.target.value)} />
            <button type="submit">Pesquisar</button>
          </div>
        </form>
      </header>
      {facts}
      <div className="library-feature">
        <div className="library-discovery">{discovery}</div>
        <div className="library-aside">
          <div className="library-search library-results-filter">
            <h2>Encontre o conteúdo certo</h2>
            <label htmlFor="library-topic">Tema</label>
            <select id="library-topic" value={selectedTopic} onChange={(event) => selectTopic(event.target.value)}>
              <option value="">Todos os temas</option>
              {topics.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
            <p role="status">{results.length === 1 ? "1 artigo" : `${results.length} artigos`}</p>
          </div>
          {shortcuts}
        </div>
      </div>
      <section aria-labelledby="library-results-heading">
        <h2 id="library-results-heading" tabIndex={-1}>Explore os artigos</h2>
        {(refining || query || selectedTopic) && (
          <div className="refine-search">
            <input type="search" onFocus={() => setRefining(true)} aria-label="Refinar pesquisa" placeholder="Pesquisar artigos"
              value={query} onChange={(event) => setQuery(event.target.value)} />
            <button type="button" onClick={() => {
              setRefining(false);
              setQuery("");
              selectTopic("");
              window.history.replaceState({ ...window.history.state, libraryQuery: "" }, "");
              document.getElementById("library-results-heading")?.focus();
            }}>Limpar filtros</button>
            <span role="status">{results.length === 1 ? "1 artigo" : results.length + " artigos"}
              {selectedTopic && " · " + topics.find(t => t.id === selectedTopic)?.label}
            </span>
          </div>
        )}
      {results.length === 0 && (
        <p>Nenhum artigo encontrado. Experimente outro termo ou tema.</p>
      )}
      {groups.map(({ id, label, entries }, index) => (
        <details className="library-topic" key={id} open={index === 0 || Boolean(query.trim())}>
          <summary>{label} <span>{entries.length}</span></summary>
          <ul className="library-grid">
            {entries.map(({ href, title, description }) => (
              <li key={href}>
                <h3><a href={href} onClick={saveSearch}>{title}</a></h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </details>
      ))}
      </section>
    </>
  );
}
