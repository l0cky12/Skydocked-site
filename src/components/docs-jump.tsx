"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DocsBot } from "./docs-bot";

type Section = { id: string; title: string; bot: string };

/** Jumps to a section of the page and marks the one you’re reading. It’s a list on a wide screen and a menu on a phone. */
export function DocsJump({ sections }: { sections: Section[] }) {
  const [current, setCurrent] = useState(0);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const update = () => {
      const atEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 4;
      const reading = sections.findLastIndex(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top < innerHeight * 0.3,
      );
      setCurrent(atEnd ? sections.length - 1 : Math.max(0, reading));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [sections]);

  function jumped(id: string, byPointer: boolean) {
    if (menu.current) menu.current.open = false;
    const heading = document.getElementById(id)!;
    heading.focus({ preventScroll: true });
    if (!byPointer || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heading
      .querySelector(".docs-bot")!
      .animate({ translate: ["0", "0 -10px", "0"] }, { duration: 360, easing: "cubic-bezier(.2,0,0,1)" });
  }
  const list = (
    <ul>
      {sections.map(({ id, title, bot }, i) => (
        <li key={id}>
          <Link
            href={"#" + id}
            aria-current={i === current ? "true" : undefined}
            onClick={(event) => jumped(id, event.detail > 0)}
          >
            <DocsBot name={bot} />
            {title}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <nav className="docs-side" aria-label="Topics">
        <p>Jump to a topic</p>
        {list}
      </nav>
      <details
        className="docs-menu"
        ref={menu}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !menu.current?.open) return;
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }}
        onToggle={({ currentTarget: details }) => {
          // Move the menu to the top if its list would open below the screen.
          if (details.open && details.querySelector("ul")!.getBoundingClientRect().bottom > innerHeight)
            scrollBy(0, details.getBoundingClientRect().top);
        }}
      >
        <summary>
          {current ? (
            <>
              Jump to <span>{sections[current].title}</span>
            </>
          ) : (
            "Jump to a topic"
          )}
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 7.5 5 5 5-5" />
          </svg>
        </summary>
        {list}
      </details>
    </>
  );
}
