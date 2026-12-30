import Link from "next/link";
import type { Articles } from ".";

export const models: Articles<"models"> = {
  "choose-a-model": (
    <>
      <p>
        A model writes your bot’s replies. There are three ways to connect one. You can set up more than one and switch
        between them.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Choose this</th>
            <th scope="col">If you have</th>
            <th scope="col">Who receives your chats</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/docs/models/use-a-subscription">Subscription</Link>
            </td>
            <td>A plan that works with Claude Code, Codex, Grok or OpenCode</td>
            <td>That provider</td>
          </tr>
          <tr>
            <td>
              <Link href="/docs/models/use-an-api-key">API key</Link>
            </td>
            <td>A key from OpenAI, Anthropic, Gemini, OpenRouter or xAI</td>
            <td>That provider</td>
          </tr>
          <tr>
            <td>
              <Link href="/docs/models/use-ollama">Ollama</Link>
            </td>
            <td>A computer that can run a model</td>
            <td>Nobody, if the model runs on your computer</td>
          </tr>
        </tbody>
      </table>
      <p>
        If you already pay for one of those plans, start there. See <Link href="/docs/models/costs">what you pay for</Link>.
      </p>
    </>
  ),
  "use-a-subscription": (
    <>
      <p>Skydocked can use a plan you already have through Claude Code, Codex, Grok or OpenCode.</p>
      <ol>
        <li>
          Open <strong>Settings &gt; Providers</strong> and find your program under{" "}
          <strong>CLI subscriptions</strong>.
        </li>
        <li>
          If it isn’t on your computer, choose <strong>Install</strong>. Skydocked needs Node.js for this and tells you
          if it’s missing.
        </li>
        <li>
          Choose <strong>Sign in</strong> and finish in your browser.
        </li>
        <li>
          Return to Skydocked. If the status hasn’t changed, choose <strong>Check again</strong>.
        </li>
        <li>
          <Link href="/docs/models/switch-models">Pick one of its models</Link>.
        </li>
      </ol>
    </>
  ),
  "use-an-api-key": (
    <>
      <p>You can use a key from OpenAI, Anthropic, Gemini, OpenRouter or xAI.</p>
      <ol>
        <li>Create a key in your provider’s account.</li>
        <li>
          In Skydocked, open <strong>Settings &gt; Providers</strong> and choose <strong>Set up</strong> beside the
          provider.
        </li>
        <li>
          Paste the key and choose <strong>Save key</strong>.
        </li>
        <li>
          <Link href="/docs/models/switch-models">Pick a model</Link>. The provider’s models appear in the menu when the
          key works.
        </li>
      </ol>
      <p>
        Skydocked won’t show the key again. You can replace or delete it in the same place. Read{" "}
        <Link href="/docs/your-data/keys-and-passwords">how keys are stored</Link>.
      </p>
    </>
  ),
  "use-ollama": (
    <>
      <p>Ollama runs a model on your own computer. It needs no key, and your messages don’t go to an AI provider.</p>
      <ol>
        <li>
          Install <a href="https://ollama.com">Ollama</a> and download a model.
        </li>
        <li>Keep Ollama running.</li>
        <li>
          In Skydocked, open <strong>Settings &gt; Providers</strong> and check that Ollama says{" "}
          <strong>Running</strong>.
        </li>
        <li>
          <Link href="/docs/models/switch-models">Pick the model</Link> in your chat.
        </li>
      </ol>
      <p>Connected apps and web searches still use the internet.</p>
    </>
  ),
  "switch-models": (
    <>
      <ul>
        <li>
          <strong>For a chat,</strong> use the model menu in the message field.
        </li>
        <li>
          <strong>For a bot,</strong> open <strong>Manage Bot</strong> and choose a <strong>Model</strong>.
        </li>
      </ul>
      <p>If you set both, the chat’s model is used.</p>
      <h2>From Ollama to a hosted model</h2>
      <p>
        If you switch an existing chat to a hosted model, that provider can receive the earlier messages too. For
        anything you want to keep separate, start with a new bot.
      </p>
    </>
  ),
  costs: (
    <>
      <p>
        Your AI provider bills you or counts messages toward your plan. Check its rates before you start. Models that
        run in Ollama on your computer have no charge for each message.
      </p>
      <p>These also use your model:</p>
      <ul>
        <li>
          Each run of a <Link href="/docs/routines/create-a-routine">routine</Link>
        </li>
        <li>
          Some <Link href="/docs/permissions/what-bots-can-do">permission checks</Link> before a bot acts
        </li>
        <li>Every bot that answers in a group chat</li>
      </ul>
      <p>Set a spending limit with your provider if it offers one.</p>
    </>
  ),
};
