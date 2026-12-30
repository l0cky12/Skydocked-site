import Link from "next/link";
import type { Articles } from ".";

export const bots: Articles<"bots"> = {
  "create-a-bot": (
    <>
      <p>Each bot has its own name, instructions and chat. Make one for each job you want help with.</p>
      <ol>
        <li>
          Choose <strong>Create Bot</strong> in the sidebar, or press Ctrl N.
        </li>
        <li>
          Give it a name and an avatar, then choose <strong>Create</strong>.
        </li>
        <li>
          <Link href="/docs/bots/write-instructions">Write its instructions</Link>.
        </li>
      </ol>
      <h2>Other ways to get a bot</h2>
      <ul>
        <li>
          <Link href="/docs/bots/add-a-template">Add a ready-made one</Link>
        </li>
        <li>
          <Link href="/docs/bots/ask-dr-eggbot">Ask Dr. Eggbot to design it</Link>
        </li>
      </ul>
    </>
  ),
  "add-a-template": (
    <>
      <ol>
        <li>
          Choose a bot on the <Link href="/bots">Bots page</Link>.
        </li>
        <li>
          Select <strong>Add bot</strong> and let your browser open Skydocked.
        </li>
        <li>If Skydocked asks you to confirm, check the bot’s name first.</li>
      </ol>
      <p>
        Adding a template doesn’t connect any apps or start any routines. If you add the same one again, Skydocked opens
        the bot you have and keeps your edits.
      </p>
      <p>
        Nothing happened? <Link href="/docs/troubleshooting/add-bot-doesnt-open">Fix bot links</Link>.
      </p>
    </>
  ),
  "ask-dr-eggbot": (
    <>
      <p>Dr. Eggbot is a bot that writes instructions for other bots.</p>
      <ol>
        <li>
          <Link href="/bots/dr-eggbot">Add Dr. Eggbot</Link> if you don’t have it.
        </li>
        <li>Describe the bot you want and answer its questions.</li>
        <li>
          Choose <strong>Review bot</strong> and read the instructions. Change anything you like.
        </li>
        <li>
          Choose <strong>Create</strong>.
        </li>
      </ol>
    </>
  ),
  "write-instructions": (
    <>
      <p>
        Open <strong>Manage Bot</strong> from the details panel and find <strong>Instructions</strong>. The bot follows
        them in every chat.
      </p>
      <p>Say what the bot is for, how it should answer and anything it should always do. For example:</p>
      <ul>
        <li>“Help me plan weeknight dinners for four. Keep recipes under 30 minutes and end with a shopping list.”</li>
        <li>“Turn my meeting notes into a list of tasks. Put the person’s name first. Ask if a date is missing.”</li>
      </ul>
      <p>Try a real question, then adjust the wording. Leave out passwords and private keys.</p>
    </>
  ),
  "see-what-a-bot-is-doing": (
    <>
      <p>Open the bot’s chat and press Ctrl Alt B to show the details panel.</p>
      <ul>
        <li>
          <strong>Activity</strong> shows its tasks, routines and past actions.
        </li>
        <li>
          <strong>Library</strong> shows the files your bots work with. All your bots share it.
        </li>
        <li>
          <strong>Browser</strong> shows the web page it has open.
        </li>
      </ul>
    </>
  ),
  memory: (
    <>
      <p>
        Open <strong>Settings &gt; Memory</strong> to search, add or delete saved facts.
      </p>
      <ul>
        <li>A fact you add there reaches every bot.</li>
        <li>A fact that a bot saves in its own chat stays with that bot.</li>
      </ul>
      <p>
        Don’t save passwords or card numbers as facts.{" "}
        <Link href="/docs/your-data/keys-and-passwords">Use the Vault</Link> instead.
      </p>
    </>
  ),
  "organize-bots": (
    <>
      <p>Right-click a bot in the sidebar. You can:</p>
      <ul>
        <li>Pin it</li>
        <li>Move it to a section, or make a new section</li>
        <li>Mark it as unread</li>
        <li>Archive it</li>
        <li>Export its conversation as Markdown or JSON</li>
      </ul>
    </>
  ),
  "delete-a-bot": (
    <>
      <p>
        Right-click the bot in the sidebar and choose <strong>Delete</strong>. This also removes its conversation and
        routines, and you can’t undo it.
      </p>
      <p>
        To keep a copy, <Link href="/docs/your-data/back-up-chats">save the conversation</Link> first. To hide a bot
        without losing anything, archive it.
      </p>
      <p>Files in the shared Library can stay, so delete those separately.</p>
    </>
  ),
};
