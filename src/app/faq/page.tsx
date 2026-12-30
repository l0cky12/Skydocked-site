import Link from "next/link";
import { Sky } from "@/components/sky";
import { site } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/faq" },
  title: "FAQ about AI costs, privacy and setup",
  description: "How to get started with Skydocked, try the demo, connect accounts and understand AI costs and privacy.",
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
              The demo needs no account. For desktop chats, you can use a local model, a provider API key
              or a <Link href="/docs/models/use-a-subscription">compatible subscription</Link>. If you connect a Google app on your desktop,
              Google asks you to sign in and choose what Skydocked can access.
            </p>
          </details>
          <details>
            <summary>What does it cost?</summary>
            <p>
              The demo uses prewritten replies and costs no AI credits. Local Ollama models have no
              per-message charge. Hosted providers bill for usage or count messages toward your plan.
              Routines and each bot in a group chat can add to usage.{" "}
              <Link href="/docs/models/costs">Check what uses your plan</Link>.
            </p>
          </details>
          <details>
            <summary>Where do my chats go?</summary>
            <p>
              On Windows, Skydocked saves chats on your computer. On Linux, it saves them on the computer
              running its background service. Hosted models can receive messages, attachments and results
              from connected apps. <Link href="/docs/your-data/who-receives-your-data">See who receives your data</Link>.{" "}
              <Link href="/privacy">Read the privacy policy</Link>.
            </p>
          </details>
          <details>
            <summary>Which platforms are supported?</summary>
            <p>
              The Windows installer requires Windows 11 on a 64-bit x86 computer. Linux packages depend
              on your distribution and release availability. <Link href="/download">Check downloads</Link> or{" "}
              <Link href="/features#compatibility">compare platform limits</Link>.
            </p>
          </details>
          <details>
            <summary>Can I chat offline?</summary>
            <p>
              Yes, once you’ve installed <Link href="/docs/models/use-ollama">Ollama and a local model</Link>.
              Keep Ollama running and select that model in your chat. Web searches, connected apps and
              hosted models still need internet access.
            </p>
          </details>
          <details>
            <summary>How much memory do I need for a local model?</summary>
            <p>
              Memory requirements depend on the model you choose. Check its requirements before you
              download it. If it won’t fit on your computer, try a smaller model or{" "}
              <Link href="/docs/models/choose-a-model">choose a hosted provider</Link>.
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
