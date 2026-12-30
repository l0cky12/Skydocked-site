import Link from "next/link";
import type { Articles } from ".";

export const permissions: Articles<"permissions"> = {
  "what-bots-can-do": (
    <>
      <p>
        These are the defaults, in the mode called Auto-review. Check them before you give a bot important files or
        accounts.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">By default</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Search the web", "Runs without asking. Your search goes to Bing."],
            ["Read files in the Library", "Runs without asking"],
            ["Write a file, save a fact or run a command", "Skydocked checks it. Ordinary actions run, others ask."],
            ["Run a command that uses the internet", "Runs without asking in a chat, unless it uses a saved secret"],
            ["Read from a connected app", "Skydocked checks it. Ordinary reads run, others ask."],
            ["Send, edit or delete in a connected app", "Asks first"],
            ["Use a secret from the Vault", "Asks first"],
          ].map(([action, result]) => (
            <tr key={action}>
              <td>{action}</td>
              <td>{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Skydocked asks an AI model to judge the actions it checks. The model can be wrong. It also receives the action and
        a few of your recent messages, and your provider may charge for it.
      </p>
      <h2>Change the defaults</h2>
      <ul>
        <li>
          <Link href="/docs/permissions/ask-first">Make bots ask more often</Link>
        </li>
        <li>
          <Link href="/docs/permissions/block-an-action">Block an action</Link>
        </li>
      </ul>
    </>
  ),
  "review-modes": (
    <>
      <p>
        Open <strong>Settings &gt; Permissions</strong> and find <strong>Review mode</strong>.
      </p>
      <ul>
        <li>
          <strong>Auto-review</strong> is the default. Skydocked checks what a bot wants to do and asks you when an action
          needs your approval.
        </li>
        <li>
          <strong>Run everything</strong> skips that check, including for spending and posting. Your{" "}
          <strong>Ask first</strong> and <strong>Never allow</strong> rules still work.
        </li>
      </ul>
      <p>
        We suggest Auto-review for most people. See{" "}
        <Link href="/docs/permissions/what-bots-can-do">what it allows</Link>.
      </p>
    </>
  ),
  "permission-cards": (
    <>
      <p>
        Read what the bot wants to do. Open <strong>Details</strong> to see all of it, including names, addresses and
        files.
      </p>
      <ul>
        <li>
          <strong>Allow</strong> approves it once.
        </li>
        <li>
          <strong>Deny</strong> stops it.
        </li>
      </ul>
      <h2>Stop being asked about a tool</h2>
      <p>
        In <strong>Settings &gt; Permissions</strong>, find the tool under <strong>Tool rules</strong> and choose{" "}
        <strong>Always allow</strong>. Do this only for tools you’re happy to leave alone.
      </p>
    </>
  ),
  "ask-first": (
    <>
      <ol>
        <li>
          Open <strong>Settings &gt; Permissions</strong>.
        </li>
        <li>
          Under <strong>Ask first</strong>, choose <strong>Add rule</strong>.
        </li>
        <li>Describe the rule in your own words, then save it.</li>
      </ol>
      <p>For example: “Ask before writing or changing any file.”</p>
      <p>
        The rule applies to every bot. A model decides whether an action matches, so it can miss one. For a firm limit,{" "}
        <Link href="/docs/permissions/block-an-action">block the action</Link>.
      </p>
      <p>
        <strong>Never ask</strong> works the other way. Keep those rules narrow.
      </p>
    </>
  ),
  "block-an-action": (
    <>
      <p>
        In <strong>Settings &gt; Permissions</strong>, find the tool under <strong>Tool rules</strong> and choose{" "}
        <strong>Never allow</strong>. It works in both review modes.
      </p>
      <p>
        <strong>Ask every time</strong> is less strict. It makes the tool ask you in Auto-review.
      </p>
      <h2>Limit internet access</h2>
      <p>
        Set <strong>Run command with network</strong> to <strong>Never allow</strong> or <strong>Ask every time</strong>.
      </p>
      <h2>Limit a connected app</h2>
      <p>
        Open <strong>App permissions</strong> and choose what bots can read or change there.
      </p>
    </>
  ),
  "what-commands-can-reach": (
    <>
      <p>On Windows, a bot’s commands run in a separate space.</p>
      <h2>Commands can</h2>
      <ul>
        <li>Read and change files in the bots’ shared work folder</li>
        <li>Read Windows and most installed programs</li>
        <li>Read the environment variables saved for your Windows account</li>
      </ul>
      <h2>Commands can’t</h2>
      <ul>
        <li>Open your other files</li>
        <li>See your screen</li>
        <li>Use your clipboard</li>
      </ul>
      <p>
        A command with internet access can send files from the work folder, so keep private files out of it. Don’t save API
        keys as environment variables. You can also{" "}
        <Link href="/docs/permissions/block-an-action">limit internet access</Link>.
      </p>
    </>
  ),
  "past-decisions": (
    <p>
      Open <strong>Settings &gt; Permissions</strong> and find <strong>Approval history</strong>. It shows what was allowed
      or denied, and whether you or a <Link href="/docs/permissions/permission-cards">rule</Link> decided. You can save it as
      CSV or JSON. Saved secrets are left out.
    </p>
  ),
};
