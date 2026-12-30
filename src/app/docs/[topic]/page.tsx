import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div className="wrap guide">
      <nav aria-label="Topics">
        {topics.map(({ slug, title }) => (
          <Link
            key={slug}
            prefetch={false}
            href={"/docs/" + slug}
            aria-current={slug === topic.slug ? "page" : undefined}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="docs">
        <Link href="/docs" className="breadcrumb">
          ← All topics
        </Link>
        <h1>{topic.title}</h1>
        <p>{topic.description}</p>
        <DocsSearch entries={searchEntries}>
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
        </DocsSearch>
      </div>
    </div>
  );
}
