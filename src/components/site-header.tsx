"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const path = usePathname();
  const [expanded, setExpanded] = useState(false);
  function close() {
    setExpanded(false);
  }
  return (
    <header
      data-docs={path.startsWith("/docs") || undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <Link className="brand" href="/" onClick={close} aria-label="Skydocked" />
      <nav aria-label="Main" id="navigation" className={expanded ? "expanded" : ""}>
        {[...nav, { href: "/download", label: "Download" }].map(({ href, label }) => (
          <Link
            key={href}
            className={href === "/download" ? "mobile-download" : ""}
            href={href}
            aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}
            onClick={close}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="actions">
        <ThemeToggle />
        <Link href="/download" className="cta btnsm">
          Download
        </Link>
        <button
          id="menu"
          aria-label={expanded ? "Close menu" : "Open menu"}
          aria-expanded={expanded}
          aria-controls="navigation"
          onClick={() => setExpanded(!expanded)}
        >
          <svg width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={expanded ? "M5 5L19 19M5 19L19 5" : "M3 8h18M3 16h18"} />
          </svg>
        </button>
      </div>
    </header>
  );
}
