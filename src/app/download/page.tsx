import Link from "next/link";
import { getNightlies, getReleases } from "@/lib/releases";
import { Sky } from "@/components/sky";
import { Downloads, NightlyDownload } from "@/components/downloads";
export const metadata = {
  alternates: { canonical: "/download" },
  title: "Download the desktop app",
  description: "Check Windows and Linux package availability, download a published installer and verify its checksum.",
};
export default async function Download() {
  const [releases, [nightly]] = await Promise.all([getReleases(), getNightlies()]);
  return (
    <>
      <Sky title="Download" />
      <div className="wrap">
        <div className="prose">
          <Downloads releases={releases} />
          <p>
            <Link href="/features#compatibility">Compare platform support</Link> or follow the{" "}
            <Link href="/docs/installing/install-on-windows">Windows installation guide</Link>.
          </p>
          <NightlyDownload nightly={nightly} />
          <Link className="textlink" href="/changelog">
            View changelog →
          </Link>
          <details>
            <summary>Why does Windows warn me about the installer?</summary>
            <p>
              The Windows installer isn’t signed yet, so Windows may say that the publisher is unknown. Compare
              the SHA-256 checksum on this page with your download before you run it.
            </p>
          </details>
          <details>
            <summary>What if a bot link won’t open?</summary>
            <p>
              On Windows, run the installer to register bot links. On Linux, launch Skydocked once after
              installing or updating it. Return to the bot page, choose Add bot and allow your browser to open
              Skydocked.
            </p>
            <p>
              Skydocked downloads templates it doesn’t have. If a template has changed, refresh the bot
              page and try again. If your version asks for an update or the download fails, choose
              Set up manually on the bot page.
            </p>
          </details>
        </div>
      </div>
    </>
  );
}
