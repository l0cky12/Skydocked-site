"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";

export type SearchEntry = { path: string; title: string; topic: string; summary: string; keywords: string; text: string };

/** Every word has to appear somewhere. A word in the title counts most and one in the article’s text least. */
function search(entries: SearchEntry[], query: string) {
  const words = query.toLowerCase().replaceAll("'", "’").split(/\s+/).filter(Boolean);
  return entries
    .map((entry) => {
      const fields = [entry.title, `${entry.topic} ${entry.summary} ${entry.keywords}`, entry.text].map((text) =>
        text.toLowerCase(),
      );
      const places = words.map((word) => fields.findIndex((field) => field.includes(word)));
      return { entry, score: places.includes(-1) ? Infinity : places.reduce((sum, place) => sum + place, 0) };
    })
    .filter(({ score }) => score < Infinity)
    .sort((a, b) => a.score - b.score)
    .map(({ entry }) => entry);
}

/** Shows its children until someone types. */
export function DocsSearch({ entries, children }: { entries: SearchEntry[]; children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = query.trim() ? search(entries, query) : null;
  return (
    <>
      <form
        className="docs-search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (results?.[0]) router.push("/docs/" + results[0].path);
        }}
      >
        <label className="search">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Search the docs"
            placeholder="Search the docs"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
          />
        </label>
      </form>
      <p className="docs-count" role="status">
        {results && (results.length === 1 ? "1 article" : `${results.length} articles`)}
      </p>
      {results ? (
        <div className="docs-results">
          {results.length > 0 ? (
            <ul className="docs-list">
              {results.map(({ path, title, topic, summary }) => (
                <li key={path}>
                  <Link prefetch={false} href={"/docs/" + path}>
                    <strong>{title}</strong>
                    <span>
                      {topic} · {summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Nothing matches that. Try fewer words or <a href={`mailto:${site.support}`}>ask support</a>.
            </p>
          )}
        </div>
      ) : (
        children
      )}
    </>
  );
}
