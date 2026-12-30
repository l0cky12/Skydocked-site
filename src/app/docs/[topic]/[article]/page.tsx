import { BreadcrumbData } from "@/components/structured-data";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsBot } from "@/components/docs-bot";
import { DocsSearch } from "@/components/docs-search";
import { articleBody, searchEntries } from "@/content/docs";
import { articles, docsVersion, findArticle } from "@/lib/docs";

type Props = { params: Promise<{ topic: string; article: string }> };

export function generateStaticParams() {
  return articles.map(({ topic, slug }) => ({ topic: topic.slug, article: slug }));
}
async function readArticle({ params }: Props) {
  const { topic, article } = await params;
  return findArticle(topic, article) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary, path } = await readArticle(props);
  return { title, description: summary, alternates: { canonical: "/docs/" + path } };
}

export default async function ArticlePage(props: Props) {
  const { topic, slug, title } = await readArticle(props);
  const index = topic.articles.findIndex((article) => article.slug === slug);
  const previous = topic.articles[index - 1];
  const next = topic.articles[index + 1];
  return (
    <>
      <BreadcrumbData items={[["Docs", "/docs"], [topic.title, "/docs/" + topic.slug], [title, `/docs/${topic.slug}/${slug}`]]} />
      <div className="docs-sky">
        <DocsSearch entries={searchEntries} />
      </div>
      <div className="docs-sheet">
        <article className="docs-page policy">
          <DocsBot name={topic.bot} />
          <div className="breadcrumb">
            <Link href="/docs">Docs</Link> / <Link href={"/docs/" + topic.slug}>{topic.title}</Link>
          </div>
          <h1>{title}</h1>
          {articleBody(topic.slug, slug)}
          <p className="fine">Written for Skydocked {docsVersion} on Windows. Other versions can differ.</p>
          <div className="docs-links">
            {previous && (
              <Link prefetch={false} href={`/docs/${topic.slug}/${previous.slug}`}>
                ← {previous.title}
              </Link>
            )}
            {next && (
              <Link prefetch={false} className="docs-next" href={`/docs/${topic.slug}/${next.slug}`}>
                {next.title} →
              </Link>
            )}
          </div>
        </article>
        <nav className="docs-side" aria-label={topic.title}>
          <Link prefetch={false} href={"/docs/" + topic.slug}>
            {topic.title}
          </Link>
          <ul>
            {topic.articles.map((article) => (
              <li key={article.slug}>
                <Link
                  prefetch={false}
                  href={`/docs/${topic.slug}/${article.slug}`}
                  aria-current={article.slug === slug ? "page" : undefined}
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
