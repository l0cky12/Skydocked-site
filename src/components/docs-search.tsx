"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createSearch, excerpt, highlight, type SearchEntry } from "@/lib/docs-search";

const SHOWN = 6;

function Marked({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export function DocsSearch({
  entries,
  placeholder = "Search the docs",
}: {
  entries: SearchEntry[];
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const search = useMemo(() => createSearch(entries), [entries]);
  const results = open && query.trim() ? search(query).slice(0, SHOWN) : null;

  useEffect(() => {
    const leave = (event: Event) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", leave);
    document.addEventListener("focusin", leave);
    return () => {
      document.removeEventListener("pointerdown", leave);
      document.removeEventListener("focusin", leave);
    };
  }, []);

  return (
    <div
      className="docs-search"
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !results) return;
        setQuery("");
        box.current?.querySelector("input")?.focus();
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (!results?.[0]) return;
          setOpen(false);
          router.push("/docs/" + results[0].path);
        }}
      >
        <label>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
          <input
            type="search"
            aria-label="Search the docs"
            placeholder={placeholder}
            autoComplete="off"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
          />
        </label>
      </form>
      <p className="docs-count" role="status">
        {results && (results.length === 1 ? "1 article" : `${results.length} articles`)}
      </p>
      {results && (
        <div className="docs-results">
          {results.length > 0 ? (
            <ul>
              {results.map((entry) => (
                <li key={entry.path}>
                  <Link prefetch={false} href={"/docs/" + entry.path} onClick={() => setOpen(false)}>
                    <strong>
                      <Marked text={entry.title} query={query} />
                    </strong>
                    <small>{entry.topic}</small>
                    <span>
                      <Marked text={excerpt(entry, query)} query={query} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Nothing matches that. Try fewer words, pick a topic or{" "}
              <Link href="/docs/troubleshooting/get-help" onClick={() => setOpen(false)}>
                contact support
              </Link>
              .
            </p>
          )}
        </div>
      )}
    </div>
  );
}
