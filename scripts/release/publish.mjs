#!/usr/bin/env node
// Builds the files to upload for one release. Never uploads anything itself.
//
//   node scripts/release/publish.mjs --version 1.0.0 \
//     --changelog CHANGELOG.md --artifacts ./artifacts --out ./publish \
//     [--previous previous-releases.json]
//
// Output: <out>/releases/<version>/<file> (verified artifacts) and <out>/releases.json.

import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { copyFile, lstat, mkdir, open, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import {
  MANIFEST_NAME,
  buildManifest,
  classifyArtifact,
  isVersion,
  parseChangelog,
  pickFiles,
  storageKey,
} from "../../src/lib/release-manifest.mjs";

function sha256File(file) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    createReadStream(file)
      .on("data", (chunk) => hash.update(chunk))
      .on("error", reject)
      .on("end", () => resolve(hash.digest("hex")));
  });
}

async function readHead(file, length = 16) {
  const handle = await open(file, "r");
  try {
    const buf = Buffer.alloc(length);
    const { bytesRead } = await handle.read(buf, 0, length, 0);
    return buf.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

/**
 * Read a directory of build output, keep only valid installers for `version`
 * and hash them. Symlinks, sub-folders and anything unrecognised are skipped.
 */
export async function scanArtifacts(dir, version) {
  const found = [];
  const skipped = [];
  for (const name of (await readdir(dir)).sort()) {
    const file = path.join(dir, name);
    const info = await lstat(file);
    if (!info.isFile()) {
      skipped.push({ name, reason: "not a regular file" });
      continue;
    }
    const verdict = classifyArtifact({ name, size: info.size, head: await readHead(file) }, version);
    if (!verdict.ok) {
      skipped.push({ name, reason: verdict.reason });
      continue;
    }
    found.push({ name, size: info.size, kind: verdict.kind, rank: verdict.rank, sha256: await sha256File(file) });
  }
  const picked = pickFiles(found);
  return { files: picked.files, skipped: [...skipped, ...picked.skipped] };
}

/** Write the upload tree and return the manifest. */
export async function stageRelease({ version, changelogPath, artifactsDir, outDir, previousPath, now }) {
  if (!isVersion(version)) throw new Error(`"${version}" is not a version like 1.2.3`);
  const releases = parseChangelog(await readFile(changelogPath, "utf8"), { now });
  const previous = previousPath ? JSON.parse(await readFile(previousPath, "utf8")) : undefined;
  const { files, skipped } = await scanArtifacts(artifactsDir, version);
  const manifest = buildManifest({ releases, published: { version, files }, previous, now });

  await mkdir(outDir, {recursive:true});
  if ((await readdir(outDir)).length) throw new Error("Choose an empty output directory.");
  await mkdir(path.join(outDir, "releases", version), { recursive: true });
  for (const f of files) {
    await copyFile(path.join(artifactsDir, f.name), path.join(outDir, storageKey(version, f.name)));
  }
  await writeFile(path.join(outDir, MANIFEST_NAME), `${JSON.stringify(manifest, null, 2)}\n`);
  return { manifest, files, skipped };
}

async function main() {
  const { values } = parseArgs({
    options: {
      version: { type: "string" },
      changelog: { type: "string", default: "CHANGELOG.md" },
      artifacts: { type: "string", default: "artifacts" },
      out: { type: "string", default: "publish" },
      previous: { type: "string" },
    },
  });
  if (!values.version) throw new Error("--version is required");
  const result = await stageRelease({
    version: values.version.replace(/^v/, ""),
    changelogPath: values.changelog,
    artifactsDir: values.artifacts,
    outDir: values.out,
    previousPath: values.previous,
  });
  for (const f of result.files) console.log(`publish  ${f.kind.padEnd(8)} ${f.name}  sha256:${f.sha256}`);
  for (const s of result.skipped) console.warn(`skipped  ${s.name}: ${s.reason}`);
  console.log(`manifest ${path.join(values.out, MANIFEST_NAME)} (${result.manifest.releases.length} releases)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`error: ${error.message}`);
    process.exit(1);
  });
}
