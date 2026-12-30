import Link from "next/link";
import type { Articles } from ".";

export const gettingStarted: Articles<"getting-started"> = {
  "set-up-skydocked": (
    <>
      <p>
        You need Skydocked on your computer and an AI model for it to use. If you don’t have the app yet,{" "}
        <Link href="/docs/installing/install-on-windows">install it first</Link>.
      </p>
      <ol>
        <li>
          Open Skydocked. On the welcome screen, sign in to a plan or save an API key. Not sure which?{" "}
          <Link href="/docs/models/choose-a-model">Compare your choices</Link>.
        </li>
        <li>
          Choose <strong>Continue</strong>. The next screen shows whether your model is ready.
        </li>
        <li>
          Choose <strong>Start chatting</strong>.
        </li>
      </ol>
      <p>
        You start with one bot, the Chief of Staff. It asks two short questions, and you can skip them. When you’re
        ready for more, <Link href="/docs/bots/create-a-bot">create a bot</Link>.
      </p>
      <h2>Look around first</h2>
      <p>
        To see the app without connecting anything, choose <strong>Try the offline demo</strong> on the welcome
        screen. You can also try <Link href="/demo">sample chats in your browser</Link>.
      </p>
    </>
  ),
  "send-a-message": (
    <>
      <p>
        Type in the message field and press Enter. For a new line, press Shift and Enter.
      </p>
      <p>
        If you’d rather send with Ctrl and Enter, change <strong>Send message with</strong> in Settings.
      </p>
      <h2>When a bot asks for permission</h2>
      <p>
        A card appears in the chat. Read it, then choose <strong>Allow</strong> or <strong>Deny</strong>. Some actions
        run without a card, so check <Link href="/docs/permissions/what-bots-can-do">what a bot can do without asking</Link>.
      </p>
    </>
  ),
  "attach-files": (
    <>
      <p>
        Choose <strong>+</strong> beside the message field, then <strong>Attach files</strong>. You can add up to ten
        files to a message.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">File</th>
            <th scope="col">Largest size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PNG, JPEG, GIF or WebP image</td>
            <td>3.75 MB</td>
          </tr>
          <tr>
            <td>PDF</td>
            <td>10 MB</td>
          </tr>
          <tr>
            <td>Text file</td>
            <td>1 MB</td>
          </tr>
        </tbody>
      </table>
      <p>
        If you use a hosted model, its provider receives the files you attach.{" "}
        <Link href="/docs/your-data/who-receives-your-data">See where your chats go</Link>.
      </p>
    </>
  ),
  "keyboard-shortcuts": (
    <>
      <p>Press Ctrl and / in Skydocked to see the full list.</p>
      <table>
        <thead>
          <tr>
            <th scope="col">To do this</th>
            <th scope="col">Press</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Search", "Ctrl K"],
            ["Create a bot", "Ctrl N"],
            ["Create a room", "Ctrl Shift N"],
            ["Open Settings", "Ctrl ,"],
            ["Open Connect apps", "Ctrl Shift M"],
            ["Find in this chat", "Ctrl F"],
            ["Show or hide the details panel", "Ctrl Alt B"],
            ["Show or hide the sidebar", "Ctrl B"],
            ["Go to the previous or next bot", "Alt ↑ or Alt ↓"],
          ].map(([action, keys]) => (
            <tr key={action}>
              <td>{action}</td>
              <td>{keys}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ),
};
