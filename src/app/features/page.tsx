import Image from "next/image";
import Link from "next/link";
import { GroupChat, Routine } from "./examples";
import styles from "./features.module.css";

export const metadata = {
  alternates: { canonical: "/features" },
  title: "AI bot features, local models and routines",
  description:
    "Explore personal bots, voice calls, local and hosted models, group chats, routines and connected apps in Skydocked.",
};

function Icons({ names }: { names: string[] }) {
  return (
    <ul className={styles.icons}>
      {names.map((name) => (
        <li key={name}>
          <Image src={`/features/${name.toLowerCase()}.svg`} width={42} height={42} alt="" />
          {name}
        </li>
      ))}
    </ul>
  );
}

function Voice() {
  const bars = [7, 14, 26, 16, 37, 60, 34, 18, 28, 48, 78, 54, 27, 14, 24, 8];
  return (
    <div className={styles.voice} aria-hidden="true">
      {[bars, [...bars].reverse()].map((wave, i) => (
        <svg key={i} viewBox="0 0 109 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
          {wave.map((height, x) => (
            <path key={x} d={`M${x * 7 + 2} ${40 - height / 2}v${height}`} />
          ))}
        </svg>
      ))}
      <Image src="/art/juno.svg" width={160} height={105} alt="" />
    </div>
  );
}

export default function Features() {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <div className={styles.lead}>
          <h1>Features</h1>
          <section>
            <h2>Personal bots</h2>
            <p>
              Give each bot a name and its own instructions. Quill can turn meeting notes into a checklist
              while Tally keeps track of the budget.{" "}
              <Link href="/docs/bots/create-a-bot">Create a bot</Link> or{" "}
              <Link href="/bots">browse templates</Link>.
            </p>
          </section>
        </div>
        <div className={styles.crew} aria-hidden="true">
          {["quill", "fern", "tally"].map((name) => (
            <Image key={name} src={`/art/${name}.svg`} width={320} height={210} alt="" loading="eager" />
          ))}
        </div>
      </div>
      <div className={styles.pair}>
        <section>
          <Voice />
          <h2>Voice calls</h2>
          <p>
            On Linux, calls can run offline with Ollama and local speech models. Tools are unavailable
            during offline calls. Windows 0.2.0 doesn’t support voice calls.{" "}
            <Link href="#compatibility">Compare platforms</Link>.
          </p>
        </section>
        <section>
          <Icons names={["Ollama", "Claude", "OpenAI", "Gemini"]} />
          <h2>Local and hosted models</h2>
          <p>
            Run a model on your computer with <Link href="/docs/models/use-ollama">Ollama</Link> or{" "}
            <Link href="/docs/models/choose-a-model">connect a provider</Link>. Hosted models can receive chat
            history and tool results.{" "}
            <Link prefetch={false} href="/privacy">
              Privacy policy
            </Link>
          </p>
        </section>
      </div>
      <div className={styles.pair}>
        <section>
          <h2>Group chats</h2>
          <p><Link href="/docs/group-chats/create-a-room">Create a room</Link> and type @ to choose who answers. Try either question in the sample chat.</p>
          <GroupChat />
        </section>
        <section>
          <h2>Routines</h2>
          <p>
            <Link href="/docs/routines/create-a-routine">Schedule a routine</Link> for a morning inbox summary. Preview the next five runs before you save the routine. You can
            pause it or check past results.
          </p>
          <Routine />
        </section>
      </div>
      <section className={styles.apps}>
        <div>
          <h2>Connected apps</h2>
          <p>
            <Link href="/docs/apps/connect-google">Connect Google</Link> to find an open afternoon in Calendar
            and draft an invite in Gmail. <Link href="/docs/apps/connect-slack">Connect Slack</Link> to
            start a routine when a message arrives.
          </p>
        </div>
        <Icons names={["Gmail", "Calendar", "Docs", "Sheets", "Slack"]} />
      </section>
      <section id="compatibility" className={styles.compatibility}>
        <h2>Desktop compatibility</h2>
        <table>
          <thead>
            <tr><th scope="col">Platform</th><th scope="col">Requirements and limits</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Windows 11</th>
              <td>
                Version 0.2.0 requires a 64-bit x86 computer. It doesn’t include dictation, voice calls,
                Google Meet notes or in-app updates. <Link href="/docs/installing/windows-limits">Windows limits</Link>
              </td>
            </tr>
            <tr>
              <th scope="row">Linux</th>
              <td>
                Linux builds require 64-bit x86. Check the package for your distribution before installing.
                A package marked Unavailable has no installer on the download page.{" "}
                <Link href="/docs/installing/linux">Linux support</Link>
              </td>
            </tr>
          </tbody>
        </table>
        <p><Link href="/download">Check available downloads</Link></p>
      </section>
      <div className={styles.links}>
        <Link prefetch={false} href="/docs" className="add">
          Documentation
        </Link>
        <Link prefetch={false} href="/demo" className="textlink">
          Try the demo →
        </Link>
      </div>
    </div>
  );
}
