import Link from "next/link";
import { site } from "@/lib/site";
import type { Articles } from ".";

export const troubleshooting: Articles<"troubleshooting"> = {
  "bot-doesnt-answer": (
    <>
      <p>Try these in order:</p>
      <ol>
        <li>
          Open <strong>Settings &gt; Providers</strong> and choose <strong>Check again</strong>.
        </li>
        <li>Read any message beside your provider. You may need to sign in again or replace the key.</li>
        <li>Check that your provider account has credit and hasn’t reached its limit.</li>
        <li>If you use Ollama, make sure it’s running.</li>
        <li>
          <Link href="/docs/models/switch-models">Pick another model</Link> and send the message again.
        </li>
        <li>
          <Link href="/docs/installing/close-or-quit">Quit Skydocked</Link>, then open it again.
        </li>
      </ol>
      <p>
        Still stuck? <Link href="/docs/troubleshooting/get-help">Contact support</Link>.
      </p>
    </>
  ),
  "add-bot-doesnt-open": (
    <ol>
      <li>
        Make sure you ran the <Link href="/docs/installing/install-on-windows">Windows installer</Link>. It sets up bot
        links.
      </li>
      <li>
        Return to the bot’s page and choose <strong>Add bot</strong> again. Allow your browser to open Skydocked.
      </li>
      <li>If Skydocked says the template changed, refresh the page and try again.</li>
      <li>
        If it still doesn’t work, follow the steps under <strong>Set up manually</strong> on the bot’s page.
      </li>
    </ol>
  ),
  "google-wont-connect": (
    <>
      <h2>You can’t start signing in</h2>
      <p>
        <Link href="/docs/models/choose-a-model">Set up a model</Link> first. Skydocked asks which AI provider can receive
        your Google data before it opens Google.
      </p>
      <h2>Google refuses the account</h2>
      <p>If it’s a work or school account, its administrator may block new apps. Ask them or use another account.</p>
      <h2>An account says Reconnect</h2>
      <p>Choose it and sign in again. This can happen after you change your Google password.</p>
    </>
  ),
  "cant-open-web-pages": (
    <>
      <p>
        On Windows, version 0.2.0 may not find your browser, even if Chrome is installed. Bots can still search the web.
      </p>
      <p>
        For now, paste the text you need into the chat or{" "}
        <Link href="/docs/getting-started/attach-files">attach it as a file</Link>.
      </p>
    </>
  ),
  "command-doesnt-work": (
    <>
      <p>Commands run in a separate space on your computer, so some programs don’t work there:</p>
      <ul>
        <li>Git Bash</li>
        <li>Some programs that are installed only for your account</li>
      </ul>
      <p>
        If a command can’t reach the internet, check whether you’ve{" "}
        <Link href="/docs/permissions/block-an-action">limited internet access</Link>.
      </p>
    </>
  ),
  "routine-didnt-run": (
    <ul>
      <li>
        <Link href="/docs/routines/keep-it-running">Was Skydocked running</Link> and your computer awake?
      </li>
      <li>Is the routine paused?</li>
      <li>
        Is it waiting for <Link href="/docs/routines/approvals-in-routines">your approval</Link>? Open its history to
        check.
      </li>
      <li>Was the last run still going? If so, Skydocked skips the next one.</li>
    </ul>
  ),
  "voice-doesnt-work": (
    <p>
      Dictation and voice calls aren’t available on Windows in version 0.2.0. See{" "}
      <Link href="/docs/installing/windows-limits">what else is missing</Link>.
    </p>
  ),
  "get-help": (
    <>
      <p>
        Email <a href={`mailto:${site.support}`}>{site.support}</a>. Tell us:
      </p>
      <ul>
        <li>What you did</li>
        <li>What you expected</li>
        <li>What happened instead</li>
        <li>
          Your Skydocked version. In the account menu, open <strong>More</strong>, then <strong>About Skydocked</strong>.
        </li>
      </ul>
      <p>Leave out passwords, keys, private messages and other people’s details.</p>
      <h2>Reports from inside the app</h2>
      <p>
        If you use <strong>Report a bug</strong> in Skydocked, your report is posted publicly. For anything private or a
        security problem, use email instead.
      </p>
      <p>
        You may find a quicker answer in <Link href="/docs">the docs</Link>.
      </p>
    </>
  ),
};
