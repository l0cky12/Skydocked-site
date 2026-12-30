import Link from "next/link";
import type { Articles } from ".";

export const groupChats: Articles<"group-chats"> = {
  "create-a-room": (
    <>
      <p>A room is a chat with two or more of your bots. Each bot keeps its own instructions.</p>
      <ol>
        <li>
          Choose <strong>New room</strong> in the sidebar, or press Ctrl Shift N.
        </li>
        <li>Pick at least two bots. The first one you pick leads the room.</li>
        <li>
          Give the room a title and choose <strong>Create room</strong>.
        </li>
      </ol>
      <p>
        Next, see <Link href="/docs/group-chats/choose-who-answers">how to choose who answers</Link>.
      </p>
    </>
  ),
  "choose-who-answers": (
    <>
      <ul>
        <li>
          <strong>One bot:</strong> type @ and its name.
        </li>
        <li>
          <strong>Several bots:</strong> mention each one. They answer at the same time.
        </li>
        <li>
          <strong>The lead bot:</strong> mention nobody.
        </li>
      </ul>
      <p>
        If a bot needs permission, the card shows which one is asking. Your{" "}
        <Link href="/docs/permissions/what-bots-can-do">permission rules</Link> apply in rooms too.
      </p>
    </>
  ),
  "stop-a-reply": (
    <p>
      Use the stop button beside a bot’s name to stop that bot. To stop every bot in the room, choose{" "}
      <strong>Stop all</strong>.
    </p>
  ),
  "change-or-delete-a-room": (
    <>
      <p>Open the room’s menu.</p>
      <ul>
        <li>
          <strong>Rename</strong> changes its title.
        </li>
        <li>
          <strong>Change Bots</strong> adds or removes bots. A room needs at least two.
        </li>
        <li>
          <strong>Delete</strong> removes the room and its messages. You can’t undo it. The bots and their own chats stay.
        </li>
      </ul>
    </>
  ),
};
