import Link from "next/link";
import type { Articles } from ".";

export const apps: Articles<"apps"> = {
  "connect-google": (
    <>
      <p>
        You can connect Gmail, Calendar, Tasks, Docs, Sheets, Slides, Drive, Sites and Contacts. Start with the one you
        need and add more later.
      </p>
      <ol>
        <li>
          <Link href="/docs/models/choose-a-model">Set up a model</Link> first. Skydocked needs to know which AI provider
          would receive your Google data.
        </li>
        <li>
          Choose <strong>Connect apps</strong> in the sidebar, then <strong>Connect</strong> beside the Google app.
        </li>
        <li>Check the name of the AI provider and what it can receive. Continue only if you agree.</li>
        <li>Choose your Google account in the browser and review the permissions.</li>
        <li>Return to Skydocked and check that the right email address is connected.</li>
      </ol>
      <p>
        Bots can then read from the app, sometimes without asking. Sending, editing and deleting ask first unless you{" "}
        <Link href="/docs/permissions/what-bots-can-do">change the rules</Link>. The privacy policy lists{" "}
        <Link href="/privacy#google">what each Google app can access</Link>.
      </p>
    </>
  ),
  "google-sharing": (
    <>
      <p>
        The AI provider you allowed when you connected Google. It can receive results from every Google app and account
        you connect, in chats and in routines.
      </p>
      <h2>Stop sharing</h2>
      <ol>
        <li>
          Open <strong>Connect apps</strong> and find <strong>Google data and AI</strong>.
        </li>
        <li>
          Choose <strong>Stop sharing</strong> beside the provider.
        </li>
      </ol>
      <p>
        The provider stops receiving new Google data, and your Google sign-in stays. Skydocked can’t take back data that
        was already sent.
      </p>
      <p>
        Each provider needs its own permission. If you switch to a model from another provider, allow that provider here
        before it can use your Google data.
      </p>
    </>
  ),
  "google-accounts": (
    <>
      <ol>
        <li>
          Open the Google app in <strong>Connect apps</strong>.
        </li>
        <li>
          Choose <strong>Add another account</strong> and sign in.
        </li>
        <li>
          Choose <strong>Make default</strong> beside the account you want bots to use first.
        </li>
      </ol>
      <p>
        The default is separate for each app, so you can use a work calendar and a personal inbox. Check the address on a
        permission card before you allow it.
      </p>
    </>
  ),
  "connect-repositories": (
    <>
      <ol>
        <li>
          Open <strong>Connect apps</strong> and choose <strong>Sign in with GitHub</strong>.
        </li>
        <li>Sign in with your browser and pick the repositories your bots can use. Choose only the ones they need.</li>
        <li>Return to Skydocked and check the username and repository access.</li>
      </ol>
      <p>If the repositories belong to an organization, its owner may need to approve the request.</p>
      <p>
        You can then <Link href="/docs/routines/start-from-an-event">start a routine</Link> when something changes in a
        repository.
      </p>
    </>
  ),
  "connect-slack": (
    <>
      <p>
        You connect Slack through a Slack app that you create in your workspace, so you need permission to add apps
        there.
      </p>
      <ol>
        <li>
          In <strong>Connect apps</strong>, choose <strong>Connect</strong> beside Slack, then{" "}
          <strong>Connect a workspace</strong>.
        </li>
        <li>
          Choose <strong>Create the Slack app</strong>. Slack opens with the settings filled in.
        </li>
        <li>Install the app to your workspace and copy its bot token, which starts with xoxb-.</li>
        <li>
          In the Slack app’s basic information, create an app-level token with the connections:write scope. It starts
          with xapp-.
        </li>
        <li>
          Paste both tokens into Skydocked and choose <strong>Connect</strong>.
        </li>
        <li>In Slack, invite the app to each channel it should read.</li>
      </ol>
      <p>Treat both tokens like passwords.</p>
    </>
  ),
  "other-services": (
    <>
      <p>
        Open <strong>Connect apps</strong> from the sidebar, or press Ctrl Shift M. It also lists services such as Vercel
        and Tailscale. Follow the steps shown for each one.
      </p>
      <h2>Add your own server</h2>
      <p>
        You can add a server that isn’t on the list. Add only servers you trust. They run as you and have more access to
        your computer than <Link href="/docs/permissions/what-commands-can-reach">a bot’s own commands</Link>.
      </p>
    </>
  ),
  "disconnect-an-app": (
    <>
      <ul>
        <li>
          <strong>Google:</strong> choose <strong>Remove</strong> beside the account in each app. Removing it from the
          last one ends the Google sign-in.
        </li>
        <li>
          <strong>Other services:</strong> choose <strong>Manage</strong>, then <strong>Disconnect</strong>.
        </li>
      </ul>
      <p>
        Chats can still contain what a bot already read.{" "}
        <Link href="/docs/your-data/delete-your-data">Delete your data</Link> if you don’t want to keep it.
      </p>
    </>
  ),
};
