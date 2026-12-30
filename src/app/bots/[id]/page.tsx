import { BreadcrumbData } from "@/components/structured-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { catalog, cardInfo } from "@/lib/catalog";
import { Portrait } from "@/components/catalog";
import { ManualSetup } from "@/components/manual-setup";
import { AddBot } from "@/components/add-bot";
import { Conversation } from "@/components/demo";
import { examples } from "@/lib/examples";
import { site } from "@/lib/site";
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return catalog.map(({ id }) => ({ id }));
}
async function readBot({ params }: Props) {
  const { id } = await params;
  return catalog.find((b) => b.id === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const bot = await readBot(props);
  return {
    title: bot.name,
    description: bot.about,
    alternates: { canonical: "/bots/" + bot.id },
  };
}
export default async function Details(props: Props) {
  const bot = await readBot(props);
  const example = examples.find((e) => e.id === bot.id);
  const external = new URL(bot.source.url).origin !== site.origin;
  const other = bot.additionalListing;
  return (
    <div className="wrap">
      <BreadcrumbData items={[["Bots", "/bots"], [bot.name, "/bots/" + bot.id]]} />
      <Link href="/bots" className="breadcrumb">
        ← All bots
      </Link>
      <div className="spot">
        <Portrait bot={cardInfo(bot)} />
        <div>
          <div className="eyebrow">{bot.category}</div>
          <h1 className="botname">{bot.name}</h1>
          <p>{bot.about}</p>
          {bot.setup && <p className="fine wrap-anywhere">{bot.setup}</p>}
          <div className="tools">
            <AddBot {...cardInfo(bot)} />
            <Link href="/download" className="textlink">
              Get Skydocked →
            </Link>
          </div>
        </div>
      </div>
      <div className="prose">
        <h2>Try a conversation</h2>
        {example ? (
          <Conversation example={example} />
        ) : (
          bot.examples.map(({ prompt, reply }) => (
            <details key={prompt}>
              <summary>{prompt}</summary>
              <p>{reply}</p>
            </details>
          ))
        )}
        {bot.capabilities.map((c) => (
          <article key={c.title}>
            <h2>{c.title}</h2>
            <p>{c.description}</p>
          </article>
        ))}
        <article>
          <h2>After you add the bot</h2>
          <p>
            Choose a model to chat with {bot.name}. Adding a bot grants no permissions.
            Connect accounts in Apps and review schedules in Routines before you enable them.
          </p>
          <p>Already added this template? Add bot reopens it and keeps your edits.</p>
        </article>
        <ManualSetup name={bot.name} instructions={bot.instructions} />
        <p id="credits">
          {bot.listing ? "Adapted from " : "Template adapted from a description by "}
          {external ? (
            <a className="textlink" href={bot.source.url} rel="noopener noreferrer">
              {bot.listing && `${bot.listing} by `}{bot.source.author}
            </a>
          ) : (
            bot.source.author
          )}
          {other && (
            <>
              {" "}and{" "}
              <a className="textlink" href={other.url} rel="noopener noreferrer">
                {other.title} by {other.author}
              </a>
            </>
          )}.
        </p>
      </div>
    </div>
  );
}
