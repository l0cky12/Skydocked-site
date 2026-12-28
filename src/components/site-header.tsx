"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";
import { outline } from "@/lib/mark";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const path = usePathname();
  const [expanded, setExpanded] = useState(false);
  function close() {
    setExpanded(false);
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          document.getElementById("menu")?.focus();
        }
      }}
    >
      <Link className="brand" href="/" onClick={close}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d={outline} fill="currentColor" />
          <g fill="var(--paper)">
            <rect x="36" y="36" width="9" height="23" rx="4.5" />
            <rect x="55" y="36" width="9" height="23" rx="4.5" />
          </g>
        </svg>
        Skydocked
      </Link>
      <nav aria-label="Main" id="navigation" className={expanded ? "expanded" : ""}>
        {[...nav, { href: "/download", label: "Download" }].map(({ href, label }) => (
          <Link
            key={href}
            className={href === "/download" ? "mobile-download" : ""}
            href={href}
            aria-current={path === href ? "page" : undefined}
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
