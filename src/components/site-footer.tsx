import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer>
      <span>Skydocked</span>
      <Link prefetch={false} href="/changelog">Changelog</Link>
      <Link prefetch={false} href="/docs">Docs</Link>
      <Link prefetch={false} href="/privacy">Privacy</Link>
      <a href={`mailto:${site.support}`}>Support</a>
    </footer>
  );
}
