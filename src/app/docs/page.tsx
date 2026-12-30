import Link from "next/link";
import { DocsSearch } from "@/components/docs-search";
import { Sky } from "@/components/sky";
import { searchEntries } from "@/content/docs";
import { articles, commonQuestions, docsVersion, topics } from "@/lib/docs";
import { site } from "@/lib/site";

export const metadata = {
  title: "Documentation",
  description: "Find out how to install Skydocked, set up bots, connect apps and decide what your bots can do.",
  alternates: { canonical: "/docs" },
};

const SHOWN = 3;

export default function Docs() {
  return (
    <>
      <Sky title="Docs" />
      <div className="wrap docs">
        <DocsSearch entries={searchEntries}>
          <section className="docs-common" aria-labelledby="common">
            <h2 id="common">Common questions</h2>
            <ul className="docs-list">
              {commonQuestions.map((path) => (
                <li key={path}>
                  <Link prefetch={false} href={"/docs/" + path}>
                    <strong>{articles.find((article) => article.path === path)!.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="topics">
            <h2 id="topics">All topics</h2>
            <ul className="topics">
              {topics.map(({ slug, title, description, articles }) => (
                <li key={slug}>
                  <h3>
                    <Link prefetch={false} href={"/docs/" + slug}>
                      {title}
                    </Link>
                  </h3>
                  <p>{description}</p>
                  <ul>
                    {articles.slice(0, SHOWN).map((article) => (
                      <li key={article.slug}>
                        <Link prefetch={false} href={`/docs/${slug}/${article.slug}`}>
                          {article.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    prefetch={false}
                    className="topic-all"
                    href={"/docs/" + slug}
                    aria-label={`See all ${articles.length} articles in ${title}`}
                  >
                    See all {articles.length} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </DocsSearch>
        <p className="docs-end">
          Can’t find it? <a href={`mailto:${site.support}`}>Contact support</a> or read the{" "}
          <Link href="/changelog">Changelog</Link>. These articles describe Skydocked {docsVersion} for Windows.
        </p>
      </div>
    </>
  );
}
