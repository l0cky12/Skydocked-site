import Link from "next/link";
import type { Articles } from ".";

export const routines: Articles<"routines"> = {
  "create-a-routine": (
    <>
      <p>A routine gives a bot a job to do at a time you choose.</p>
      <ol>
        <li>
          Open the bot’s chat and its details panel. Under <strong>Activity</strong>, find <strong>Routines</strong> and
          choose <strong>Add</strong>.
        </li>
        <li>
          Enter a title and describe <strong>What should happen</strong>. Each run starts fresh, so include everything
          the bot needs to know.
        </li>
        <li>Choose the days and time, then check the next five runs.</li>
        <li>
          Choose <strong>Create routine</strong>.
        </li>
      </ol>
      <p>
        For example: “List today’s calendar events in order. Point out any that overlap. If there are none, say the day is
        clear.”
      </p>
      <p>
        To hear only about changes, turn on <strong>Alert only when the result changes</strong>.
      </p>
      <p>
        Try it with <strong>Run now</strong> and answer any{" "}
        <Link href="/docs/routines/approvals-in-routines">permission cards</Link> before you rely on it.
      </p>
    </>
  ),
  "start-from-an-event": (
    <>
      <p>
        A routine can start when a new email arrives in Gmail or something happens in a GitHub repository.
      </p>
      <ol>
        <li>
          Connect <Link href="/docs/apps/connect-google">Gmail</Link> or{" "}
          <Link href="/docs/apps/connect-repositories">GitHub</Link>.
        </li>
        <li>
          <Link href="/docs/routines/create-a-routine">Create a routine</Link> and choose the event instead of a
          schedule.
        </li>
        <li>Add filters so that it runs only when you need it.</li>
      </ol>
      <p>
        Skydocked checks about once a minute and starts with events that happen after you save. A sender’s name isn’t
        proof of who wrote an email, so don’t rely on it for anything sensitive.
      </p>
    </>
  ),
  "keep-it-running": (
    <>
      <p>
        Yes, if you only closed the window. Routines keep running while Skydocked is in the notification area and your
        computer is awake. They stop if you <Link href="/docs/installing/close-or-quit">quit the app</Link>.
      </p>
      <p>
        If your computer was off for several scheduled runs, the routine runs once when Skydocked starts again.
      </p>
      <p>
        To start Skydocked with your computer, turn on <strong>Open at login</strong> in{" "}
        <strong>Settings &gt; General</strong>.
      </p>
    </>
  ),
  "approvals-in-routines": (
    <>
      <p>A routine can stop and wait for you to approve something. It won’t finish until you answer.</p>
      <p>
        Choose <strong>Run now</strong> while you’re at your computer to see what it asks for. If you’re comfortable with
        an action, you can{" "}
        <Link href="/docs/permissions/permission-cards">allow that tool every time</Link>.
      </p>
      <p>
        When an email or another event starts a routine, Skydocked is stricter. Your <strong>Always allow</strong> rules
        don’t apply, because someone else wrote the message that started it.
      </p>
    </>
  ),
  "manage-routines": (
    <>
      <p>
        Open the bot’s details panel. Under <strong>Activity</strong>, select a routine to see its history.
      </p>
      <ul>
        <li>
          <strong>Run now</strong> starts it right away.
        </li>
        <li>
          <strong>Pause</strong> stops future runs and keeps the settings. A run that has started continues.
        </li>
        <li>
          <strong>Delete</strong> stops the current run and removes the history. You can’t undo it.
        </li>
      </ul>
      <p>
        Missing a run? <Link href="/docs/troubleshooting/routine-didnt-run">Find out why</Link>.
      </p>
    </>
  ),
};
