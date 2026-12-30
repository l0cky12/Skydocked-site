import Link from "next/link";
import { DocsBot } from "@/components/docs-bot";
import { DocsJump } from "@/components/docs-jump";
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

const questions = { id: "common-questions", title: "Common questions", bot: "fern" };
const sections = [questions, ...topics.map(({ slug, title, bot }) => ({ id: slug, title, bot }))];

function Heading({ id, title, bot }: (typeof sections)[number]) {
  return (
    <h2 id={id} tabIndex={-1}>
      <DocsBot name={bot} />
      {title}
    </h2>
  );
}

export default function Docs() {
  return (
    <>
      <Sky title="Ask the crew." />
      <div className="docs-sky">
        <DocsSearch entries={searchEntries} placeholder="What are you stuck on?" />
      </div>
      <div className="docs-sheet">
        <DocsJump sections={sections} />
        <div className="docs-sections">
          <section aria-labelledby={questions.id}>
            <Heading {...questions} />
            <ul className="docs-list">
              {commonQuestions.map((path) => (
                <li key={path}>
                  <Link prefetch={false} href={"/docs/" + path}>
                    <strong>{articles.find((article) => article.path === path)!.title}</strong>
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/docs/troubleshooting/get-help">
                  <strong>Contact support</strong>
                </Link>
              </li>
            </ul>
          </section>
          {topics.map(({ slug, title, bot, articles }) => (
            <section key={slug} aria-labelledby={slug}>
              <Heading id={slug} title={title} bot={bot} />
              <ul className="docs-list">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link prefetch={false} href={`/docs/${slug}/${article.slug}`}>
                      <strong>{article.title}</strong>
                      <span>{article.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <p className="docs-end">
        Can’t find it? <a href={`mailto:${site.support}`}>Contact support</a> or read the{" "}
        <Link href="/changelog">Changelog</Link>. These articles describe Skydocked {docsVersion} for Windows.
      </p>
    </>
  );
}
