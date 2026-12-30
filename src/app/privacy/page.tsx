import { Sky } from "@/components/sky";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Skydocked uses Google data, what your AI provider receives and how to remove saved data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Sky title="Privacy" />
      <article className="wrap">
        <div className="policy">
          <p>Last updated December 30, 2026</p>
          <p>
            This policy covers Skydocked for Linux, its built-in Google connections and skydocked.com.
            Skydocked saves chats on the computer running its background service. If you use a hosted AI
            model, that provider can receive your chat history, including results from Google.
          </p>
          <p>
            <a href="#sharing">What Skydocked shares</a> · <a href="#remove">Disconnect and delete data</a> ·{" "}
            <a href="#contact">Contact us</a>
          </p>

          <section className="scroll-mt-20" id="google">
            <h2>What Skydocked accesses in Google</h2>
            <p>
              In <em>Apps</em>, you can connect one Google app or review all nine together. Google
              handles sign-in. Skydocked uses your email address and Google account ID to show which account a
              Bot will use. You can choose a different default account for each app.
            </p>
            <p>
              Skydocked uses the permissions you grant to carry out your requests. By default, a Bot can read
              from Google without asking you each time, though Skydocked asks about some reads. It asks before a
              Bot sends, creates, edits or deletes anything. You can change those rules in{" "}
              <em>Settings &gt; Permissions</em>.
            </p>
            <ul>
              <li>
                <strong>Gmail.</strong> Search message headers and snippets, read email text, save drafts and
                send messages.
              </li>
              <li>
                <strong>Calendar and Tasks.</strong> List calendars, read, create, edit and delete events,
                list tasks, create tasks and mark them complete.
              </li>
              <li>
                <strong>Docs, Sheets and Slides.</strong> Read existing content, create files and make edits,
                such as adding a row to a spreadsheet.
              </li>
              <li>
                <strong>Drive and Sites.</strong> Find files and sites using names, links, owners and
                modification details. The built-in Drive and Sites tools only read metadata. Docs, Sheets and
                Slides also use Drive metadata to find files.
              </li>
              <li>
                <strong>Contacts.</strong> Look up names, email addresses and phone numbers. Skydocked cannot
                edit your contacts.
              </li>
            </ul>
            <p>
              If you enable a routine that starts on new Gmail messages, Skydocked checks that inbox about
              once a minute without asking each time. The routine can receive the sender, recipients, subject,
              date, labels and a message preview. It can pass these details to your AI provider. Pause or
              remove the routine to stop these checks.
            </p>
            <p>
              Some permissions allow more than Skydocked currently does. Review Google’s permission screen
              before you approve access.
            </p>
          </section>

          <section className="scroll-mt-20" id="sharing">
            <h2>What Skydocked shares</h2>
            <p>
              Skydocked sends requests to Google to carry out the actions you choose. Sending an email shares
              it with the recipients. Creating, editing or deleting calendar events can email guests. Editing
              a shared file can make your changes visible to others who have access.
            </p>
            <p>
              Your AI provider can receive your messages, Google results and file contents to answer your
              questions. For example, if you ask a Bot to summarize an email, the message text can go to the
              model that writes the summary. Switching an existing chat to a hosted model can send earlier
              content to that provider.
            </p>
            <p>
              If you use hosted speech, the transcription service receives your audio and the playback service
              receives the text it reads aloud. If you run Skydocked on a remote computer, that computer
              processes and stores data for your profile.
            </p>
            <p>
              Check your provider’s retention and training settings before connecting. Google’s{" "}
              <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy">
                Limited Use requirements
              </a>{" "}
              prohibit using Google Workspace data to train shared AI models.
            </p>
          </section>

          <section>
            <h2>What stays on your computer</h2>
            <p>
              Skydocked stores account identifiers and your connected apps on the computer running its
              background service. It keeps a refresh token in the system keyring or an encrypted file so you
              can stay signed in after a restart.
            </p>
            <p>
              Chats, memories, files and backups can contain Google results. They can remain until you remove
              them, even after you disconnect Google or uninstall Skydocked. The keyring protects sign-in
              tokens separately from conversation history. Providers may keep their own copies under their
              retention policies.
            </p>
          </section>

          <section className="scroll-mt-20" id="remove">
            <h2>Disconnect and delete data</h2>
            <ol>
              <li>
                Open <em>Apps</em> and choose <em>Remove</em> beside the account in each app you want
                to disconnect. Removing the last connection for an account deletes Skydocked’s saved sign-in
                and asks Google to revoke access. This can affect other clients in the same Google Cloud
                project.
              </li>
              <li>
                Review or revoke access in{" "}
                <a href="https://myaccount.google.com/connections">Google Account connections</a>.
                Disconnecting does not undo changes in Google. Manage files, messages and events in their
                Google apps.
              </li>
              <li>
                To remove an entire Skydocked profile, first save any files you want to keep. Quit Skydocked
                and remove the app through your system package manager or delete the AppImage. Removing the
                app does not remove all local data. Contact support below for help locating your profile and
                removing it. Check for custom data folders. Deleting a profile also deletes other chats, keys
                and workspace files in those folders.
              </li>
              <li>
                Remove exports and backups separately. Contact your provider about deleting copies it holds.
              </li>
            </ol>
          </section>

          <section>
            <h2>Visiting this website</h2>
            <p>
              When you visit skydocked.com, the hosting service receives your IP address, browser information
              and the pages you request to deliver the site. The site saves your light or dark theme
              preference in your browser. These pages do not use advertising trackers.
            </p>
            <p>
              We use Vercel Web Analytics to count visits and see which pages people read. It records the page
              address, the time, the site that linked you here, your approximate location, and your browser,
              operating system and device type. It doesn’t use third-party cookies. Vercel says it recognizes a
              visit by a code made from the request, discards that code after 24 hours and doesn’t tie the data
              to you or your IP address. Read{" "}
              <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy details</a>.
            </p>
          </section>

          <section className="scroll-mt-20" id="contact">
            <h2>Support and privacy requests</h2>
            <p>
              Email <a href={`mailto:${site.support}`}>{site.support}</a> for help with Skydocked or to
              request deletion of information you sent to support. Skydocked support uses your address and the
              details you send to respond. Leave out private messages, passwords, sign-in links and codes.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
