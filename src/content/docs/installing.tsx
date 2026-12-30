import Link from "next/link";
import type { Articles } from ".";

export const installing: Articles<"installing"> = {
  "install-on-windows": (
    <>
      <p>
        You need Windows 11 on a 64-bit x86 computer. Skydocked installs for your account only, so you don’t need an
        administrator.
      </p>
      <ol>
        <li>
          Open the <Link href="/download">Download page</Link> and choose <strong>Download</strong> beside Windows 11.
        </li>
        <li>
          <Link href="/docs/installing/check-your-download">Check your download</Link>.
        </li>
        <li>
          Open the file. If Windows says the publisher is unknown and the checksum matched, choose{" "}
          <strong>More info</strong>, then <strong>Run anyway</strong>.
        </li>
        <li>Follow the installer, then open Skydocked from the Start menu.</li>
      </ol>
      <p>
        Next, <Link href="/docs/getting-started/set-up-skydocked">set up Skydocked</Link>.
      </p>
    </>
  ),
  "check-your-download": (
    <>
      <p>
        A checksum is a code worked out from a file. If yours matches the one on our Download page, you have the file
        we published.
      </p>
      <ol>
        <li>Open PowerShell in the folder with your download.</li>
        <li>
          Run this command. Change the name to match your file.
          <pre>
            <code>Get-FileHash .\Skydocked_0.2.0_x64-setup.exe</code>
          </pre>
        </li>
        <li>
          Compare the result with the SHA-256 checksum on the <Link href="/download">Download page</Link>. Capital and
          small letters don’t matter.
        </li>
      </ol>
      <p>If anything else differs, delete the file and download it again.</p>
    </>
  ),
  "windows-warning": (
    <>
      <p>
        The Windows installer isn’t signed yet, so Windows can’t tell who made it. It may say that the publisher is
        unknown.
      </p>
      <p>
        <Link href="/docs/installing/check-your-download">Check your download</Link> first. If the checksum matches,
        choose <strong>More info</strong>, then <strong>Run anyway</strong>. If it doesn’t match, delete the file.
      </p>
      <p>
        Only do this for a file from our <Link href="/download">Download page</Link>.
      </p>
    </>
  ),
  "update-skydocked": (
    <>
      <p>Version 0.2.0 can’t update itself on Windows, so you install each new version yourself.</p>
      <ol>
        <li>
          Read what’s new in the <Link href="/changelog">Changelog</Link>.
        </li>
        <li>
          <Link href="/docs/your-data/back-up-chats">Back up your conversations</Link>.
        </li>
        <li>
          <Link href="/docs/installing/close-or-quit">Quit Skydocked</Link>.
        </li>
        <li>
          <Link href="/docs/installing/install-on-windows">Download and run the new installer</Link>.
        </li>
      </ol>
    </>
  ),
  "close-or-quit": (
    <>
      <p>
        Closing the window leaves Skydocked running in the notification area, beside the Windows clock. Your routines
        keep working.
      </p>
      <p>
        To stop it, right-click its icon there and choose <strong>Quit Skydocked</strong>.
      </p>
      <p>
        If you’d like closing the window to quit the app, turn off <strong>Show in system tray</strong> in{" "}
        <strong>Settings &gt; General</strong>. Routines then stop when you close it.
      </p>
    </>
  ),
  "windows-limits": (
    <>
      <p>Version 0.2.0 for Windows doesn’t include these features:</p>
      <ul>
        <li>Dictation and voice calls</li>
        <li>Google Meet notes</li>
        <li>Updates from inside the app</li>
      </ul>
      <p>
        Bots may also be unable to <Link href="/docs/troubleshooting/cant-open-web-pages">open web pages</Link>. Watch
        the <Link href="/changelog">Changelog</Link> for changes.
      </p>
    </>
  ),
  nightly: (
    <>
      <p>
        Skydocked Nightly has the newest changes and can break. It’s a separate Windows app with its own chats, so you
        can keep it beside the regular one.
      </p>
      <p>
        When a build is available, you’ll find it on the <Link href="/download">Download page</Link>. Set up a model
        again the first time you open it.
      </p>
      <p>These articles describe the regular version, so some steps may look different in Nightly.</p>
    </>
  ),
  linux: (
    <>
      <p>
        The <Link href="/download">Download page</Link> lists each Linux package. If one says Unavailable, it hasn’t
        been published yet.
      </p>
      <p>
        These articles describe the Windows version. In the meantime, you can{" "}
        <Link href="/demo">try sample chats in your browser</Link> on any computer.
      </p>
    </>
  ),
  uninstall: (
    <>
      <ol>
        <li>
          Save anything you want to keep. <Link href="/docs/your-data/back-up-chats">Back up your conversations</Link>{" "}
          and save files from the Library.
        </li>
        <li>
          <Link href="/docs/installing/close-or-quit">Quit Skydocked</Link>.
        </li>
        <li>
          Uninstall it in Windows Settings under <strong>Apps</strong>.
        </li>
      </ol>
      <p>
        Chats and other data can stay on your computer.{" "}
        <Link href="/docs/your-data/delete-your-data">Delete your data</Link> if you don’t plan to come back.
      </p>
    </>
  ),
};
