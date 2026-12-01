"use client";

import { useState } from "react";

interface LibraryEntry {
  href: string;
  title: string;
  description: string;
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function LibrarySearch({ entries }: { entries: LibraryEntry[] }) {
  const [query, setQuery] = useState("");
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(({ title, description }) => {
    const text = normalize(`${title} ${description}`);
    return terms.every((term) => text.includes(term));
  });

  return (
    <section aria-labelledby="library-results-heading">
      <h2 id="library-results-heading">Explore os artigos</h2>
      <div className="library-search" role="search" aria-label="Biblioteca jurídica">
        <label htmlFor="library-query">Pesquisar artigos</label>
        <input
          id="library-query"
          type="search"
          placeholder="Ex.: certidões, netos, casamento"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p role="status">{results.length === 1 ? "1 artigo" : `${results.length} artigos`}</p>
      </div>
      {results.length === 0 && (
        <p>Nenhum artigo encontrado. Experimente pesquisar por outro termo.</p>
      )}
      <ul className="library-grid">
        {results.map(({ href, title, description }) => (
          <li key={href}>
            <h3><a href={href}>{title}</a></h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
