import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { catalog } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/faq",
    "/privacy",
    "/download",
    ...nav.map((n) => n.href).filter((path) => path !== "/docs"),
    ...catalog.map((b) => "/bots/" + b.id),
  ];
  return routes.map((route) => ({ url: site.origin + route }));
}
