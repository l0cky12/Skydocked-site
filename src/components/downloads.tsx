"use client";
import { useState } from "react";
import { usePlatform } from "./platform";
import type { Release } from "@/lib/releases";

const packages = [
  ["windows", "Windows 11", "Windows installer"],
  ["deb", "Debian and Ubuntu", "Debian 13 or Ubuntu 24.04 and later · .deb"],
  ["appimage", "Other Linux distributions", "glibc 2.39 or later · AppImage"],
  ["arch", "Arch Linux", "Arch package"],
] as const;

function Checksum({ hash }: { hash: string }) {
  const [label, setLabel] = useState("Copy checksum");
  async function copy() {
    try {
      await navigator.clipboard.writeText(hash);
      setLabel("Copied");
    } catch {
      setLabel("Select the checksum to copy it");
    }
  }
  return (
    <div className="checksum">
      <span>SHA-256</span> <code>{hash}</code>{" "}
      <button aria-live="polite" onClick={copy}>
        {label}
      </button>
    </div>
  );
}
/** Nothing until the first nightly is published. */
export function NightlyDownload({ nightly }: { nightly?: Release }) {
  const file = nightly?.files.find((f) => f.kind === "windows");
  if (!nightly || !file) return null;
  const [year, month, day] = nightly.date.split("-").map(Number);
  const built = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  return (
    <section className="nightly" aria-labelledby="nightly">
      <p>
        Want new features early? Skydocked Nightly is a separate Windows app with the newest changes. It keeps
        its own chats, so you can use it beside Skydocked. Expect some things to break.
      </p>
      <article className="package">
        <div className="pack">
          <div>
            <h2 id="nightly">Skydocked Nightly</h2>
            <p>Windows 11 · built {built}</p>
          </div>
          <a href={file.url} className="add" download aria-label="Download Skydocked Nightly">
            Download
          </a>
        </div>
        <Checksum hash={file.sha256} />
      </article>
    </section>
  );
}
export function Downloads({ releases }: { releases: Release[] }) {
  const os = usePlatform();
  const ordered = os === "Linux" ? [...packages.slice(1), packages[0]] : packages;
  return (
    <>
      <p>
        {os ? `We’ve put ${os} first. You can choose any package.` : "Choose a package for your computer."}{" "}
        All builds are for 64-bit x86 computers.
      </p>
      {!releases.length && <p className="fine">There are no published installers available right now.</p>}
      {ordered.map(([kind, name, description]) => {
        const release = releases.find((r) => r.files.some((f) => f.kind === kind));
        const file = release?.files.find((f) => f.kind === kind);
        return (
          <article className="package" key={kind}>
            <div className="pack">
              <div>
                <h2>{name}</h2>
                <p>
                  {description}
                  {release && ` · v${release.version}`}
                </p>
              </div>
              {file ? (
                <a href={file.url} className="add" download aria-label={`Download ${name}`}>
                  Download
                </a>
              ) : (
                <span className="muted">Unavailable</span>
              )}
            </div>
            {file && <Checksum hash={file.sha256} />}
          </article>
        );
      })}
    </>
  );
}
