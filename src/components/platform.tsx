"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";

const subscribe = () => () => {};
function desktop() {
  if (/Android|iPhone|iPad/i.test(navigator.userAgent)) return "";
  if (/Win/.test(navigator.platform)) return "Windows";
  if (/Linux/.test(navigator.platform)) return "Linux";
  return "";
}
export function usePlatform() {
  return useSyncExternalStore(subscribe, desktop, () => "");
}
export function DownloadLink() {
  const os = usePlatform();
  return (
    <Link href="/download" className="cta">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      Download{os && " for " + os}
    </Link>
  );
}
