import Image from "next/image";
import Link from "next/link";
import { GroupChat, Routine } from "./examples";
import styles from "./features.module.css";

export const metadata = {
  title: "Features",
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
              while Tally keeps track of the budget.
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
            Start speaking to interrupt a bot mid-sentence. On Linux, you can call a bot offline with Ollama
            and local speech models. Tools are unavailable during offline calls.
          </p>
        </section>
        <section>
          <Icons names={["Ollama", "Claude", "OpenAI", "Gemini"]} />
          <h2>Local and hosted models</h2>
          <p>
            Run a model on your computer with Ollama or connect a provider. Hosted models can receive chat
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
          <p>Type @ and a bot’s name to choose who answers. Try either question in the sample chat.</p>
          <GroupChat />
        </section>
        <section>
          <h2>Routines</h2>
          <p>
            Schedule a morning inbox summary. Preview the next five runs before you save the routine. You can
            pause it or check past results.
          </p>
          <Routine />
        </section>
      </div>
      <section className={styles.apps}>
        <div>
          <h2>Connected apps</h2>
          <p>
            Find an open afternoon in Google Calendar and draft an invite in Gmail. A message in a Slack
            channel can start a routine.
          </p>
        </div>
        <Icons names={["Gmail", "Calendar", "Docs", "Sheets", "Slack"]} />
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
