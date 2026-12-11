"use client";

import { useEffect, useState } from "react";

interface LibraryEntry {
  href: string;
  title: string;
  description: string;
  topic?: string;
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

interface LibraryTopic {
  id: string;
  label: string;
}

export function LibrarySearch({ entries, topics }: { entries: LibraryEntry[]; topics: LibraryTopic[] }) {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  useEffect(() => {
    function restoreTopic() {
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

  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(({ title, description, topic }) => {
    if (selectedTopic && topic !== selectedTopic) return false;
    const text = normalize(`${title} ${description}`);
    return terms.every((term) => text.includes(term));
  });

  const groups = [
    ...topics,
    { id: "", label: "Outros artigos" },
  ].map(({ id, label }) => ({ id, label, entries: results.filter((entry) => (entry.topic ?? "") === id) }))
    .filter((group) => group.entries.length > 0);

  return (
    <section aria-labelledby="library-results-heading">
      <h2 id="library-results-heading">Explore os artigos</h2>
      <div className="library-search" role="search" aria-label="Biblioteca jurídica">
        <div className="library-filter-fields">
          <div>
            <label htmlFor="library-query">Pesquisar artigos</label>
            <input
              id="library-query"
              type="search"
              placeholder="Ex.: certidões, netos, casamento"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="library-topic">Tema</label>
            <select id="library-topic" value={selectedTopic} onChange={(event) => selectTopic(event.target.value)}>
              <option value="">Todos os temas</option>
              {topics.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
        </div>
        <p role="status">{results.length === 1 ? "1 artigo" : `${results.length} artigos`}</p>
      </div>
      {results.length === 0 && (
        <p>Nenhum artigo encontrado. Experimente outro termo ou tema.</p>
      )}
      {groups.map(({ id, label, entries }, index) => (
        <details className="library-topic" key={id} open={index === 0 || Boolean(query.trim())}>
          <summary>{label} <span>{entries.length}</span></summary>
          <ul className="library-grid">
            {entries.map(({ href, title, description }) => (
              <li key={href}>
                <h3><a href={href}>{title}</a></h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
