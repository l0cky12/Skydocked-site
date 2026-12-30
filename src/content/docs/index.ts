import type { ReactNode } from "react";
import { articles, type ArticleSlug, type TopicSlug } from "@/lib/docs";
import type { SearchEntry } from "@/lib/docs-search";
import { apps } from "./apps";
import { bots } from "./bots";
import { gettingStarted } from "./getting-started";
import { groupChats } from "./group-chats";
import { installing } from "./installing";
import { models } from "./models";
import { permissions } from "./permissions";
import { routines } from "./routines";
import { troubleshooting } from "./troubleshooting";
import { yourData } from "./your-data";

export type Articles<T extends TopicSlug> = Record<ArticleSlug<T>, ReactNode>;

const bodies: { [T in TopicSlug]: Articles<T> } = {
  "getting-started": gettingStarted,
  installing,
  models,
  bots,
  "group-chats": groupChats,
  apps,
  routines,
  permissions,
  "your-data": yourData,
  troubleshooting,
};

export function articleBody(topic: TopicSlug, slug: string): ReactNode {
  return (bodies[topic] as Record<string, ReactNode>)[slug];
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (node && typeof node === "object" && "props" in node)
    return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

export const searchEntries: SearchEntry[] = articles.map(({ path, title, topic, slug, summary, keywords = "" }) => ({
  path,
  title,
  topic: topic.title,
  summary,
  keywords,
  text: textOf(articleBody(topic.slug, slug))
    .replace(/\s+/g, " ")
    .replace(/ ([.,;:)?])/g, "$1"),
}));
