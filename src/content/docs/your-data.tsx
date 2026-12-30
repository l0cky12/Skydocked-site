import Link from "next/link";
import type { Articles } from ".";

export const yourData: Articles<"your-data"> = {
  "who-receives-your-data": (
    <>
      <p>
        Skydocked saves your chats, files and settings on your computer. The services you connect also receive what they
        need to answer you.
      </p>
      <ul>
        <li>
          <strong>A hosted AI provider</strong> receives your messages, attached files and results from connected apps when
          a bot uses its model.
        </li>
        <li>
          <strong>A connected app</strong>, such as Gmail, receives the requests a bot makes there.
        </li>
        <li>
          <strong>Bing</strong> receives a bot’s web searches.
        </li>
      </ul>
      <p>
        To keep messages away from AI providers, <Link href="/docs/models/use-ollama">use Ollama</Link>. Read the{" "}
        <Link href="/privacy">privacy policy</Link> for the details.
      </p>
    </>
  ),
  "keys-and-passwords": (
    <>
      <p>Never paste a password or key into a chat. Use one of these places:</p>
      <h2>Model keys</h2>
      <p>
        Save them in <strong>Settings &gt; Providers</strong>. Skydocked keeps them in a file that only your Windows
        account can open. The file isn’t encrypted, so protect your account with a password and don’t share it.
      </p>
      <h2>Everything else</h2>
      <p>
        Use <strong>Settings &gt; Vault</strong>, which is encrypted. It holds logins, payment cards, contact details and
        keys for other services.
      </p>
      <p>
        Bots see the name of a secret, and Skydocked fills in the value when an action needs it. Bots can read your contact
        details and the last four digits of a card.
      </p>
      <p>
        <Link href="/docs/your-data/back-up-the-vault">Back up your Vault</Link> so you don’t lose it.
      </p>
    </>
  ),
  "back-up-chats": (
    <>
      <ol>
        <li>
          Open <strong>Settings &gt; General</strong> and choose <strong>Open</strong> beside{" "}
          <strong>Backup and import</strong>.
        </li>
        <li>
          Beside <strong>Every conversation</strong>, choose <strong>Save backup</strong>.
        </li>
      </ol>
      <p>You can also save one conversation as HTML, Markdown or JSON.</p>
      <h2>Import a backup</h2>
      <p>
        Only JSON files can be imported. An imported conversation is a read-only copy, so you can read it but not continue
        it.
      </p>
      <h2>What isn’t included</h2>
      <p>
        This covers conversations, not your whole setup. Save files from the Library and{" "}
        <Link href="/docs/your-data/back-up-the-vault">back up your Vault</Link> separately.
      </p>
    </>
  ),
  "back-up-the-vault": (
    <>
      <ol>
        <li>
          Open <strong>Settings &gt; Vault</strong>.
        </li>
        <li>
          Open <strong>Vault tools</strong> and choose <strong>Back up</strong>.
        </li>
        <li>Pick a passphrase and keep it somewhere safe. Nobody can open the backup without it.</li>
      </ol>
      <p>
        To load the backup on another computer, choose <strong>Restore</strong> in the same place. It adds to the Vault
        there and deletes nothing.
      </p>
    </>
  ),
  "delete-your-data": (
    <>
      <ul>
        <li>
          <strong>Conversations:</strong> <Link href="/docs/bots/delete-a-bot">delete the bot</Link>.
        </li>
        <li>
          <strong>Facts:</strong> open <Link href="/docs/bots/memory">Settings &gt; Memory</Link>.
        </li>
        <li>
          <strong>Files:</strong> delete them in the Library.
        </li>
        <li>
          <strong>Connected accounts:</strong> <Link href="/docs/apps/disconnect-an-app">disconnect each app</Link>.
        </li>
      </ul>
      <p>
        Backups you saved and copies held by your AI provider need to be deleted separately. To remove everything, follow
        the steps in the <Link href="/privacy#remove">privacy policy</Link>.
      </p>
    </>
  ),
};
