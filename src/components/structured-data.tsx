import { site } from "@/lib/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function ProductData() {
  const publisher = { "@id": site.origin + "/#organization" };
  const app = { "@id": site.origin + "/#app" };
  return (
    <JsonLd
      data={{
        "@graph": [
          { "@type": "Organization", ...publisher, name: site.name, url: site.origin, email: site.support },
          { "@type": "WebSite", name: site.name, url: site.origin, publisher, about: app },
          {
            "@type": "SoftwareApplication",
            ...app,
            name: site.name,
            description: site.description,
            url: site.origin,
            downloadUrl: site.origin + "/download",
            applicationCategory: "ProductivityApplication",
            publisher,
          },
        ],
      }}
    />
  );
}

export function BreadcrumbData({ items }: { items: [name: string, path: string][] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: site.origin + path,
        })),
      }}
    />
  );
}
