// Pure release logic shared by the publisher (scripts/release/publish.mjs),
// the tests and the server helper (src/lib/releases.ts). No I/O in this file.

/**
 * @typedef {"windows" | "deb" | "appimage" | "arch"} FileKind
 * @typedef {{ title: string, items: string[] }} Section
 * @typedef {{ kind: FileKind, name: string, size: number, sha256: string }} ManifestFile
 * @typedef {{ version: string, date: string, sections: Section[], files: ManifestFile[] }} ManifestRelease
 * @typedef {{ schemaVersion: 1, generatedAt: string, releases: ManifestRelease[] }} Manifest
 */

export const FILE_KINDS = ["windows", "deb", "appimage", "arch"];
export const MANIFEST_NAME = "releases.json";
export const MAX_MANIFEST_BYTES = 2 * 1024 * 1024;

const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const SHA256 = /^[0-9a-f]{64}$/;
const FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,127}$/;
const CATEGORIES = ["Added", "Changed", "Deprecated", "Removed", "Fixed", "Security"];

export const isVersion = (v) => typeof v === "string" && SEMVER.test(v);
export const isFileName = (n) => typeof n === "string" && FILE_NAME.test(n) && !n.includes("..");

function isRealDate(s) {
  if (typeof s !== "string" || !ISO_DATE.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Newest first. Pre-releases sort below their final release. */
export function compareVersions(a, b) {
  const [, a1, a2, a3, aPre] = SEMVER.exec(a);
  const [, b1, b2, b3, bPre] = SEMVER.exec(b);
  for (const [x, y] of [[a1, b1], [a2, b2], [a3, b3]]) {
    if (+x !== +y) return +x - +y;
  }
  if (!aPre || !bPre) return aPre ? -1 : bPre ? 1 : 0;
  const ap = aPre.split(".");
  const bp = bPre.split(".");
  for (let i = 0; i < Math.max(ap.length, bp.length); i++) {
    if (ap[i] === undefined) return -1;
    if (bp[i] === undefined) return 1;
    const an = /^\d+$/.test(ap[i]);
    const bn = /^\d+$/.test(bp[i]);
    if (an && bn && +ap[i] !== +bp[i]) return +ap[i] - +bp[i];
    if (an !== bn) return an ? -1 : 1;
    if (!an && ap[i] !== bp[i]) return ap[i] < bp[i] ? -1 : 1;
  }
  return 0;
}

// ---------------------------------------------------------------- changelog

const REF_GROUP = /\s*\(\s*(?:\[#\d+\]|#\d+)(?:\s*[,;&]\s*(?:\[#\d+\]|#\d+))*\s*\)/g;
const INTERNAL =
  /github\.com|githubusercontent|\bgrok(?:bot)?\b|github|<!--|l0cky12|#\d+|\bGH-\d+\b|\b(?:PR|pull request|issue)\s+\d+|\binternal(?:\s*[-:]\s*|\s+only\b|\s+use\b)|[[(]internal[\])]|\b(?:WIP|TODO|FIXME)\b|localhost|127\.0\.0\.1|\/home\/|\.internal\b/i;

/**
 * Turn one changelog bullet into plain text safe for the public site.
 * Returns null when nothing public is left or it still points at internal work.
 * @param {string} raw
 */
export function sanitizeItem(raw) {
  let s = raw
    .replace(REF_GROUP, "")
    .replace(/\[#\d+\]\([^)]*\)/g, "")
    .replace(/\[#\d+\]/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`+([^`]*)`+/g, "$1")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
  s = s.replace(/[\s,;(]+$/, "");
  if (!s || !/[A-Za-z0-9]/.test(s) || INTERNAL.test(s)) return null;
  return s;
}

/**
 * Parse Keep a Changelog text into public releases, newest first.
 * Keeps only entries headed `## [x.y.z] - YYYY-MM-DD`. Skips Unreleased, drafts,
 * undated or yanked entries and future dates, and any section that is not a
 * standard category (for example "In progress" or "Known limitations").
 * @param {string} text
 * @param {{ now?: Date }} [options]
 * @returns {{ version: string, date: string, sections: Section[] }[]}
 */
export function parseChangelog(text, { now = new Date() } = {}) {
  const today = now.toISOString().slice(0, 10);
  const releases = [];
  const seen = new Set();
  let release = null;
  let category = null;
  let sub = null;
  let item = null;
  let fence = false;
  let sections = null;

  const flush = () => {
    if (item !== null && release && category) {
      const clean = sanitizeItem(item);
      if (clean) {
        const title = sub ? `${category} · ${sub}` : category;
        let section = sections.get(title);
        if (!section) sections.set(title, (section = { title, items: [] }));
        section.items.push(clean);
      }
    }
    item = null;
  };
  const close = () => {
    flush();
    if (release) release.sections = [...sections.values()].filter((s) => s.items.length);
    release = null;
    category = sub = null;
  };

  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence;
      continue;
    }
    if (fence) continue;

    const h2 = /^##\s+(.*?)\s*$/.exec(line);
    if (h2) {
      close();
      const m = /^\[?([^\]\s]+)\]?(?:\s+[-–—]\s+(.+))?$/.exec(h2[1]);
      if (m && isVersion(m[1]) && isRealDate(m[2]?.trim()) && m[2].trim() <= today) {
        if (seen.has(m[1])) throw new Error(`Changelog lists version ${m[1]} more than once`);
        seen.add(m[1]);
        release = { version: m[1], date: m[2].trim(), sections: [] };
        sections = new Map();
        releases.push(release);
      }
      continue;
    }
    if (!release) continue;

    const h3 = /^###\s+(.*?)\s*$/.exec(line);
    if (h3) {
      flush();
      const name = h3[1].replace(/[[\]]/g, "").trim();
      category = CATEGORIES.find((c) => c.toLowerCase() === name.toLowerCase()) ?? null;
      sub = null;
      continue;
    }
    const h4 = /^####\s+(.*?)\s*$/.exec(line);
    if (h4) {
      flush();
      sub = sanitizeItem(h4[1]);
      if (!sub) category = null;
      continue;
    }
    if (!category) continue;

    const bullet = /^\s*[-*+]\s+(.*)$/.exec(line);
    if (bullet) {
      flush();
      item = bullet[1];
    } else if (item !== null && /^\s+\S/.test(line)) {
      item += ` ${line.trim()}`;
    } else {
      flush();
    }
  }
  close();

  return releases.sort((a, b) => compareVersions(b.version, a.version));
}

// ----------------------------------------------------------------- artifacts

const MAGIC = {
  exe: [0x4d, 0x5a],
  msi: [0xd0, 0xcf, 0x11, 0xe0],
  deb: [...Buffer.from("!<arch>\n")],
  appimage: [0x7f, 0x45, 0x4c, 0x46],
  zst: [0x28, 0xb5, 0x2f, 0xfd],
};

const TYPES = [
  { kind: "windows", rank: 0, ext: /\.exe$/i, magic: MAGIC.exe },
  { kind: "windows", rank: 1, ext: /\.msi$/i, magic: MAGIC.msi },
  { kind: "deb", rank: 0, ext: /\.deb$/i, magic: MAGIC.deb },
  { kind: "appimage", rank: 0, ext: /\.AppImage$/i, magic: MAGIC.appimage },
  { kind: "arch", rank: 0, ext: /\.pkg\.tar\.zst$/i, magic: MAGIC.zst },
];

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** @param {string} name @param {string} version */
function namesVersion(name, version) {
  const stable = SEMVER.exec(version)[4] === undefined;
  const after = stable ? "(?![0-9A-Za-z]|\\.[0-9]|-(?:alpha|beta|rc|pre|dev|canary|nightly)\\b)" : "(?![0-9A-Za-z])";
  return new RegExp(`(?<![0-9A-Za-z.])v?${escapeRe(version)}${after}`).test(name);
}

/**
 * Decide whether an artifact may be published. Pure: the caller reads the file.
 * @param {{ name: string, size: number, head: Buffer }} file
 * @param {string} version
 * @returns {{ ok: true, kind: FileKind, rank: number } | { ok: false, reason: string }}
 */
export function classifyArtifact({ name, size, head }, version) {
  if (!isFileName(name)) return { ok: false, reason: "unsafe file name" };
  const type = TYPES.find((t) => t.ext.test(name));
  if (!type) return { ok: false, reason: "not a supported installer type" };
  if (!namesVersion(name, version)) return { ok: false, reason: `name does not contain version ${version}` };
  if (!(size > 0)) return { ok: false, reason: "file is empty" };
  if (!type.magic.every((byte, i) => head[i] === byte)) return { ok: false, reason: `not a valid ${type.kind} package` };
  return { ok: true, kind: type.kind, rank: type.rank };
}

/**
 * Pick one file per kind from classified artifacts.
 * @param {{ name: string, size: number, sha256: string, kind: FileKind, rank: number }[]} found
 */
export function pickFiles(found) {
  const sorted = [...found].sort((a, b) => a.rank - b.rank || (a.name < b.name ? -1 : 1));
  const chosen = new Map();
  const skipped = [];
  for (const f of sorted) {
    if (chosen.has(f.kind)) skipped.push({ name: f.name, reason: `another ${f.kind} file was chosen` });
    else chosen.set(f.kind, { kind: f.kind, name: f.name, size: f.size, sha256: f.sha256 });
  }
  const files = FILE_KINDS.filter((k) => chosen.has(k)).map((k) => chosen.get(k));
  return { files, skipped };
}

// ------------------------------------------------------------------ manifest

/**
 * Combine the public changelog with published files.
 * @param {{
 *   releases: { version: string, date: string, sections: Section[] }[],
 *   published: { version: string, files: ManifestFile[] },
 *   previous?: unknown,
 *   now?: Date,
 * }} input
 * @returns {Manifest}
 */
export function buildManifest({ releases, published, previous, now = new Date() }) {
  if (!releases.some((r) => r.version === published.version)) {
    throw new Error(
      `CHANGELOG.md has no released entry for ${published.version}. It needs "## [${published.version}] - YYYY-MM-DD".`,
    );
  }
  if (!published.files.length) throw new Error(`No valid release files for ${published.version}`);

  const saved = parseManifest(previous);
  if (previous !== undefined && (!saved.length || saved.length !== previous.releases.length)) {
    throw new Error("Invalid previous manifest");
  }
  const prior = new Map(saved.map(r => [r.version, r.files]));
  if (saved.some(r=>!releases.some(entry=>entry.version===r.version))) {
    throw new Error("The supplied changelog would remove a published version");
  }
  const oldFiles = prior.get(published.version) ?? [];
  for (const f of published.files) {
    const old = oldFiles.find((o) => o.name === f.name);
    if (old && old.sha256 !== f.sha256) {
      throw new Error(`${f.name} is already published for ${published.version} with different contents. Publish a new version instead.`);
    }
  }

  return {
    schemaVersion: 1,
    generatedAt: now.toISOString(),
    releases: releases.map((r) => ({
      ...r,
      files: r.version === published.version
        ? [...published.files, ...oldFiles.filter(old => !published.files.some(file => file.kind === old.kind))]
        : (prior.get(r.version) ?? []),
    })),
  };
}

/**
 * Defensively read an untrusted manifest. Drops anything malformed instead of throwing.
 * @param {unknown} data
 * @returns {ManifestRelease[]} newest first
 */
export function parseManifest(data) {
  if (!data || typeof data !== "object" || data.schemaVersion !== 1 || !Array.isArray(data.releases)) return [];
  const out = [];
  const seen = new Set();
  for (const r of data.releases) {
    if (!r || !isVersion(r.version) || !isRealDate(r.date) || seen.has(r.version)) continue;
    seen.add(r.version);
    const sections = (Array.isArray(r.sections) ? r.sections : [])
      .filter((s) => s && typeof s.title === "string" && !INTERNAL.test(s.title) && Array.isArray(s.items))
      .map((s) => ({ title: s.title, items: s.items.filter(i => typeof i === "string" && i && !INTERNAL.test(i)) }))
      .filter((s) => s.items.length);
    const kinds = new Set();
    const files = [];
    for (const f of Array.isArray(r.files) ? r.files : []) {
      if (!f || !FILE_KINDS.includes(f.kind) || kinds.has(f.kind)) continue;
      if (!isFileName(f.name) || !TYPES.some(t => t.kind===f.kind && t.ext.test(f.name)) || !namesVersion(f.name,r.version) || !SHA256.test(f.sha256) || !Number.isInteger(f.size) || f.size <= 0) continue;
      kinds.add(f.kind);
      files.push({ kind: f.kind, name: f.name, size: f.size, sha256: f.sha256 });
    }
    out.push({ version: r.version, date: r.date, sections, files });
  }
  return out.sort((a, b) => compareVersions(b.version, a.version));
}

/** Storage key of a file, relative to the base URL. */
export const storageKey = (version, name) => `releases/${version}/${name}`;
/** Same-origin download path used by the site. */
export const downloadPath = (version, name) => `/downloads/${version}/${name}`;
