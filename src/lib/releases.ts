import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  MANIFEST_NAME,
  MAX_MANIFEST_BYTES,
  downloadPath,
  isFileName,
  isVersion,
  parseManifest,
  storageKey,
} from "./release-manifest.mjs";

export type Release = {
  version: string;
  date: string;
  sections: { title: string; items: string[] }[];
  files: { kind: "windows" | "deb" | "appimage" | "arch"; url: string; sha256: string }[];
};

type Feed = { manifest: string; file: (version: string, name: string) => string };

/** This website's own public repository. The desktop repository can stay private. */
const GITHUB_RELEASES = "https://github.com/l0cky12/Skydocked-site/releases";

const githubFeed: Feed = {
  manifest: `${GITHUB_RELEASES}/latest/download/${MANIFEST_NAME}`,
  file: (version, name) => `${GITHUB_RELEASES}/download/v${version}/${name}`,
};

/**
 * GitHub Releases, unless SKYDOCKED_RELEASES_BASE_URL names other storage. An empty value turns
 * downloads off. Other storage has <base>/releases.json and <base>/releases/<version>/<file>.
 */
function getFeed(): Feed | null {
  const raw = process.env.SKYDOCKED_RELEASES_BASE_URL;
  if (raw === undefined) return githubFeed;
  const base = parseBaseUrl(raw.trim());
  if (!base) return null;
  return { manifest: `${base}/${MANIFEST_NAME}`, file: (version, name) => `${base}/${storageKey(version, name)}` };
}

function parseBaseUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (!local && url.hostname !== "skydocked.com" && !url.hostname.endsWith(".skydocked.com")) return null;
    if (url.protocol !== "https:" && !(local && url.protocol === "http:")) return null;
    if (url.username || url.password || url.search || url.hash) return null;
    return url.href.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

async function fetchManifest(feed: Feed): Promise<unknown> {
  const response = await fetch(feed.manifest, {
    // GitHub serves release files through a redirect to its own storage.
    redirect: feed === githubFeed ? "follow" : "error",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`manifest request returned ${response.status}`);
  const text = await response.text();
  if (text.length > MAX_MANIFEST_BYTES) throw new Error("manifest is too large");
  return JSON.parse(text);
}

/**
 * Published releases, newest first. Empty when storage is not configured or
 * unreachable. Cached for about a minute and tagged `releases`, so a new
 * publication appears without a deploy.
 */
export async function getReleases(): Promise<Release[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("releases");

  const feed = getFeed();
  if (!feed) return [];
  try {
    return parseManifest(await fetchManifest(feed)).map((r) => ({
      version: r.version,
      date: r.date,
      sections: r.sections,
      files: r.files.map((f) => ({ kind: f.kind, url: downloadPath(r.version, f.name), sha256: f.sha256 })),
    }));
  } catch (error) {
    console.error("Could not load releases:", error instanceof Error ? error.message : error);
    return [];
  }
}

/**
 * Storage URL for a published file, or null when the manifest does
 * not list it. Used by the same-origin download route.
 */
export async function getReleaseFileTarget(version: string, name: string): Promise<string | null> {
  const feed = getFeed();
  if (!feed || !isVersion(version) || !isFileName(name)) return null;
  const releases = await getReleases();
  const listed = releases.some(
    (r) => r.version === version && r.files.some((f) => f.url === downloadPath(version, name)),
  );
  return listed ? feed.file(version, name) : null;
}
