import { ProductData } from "@/components/structured-data";
import { Orbit } from "@/components/sky";
import Link from "next/link";
import { ScreenTour } from "@/components/screen-tour";
import { Conversation } from "@/components/demo";
import { DownloadLink } from "@/components/platform";
import { examples } from "@/lib/examples";
import { featured } from "@/lib/catalog";
import { Spotlight } from "@/components/catalog";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <ProductData />
      <section className="hero">
        <Orbit />
        <h1>
          Your own <span>AI bots.</span>
        </h1>
        <p>
          Skydocked is a desktop app for personal AI bots. Each bot has its own instructions, and they all
          share one Library of files.
        </p>
        <div className="row">
          <DownloadLink />
          <Link href="/docs" className="secondary">
            Documentation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <ScreenTour />
      <section className="below">
        <div className="split">
          <div>
            <h2>Sample chat</h2>
            <p>Quill has the notes from yesterday’s meeting. Pick a question to see what it remembers.</p>
            <Link href="/demo" className="textlink">
              More demos →
            </Link>
          </div>
          <Conversation example={examples[2]} />
        </div>
        <div className="split workflow">
          <div>
            <h2>App walkthrough</h2>
            <p>
              This 19-second clip shows a permission request and where to find it later in the activity log.
            </p>
            <Link className="textlink" href="/features">
              All features →
            </Link>
          </div>
          <video
            controls
            playsInline
            preload="none"
            poster="/media/workflow.webp"
            aria-label="Skydocked desktop walkthrough"
          >
            <source src="/media/workflow.webm" type="video/webm" />
            <track default kind="captions" src="/media/workflow.vtt" srcLang="en" label="English" />
          </video>
        </div>
        <div className="heading">
          <h2>Bot templates</h2>
          <Link href="/bots" className="textlink">
            All bots →
          </Link>
        </div>
        <Spotlight bots={featured} />
      </section>
      <section className="outro">
        <h2>Get Skydocked for your desktop</h2>
        <DownloadLink />
      </section>
    </>
  );
}
