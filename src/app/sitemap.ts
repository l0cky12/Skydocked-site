import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { catalog } from "@/lib/catalog";
import { articles, topics } from "@/lib/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/faq",
    "/privacy",
    "/download",
    ...nav.map((n) => n.href),
    ...topics.map((topic) => "/docs/" + topic.slug),
    ...articles.map((article) => "/docs/" + article.path),
    ...catalog.map((b) => "/bots/" + b.id),
  ];
  return routes.map((route) => ({ url: site.origin + route }));
}
