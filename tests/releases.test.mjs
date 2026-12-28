import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { stageRelease } from "../scripts/release/publish.mjs";
import {
  buildManifest,
  compareVersions,
  parseChangelog,
  parseManifest,
  sanitizeItem,
} from "../src/lib/release-manifest.mjs";

const NOW = new Date("2026-03-01T12:00:00Z");

const CHANGELOG = `# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Not shipped yet

## [1.2.0] - 2026-02-10

### Added

#### Desktop app

- Quick Chat window in four layouts ([#13])
- **Backup and import** in the settings, with a
  second line of detail ([#70], [#71])
- See [the guide](docs/google-meet.md) for \`Google Meet\` calls

#### iPhone app

- Vault on the iPhone

### Fixed

- A routine with an interval of zero is refused ([#30])
- Fixes https://github.com/l0cky12/grok-bot-clone/pull/99
- Internal: rename the build script
- Crash when saving over a closed file. See #44.

### In progress

- A thing that is not shipped

### Known limitations

- The desktop app does not update itself.

## [1.1.0] - 2026-01-05 [YANKED]

### Added

- Yanked change

## [1.0.0] - Unreleased

### Added

- Draft change

## [1.0.0-rc.1] - 2025-12-01

### Security

- Approval card shows the whole call

\`\`\`
## [9.9.9] - 2020-01-01
\`\`\`

## [0.9.0] - 2026-04-01

### Added

- Future-dated

## [0.8.0] - 2025-02-30

### Added

- Impossible date

## [0.7.0] - 2025-11-01

[0.7.0]: https://github.com/l0cky12/grok-bot-clone/releases/tag/v0.7.0
`;

const sha = (buf) => createHash("sha256").update(buf).digest("hex");
const bytes = (magic, extra = "payload") => Buffer.concat([Buffer.from(magic), Buffer.from(extra)]);
const EXE = bytes([0x4d, 0x5a]);
const DEB = bytes("!<arch>\n");
const ELF = bytes([0x7f, 0x45, 0x4c, 0x46]);
const ZST = bytes([0x28, 0xb5, 0x2f, 0xfd]);

async function artifactsDir(files) {
  const dir = await mkdtemp(path.join(tmpdir(), "skydocked-release-"));
  for (const [name, data] of Object.entries(files)) await writeFile(path.join(dir, name), data);
  return dir;
}

test("changelog: keeps only dated releases, newest first, dropping drafts, yanked, future and impossible dates", () => {
  const releases = parseChangelog(CHANGELOG, { now: NOW });
  assert.deepEqual(
    releases.map((r) => [r.version, r.date]),
    [
      ["1.2.0", "2026-02-10"],
      ["1.0.0-rc.1", "2025-12-01"],
      ["0.7.0", "2025-11-01"],
    ],
  );
});

test("changelog: sections are standard categories with sanitized plain-text items", () => {
  const [latest, rc, empty] = parseChangelog(CHANGELOG, { now: NOW });
  assert.deepEqual(latest.sections, [
    {
      title: "Added · Desktop app",
      items: [
        "Quick Chat window in four layouts",
        "Backup and import in the settings, with a second line of detail",
        "See the guide for Google Meet calls",
      ],
    },
    { title: "Added · iPhone app", items: ["Vault on the iPhone"] },
    { title: "Fixed", items: ["A routine with an interval of zero is refused"] },
  ]);
  assert.deepEqual(rc.sections, [{ title: "Security", items: ["Approval card shows the whole call"] }]);
  assert.deepEqual(empty.sections, []);
});

test("changelog: an all-unreleased file publishes nothing", () => {
  const text = "# Changelog\n\n## [1.0.0] - Unreleased\n\n### Added\n\n- Draft\n";
  assert.deepEqual(parseChangelog(text, { now: NOW }), []);
});

test("changelog: duplicate released versions are rejected", () => {
  const text = "## [1.0.0] - 2026-01-01\n\n## [1.0.0] - 2026-01-02\n";
  assert.throws(() => parseChangelog(text, { now: NOW }), /more than once/);
});

test("sanitizeItem strips references and rejects internal ones", () => {
  assert.equal(sanitizeItem("Fast search ([#1], [#2])"), "Fast search");
  assert.equal(sanitizeItem("Fast [search][ref] with `code` and **bold**"), "Fast search with code and bold");
  assert.equal(sanitizeItem("Docs: [guide](https://example.com/g)."), "Docs: guide.");
  for (const bad of [
    "([#1])",
    "Merged pull request 12",
    "Closes #12",
    "Open at https://github.com/o/r/issues/1",
    "[internal] cleanup",
    "Internal only: tooling",
    "WIP rewrite",
    "Uses localhost:3000",
  ]) {
    assert.equal(sanitizeItem(bad), null, bad);
  }
});

test("compareVersions orders semver with pre-releases below finals", () => {
  const sorted = ["1.0.0", "1.0.0-rc.2", "0.9.10", "1.0.0-rc.10", "0.9.9", "1.10.0", "1.2.0"].sort((a, b) =>
    compareVersions(b, a),
  );
  assert.deepEqual(sorted, ["1.10.0", "1.2.0", "1.0.0", "1.0.0-rc.10", "1.0.0-rc.2", "0.9.10", "0.9.9"]);
});

test("stageRelease hashes real files and excludes invalid ones", async () => {
  const artifacts = await artifactsDir({
    "Skydocked-Setup-1.2.0.exe": EXE,
    "skydocked_1.2.0_amd64.deb": DEB,
    "Skydocked-1.2.0-x86_64.AppImage": ELF,
    "skydocked-1.2.0-1-x86_64.pkg.tar.zst": ZST,
    "Skydocked-Setup-1.2.0.msi": bytes([0xd0, 0xcf, 0x11, 0xe0]),
    "Skydocked-Setup-1.1.0.exe": EXE, // other version
    "Skydocked-Setup-1.2.0-rc.1.exe": EXE, // pre-release of this version
    "Skydocked-1.2.0-broken.AppImage": bytes("<html>404"), // not an ELF
    "skydocked_1.2.0_empty.deb": Buffer.alloc(0),
    "SHA256SUMS": "x",
    "notes-1.2.0.txt": "x",
  });
  const dir = await mkdtemp(path.join(tmpdir(), "skydocked-out-"));
  const changelog = path.join(dir, "CHANGELOG.md");
  await writeFile(changelog, CHANGELOG);
  await mkdir(path.join(artifacts, "subdir"));
  await symlink("/etc/passwd", path.join(artifacts, "link-1.2.0.deb"));

  try {
    const out = path.join(dir, "out");
    const { manifest, skipped } = await stageRelease({
      version: "1.2.0",
      changelogPath: changelog,
      artifactsDir: artifacts,
      outDir: out,
      now: NOW,
    });
    const latest = manifest.releases[0];
    assert.equal(latest.version, "1.2.0");
    assert.deepEqual(
      latest.files.map((f) => [f.kind, f.name, f.sha256, f.size]),
      [
        ["windows", "Skydocked-Setup-1.2.0.exe", sha(EXE), EXE.length],
        ["deb", "skydocked_1.2.0_amd64.deb", sha(DEB), DEB.length],
        ["appimage", "Skydocked-1.2.0-x86_64.AppImage", sha(ELF), ELF.length],
        ["arch", "skydocked-1.2.0-1-x86_64.pkg.tar.zst", sha(ZST), ZST.length],
      ],
    );
    const reasons = Object.fromEntries(skipped.map((s) => [s.name, s.reason]));
    assert.match(reasons["Skydocked-Setup-1.1.0.exe"], /version/);
    assert.match(reasons["Skydocked-Setup-1.2.0-rc.1.exe"], /version/);
    assert.match(reasons["Skydocked-1.2.0-broken.AppImage"], /valid appimage/);
    assert.match(reasons["skydocked_1.2.0_empty.deb"], /empty/);
    assert.match(reasons["Skydocked-Setup-1.2.0.msi"], /another windows/);
    assert.match(reasons["link-1.2.0.deb"], /regular file/);
    assert.match(reasons["SHA256SUMS"], /supported/);
    assert.ok(reasons.subdir);

    // Staged tree matches the manifest byte for byte.
    for (const f of latest.files) {
      const staged = await readFile(path.join(out, "releases", "1.2.0", f.name));
      assert.equal(sha(staged), f.sha256);
    }
    const written = JSON.parse(await readFile(path.join(out, "releases.json"), "utf8"));
    assert.deepEqual(written, manifest);
    // Other releases have no files yet, and nothing internal leaked into the JSON.
    assert.deepEqual(manifest.releases.slice(1).map((r) => r.files), [[], []]);
    assert.doesNotMatch(JSON.stringify(manifest), /github\.com|Unreleased|Draft change|Yanked|#\d/);
  } finally {
    await rm(dir, { recursive: true, force: true });
    await rm(artifacts, { recursive: true, force: true });
  }
});

test("a new publication keeps earlier files and refuses to change published bytes", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "skydocked-prev-"));
  try {
    const changelog = path.join(dir, "CHANGELOG.md");
    await writeFile(changelog, CHANGELOG);
    const run = async (version, files, previous) => {
      const artifacts = await artifactsDir(files);
      const previousPath = previous && path.join(dir, "previous.json");
      if (previous) await writeFile(previousPath, JSON.stringify(previous));
      try {
        return await stageRelease({
          version,
          changelogPath: changelog,
          artifactsDir: artifacts,
          outDir: await mkdtemp(path.join(dir,"out-")),
          previousPath,
          now: NOW,
        });
      } finally {
        await rm(artifacts, { recursive: true, force: true });
      }
    };

    const first = await run("1.0.0-rc.1", { "skydocked_1.0.0-rc.1_amd64.deb": DEB });
    const second = await run("1.2.0", { "Skydocked-Setup-1.2.0.exe": EXE }, first.manifest);
    assert.deepEqual(second.manifest.releases.map((r) => [r.version, r.files.map((f) => f.kind)]), [
      ["1.2.0", ["windows"]],
      ["1.0.0-rc.1", ["deb"]],
      ["0.7.0", []],
    ]);

    // Re-running the same publication is a no-op; different bytes are refused.
    await run("1.2.0", { "Skydocked-Setup-1.2.0.exe": EXE }, second.manifest);
    await assert.rejects(
      run("1.2.0", { "Skydocked-Setup-1.2.0.exe": bytes([0x4d, 0x5a], "changed") }, second.manifest),
      /different contents/,
    );
    // A version without a dated changelog entry, or without valid files, cannot be published.
    await assert.rejects(run("0.8.0", { "Skydocked-0.8.0.exe": EXE }), /no released entry/);
    await assert.rejects(run("1.2.0", { "Skydocked-1.2.0.exe": bytes("nope") }), /No valid release files/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("parseManifest drops malformed data instead of trusting it", () => {
  const good = { kind: "deb", name: "a_1.0.0.deb", size: 3, sha256: "a".repeat(64) };
  const manifest = {
    schemaVersion: 1,
    releases: [
      { version: "1.0.0", date: "2026-01-01", sections: [{ title: "Added", items: ["x", 3, ""] }, { title: 1 }], files: [
        good,
        { ...good, kind: "deb", name: "dup.deb" },
        { ...good, kind: "arch", name: "../evil.pkg.tar.zst" },
        { ...good, kind: "arch", name: "ok.pkg.tar.zst", sha256: "ABC" },
        { ...good, kind: "exe", name: "x.exe" },
        { ...good, kind: "windows", name: "w.exe", size: 0 },
      ] },
      { version: "1.0.0", date: "2026-01-02", sections: [], files: [] },
      { version: "nope", date: "2026-01-01" },
      { version: "2.0.0", date: "2026-13-01" },
      null,
      { version: "1.5.0", date: "2026-02-01" },
    ],
  };
  assert.deepEqual(parseManifest(manifest), [
    { version: "1.5.0", date: "2026-02-01", sections: [], files: [] },
    { version: "1.0.0", date: "2026-01-01", sections: [{ title: "Added", items: ["x"] }], files: [good] },
  ]);
  for (const junk of [null, undefined, "x", [], {}, { schemaVersion: 2, releases: [] }, { schemaVersion: 1 }]) {
    assert.deepEqual(parseManifest(junk), []);
  }
});

test("buildManifest rejects an unreadable previous manifest", () => {
  const releases = parseChangelog(CHANGELOG, { now: NOW });
  const file = { kind: "deb", name: "s_1.2.0.deb", size: 1, sha256: "b".repeat(64) };
  assert.throws(()=>buildManifest({ releases, published: { version: "1.2.0", files: [file] }, previous: "garbage", now: NOW }),/Invalid previous manifest/);
});
test("internal subsections and product references stay out of public notes",()=>{
 const log="## [1.2.0] - 2026-02-10\n### Added\n- Public update\n- GitHub PR\n#### Internal: tooling\n- Private note";
 assert.deepEqual(parseChangelog(log,{now:NOW})[0].sections,[{title:"Added",items:["Public update"]}]);
});
