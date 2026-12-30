import { BreadcrumbData } from "@/components/structured-data";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocsBot } from "@/components/docs-bot";
import { DocsSearch } from "@/components/docs-search";
import { searchEntries } from "@/content/docs";
import { findTopic, topics } from "@/lib/docs";

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ topic: slug }));
}
async function readTopic({ params }: Props) {
  return findTopic((await params).topic) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await readTopic(props);
  return { title, description, alternates: { canonical: "/docs/" + slug } };
}

export default async function TopicPage(props: Props) {
  const topic = await readTopic(props);
  return (
    <>
      <BreadcrumbData items={[["Docs", "/docs"], [topic.title, "/docs/" + topic.slug]]} />
      <div className="docs-sky">
        <DocsSearch entries={searchEntries} />
      </div>
      <div className="docs-sheet">
        <div className="docs-page">
          <DocsBot name={topic.bot} />
          <div className="breadcrumb">
            <Link href="/docs">← All topics</Link>
          </div>
          <h1>{topic.title}</h1>
          <p>{topic.description}</p>
          <ul className="docs-list">
            {topic.articles.map(({ slug, title, summary }) => (
              <li key={slug}>
                <Link prefetch={false} href={`/docs/${topic.slug}/${slug}`}>
                  <strong>{title}</strong>
                  <span>{summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <nav className="docs-side" aria-label="Topics">
          <p>All topics</p>
          <ul>
            {topics.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  prefetch={false}
                  href={"/docs/" + slug}
                  aria-current={slug === topic.slug ? "page" : undefined}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
