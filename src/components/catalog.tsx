"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AddBot } from "./add-bot";
import type { CardInfo } from "@/lib/catalog";

export function Portrait({ bot }: { bot: CardInfo }) {
  return (
    <div className="artrow" style={{ "--tint": bot.tint } as CSSProperties}>
      <Image src={`/art/${bot.id}.svg`} width={500} height={330} alt="" />
    </div>
  );
}

export function BotCard({ bot }: { bot: CardInfo }) {
  const path = "/bots/" + bot.id;
  return (
    <article className="tile">
      <Link className="big" href={path}>
        <Portrait bot={bot} />
        <div className="summary">
          <h2>{bot.name}</h2>
          <p>{bot.summary}</p>
        </div>
      </Link>
      <div className="bottomline">
        <AddBot {...bot} />
        <Link className="sub" href={path} aria-label={`Details for ${bot.name}`}>
          Details →
        </Link>
      </div>
    </article>
  );
}

export function Spotlight({ bots }: { bots: CardInfo[] }) {
  const [index, select] = useState(0);
  const bot = bots[index];
  if (!bot) return null;
  const path = "/bots/" + bot.id;
  return (
    <section className="showcase" aria-label="Featured bots">
      <div className="spotlight" aria-live="polite">
        <div className="spot" key={bot.id}>
          <Portrait bot={bot} />
          <div>
            <div className="eyebrow">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M10 1Q11 11 20 12Q11 13 10 23Q9 13 0 12Q9 11 10 1M20 0Q20 4 24 4Q20 4 20 9Q19 4 16 4Q19 4 20 0" />
              </svg>
              Featured bot
            </div>
            <h2>
              <Link href={path}>{bot.name}</Link>
            </h2>
            <p>{bot.about}</p>
            <div className="tools">
              <AddBot {...bot} />
              <Link className="textlink" href={path}>
                View details →
              </Link>
            </div>
          </div>
        </div>
      </div>
      {bots.length > 1 && (
        <>
          {([-1, 1] as const).map((delta) => (
            <button
              key={delta}
              className={delta === 1 ? "next turn" : "prev turn"}
              aria-label={delta === 1 ? "Next featured bot" : "Previous featured bot"}
              onClick={() => select((index + delta + bots.length) % bots.length)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          ))}
          <div className="pages">
            {bots.map((item, i) => (
              <button
                key={item.id}
                aria-pressed={i === index}
                aria-label={`Show ${item.name}`}
                onClick={() => select(i)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function Gallery({ bots }: { bots: CardInfo[] }) {
  const [category, setCategory] = useState("All bots");
  const [query, setQuery] = useState("");
  const categories = ["All bots", ...new Set(bots.map((b) => b.category))];
  const results = bots.filter(
    (bot) =>
      (category === "All bots" || category === bot.category) &&
      [bot.name, bot.category, bot.summary, bot.about, bot.keywords]
        .join("\n")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section aria-label="All bots">
      <div className="catalog-filter">
        <div className="categories">
          {categories.map((c) => (
            <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <label className="search">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Search bots"
            placeholder="Search by name or tool"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="gallery">
        {results.map((b) => (
          <BotCard key={b.id} bot={b} />
        ))}
        {bots.length === 1 && results.length === 1 && (
          <aside className="sample-link">
            <div aria-hidden="true">
              {["juno", "tally", "quill", "sprocket", "fern"].map((id) => (
                <Image key={id} width={95} height={62} alt="" src={`/art/${id}.svg`} />
              ))}
            </div>
            <h2>Try a sample bot</h2>
            <p>See how bots plan a trip, check code or compare bills. No installation needed.</p>
            <Link href="/demo" className="textlink">
              Try the demo →
            </Link>
          </aside>
        )}
        {!results.length && (
          <div className="blank" role="status">
            No matching bots.{" "}
            <button
              className="textlink"
              onClick={() => {
                setCategory("All bots");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
