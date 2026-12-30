import Link from "next/link";
import { Sky } from "@/components/sky";
import { site } from "@/lib/site";

export const metadata = {
  title: "FAQ",
  description: "How to get started with Skydocked, try the demo, connect accounts and understand AI costs and privacy.",
  alternates: { canonical: "/faq" },
};

export default function FAQ() {
  return (
    <>
      <Sky title="FAQ" />
      <article className="wrap">
        <div className="policy faq">
          <details open>
            <summary>How do I get started?</summary>
            <p>
              Try a sample chat in the <Link href="/demo">browser demo</Link>. To use your own bots,{" "}
              <Link href="/download">download Skydocked</Link>, install it and open the app. Then{" "}
              <Link href="/bots">choose a bot</Link> and select <strong>Add bot</strong>.
            </p>
          </details>
          <details>
            <summary>Do I need an account?</summary>
            <p>
              You can try the demo without an account. If you connect a Google app on your desktop,
              Google asks you to sign in and choose what Skydocked can access.
            </p>
          </details>
          <details>
            <summary>What does it cost?</summary>
            <p>
              The demo uses prewritten replies and costs no AI credits. For live chats with a hosted
              model, check your AI provider’s rates.
            </p>
          </details>
          <details>
            <summary>Where do my chats go?</summary>
            <p>
              On Linux, Skydocked saves chats on the computer running its background service. If you use
              a hosted AI model, its provider may receive your chat history, including results from Google.{" "}
              <Link href="/privacy">Read the privacy policy</Link>.
            </p>
          </details>
          <details>
            <summary>Which platforms are supported?</summary>
            <p>
              The desktop app runs on Windows and Linux. You can also try sample conversations in a browser.
            </p>
          </details>
          <p className="faq-contact">
            Still have questions? <a href={`mailto:${site.support}`}>Contact support ↗</a>
          </p>
        </div>
      </article>
    </>
  );
}
