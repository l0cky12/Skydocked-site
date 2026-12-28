import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/privacy", "/docs", "/docs/install", "/docs/architecture", "/docs/skills", "/docs/security"];
  return routes.map((route) => ({
    url: `${site.origin}${route}`,
    lastModified: new Date(route === "" || route === "/privacy" ? "2026-12-27" : "2026-12-24"),
  }));
}
