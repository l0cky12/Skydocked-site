"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

let returnCode: string | undefined;

function captureReturn() {
  const hash = location.hash;
  if (!hash.startsWith("#from=")) return;
  returnCode = /^#from=([a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})$/.exec(hash)?.[1];
  history.replaceState(history.state, "", location.pathname + location.search);
}

export function CatalogReturn() {
  const path = usePathname();
  useEffect(() => {
    captureReturn();
    window.addEventListener("hashchange", captureReturn);
    return () => window.removeEventListener("hashchange", captureReturn);
  }, [path]);
  return null;
}

export function AddBot({ id, name, version }: { id: string; name: string; version: number }) {
  const [help, setHelp] = useState(false);
  function launch() {
    captureReturn();
    const url = new URL(`orbit-bot://install/${id}/${version}`);
    if (returnCode) url.searchParams.set("from", returnCode);
    setHelp(true);
    window.location.assign(url.href);
  }
  return (
    <>
      <button className="add" aria-label={`Add bot: ${name}`} onClick={launch}>
        <span aria-hidden="true">+</span> Add bot
      </button>
      {help && (
        <div className="launch-help" role="status">
          Allow your browser to open Skydocked. If the template changed, refresh this page and try again.
          Can’t download it?{" "}
          <Link href={`/bots/${id}#manual-setup`}>Set up manually</Link>. If nothing opens,{" "}
          <Link href="/download">install Skydocked</Link>, start it once and{" "}
          <button onClick={launch}>try again</button>.
        </div>
      )}
    </>
  );
}
