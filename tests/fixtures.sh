#!/usr/bin/env bash
# Build an isolated site. The example packages and extra bots never enter the live checkout.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d "${XDG_CACHE_HOME:-$HOME/.cache}/skydocked-fixtures.XXXXXXXX")
cleanup() {
  if [[ -n "${storage:-}" ]]; then kill "$storage" 2>/dev/null || true; fi
  rm -rf -- "$work"
}
trap cleanup EXIT
cp -R package*.json tsconfig.json next.config.ts playwright.config.ts src scripts tests public "$work/"
cp -R --reflink=auto node_modules "$work/"
cd "$work"
mkdir installers
printf 'MZsample' > installers/Skydocked-1.2.0.exe
printf '!<arch>\nsample' > installers/Skydocked-1.2.0.deb
printf '\x7fELFsample' > installers/Skydocked-1.2.0.AppImage
printf '\x28\xb5\x2f\xfdsample' > installers/Skydocked-1.2.0-1.pkg.tar.zst
cat > CHANGELOG.md <<'LOG'
## [Unreleased]
### Added
- Private draft

## [1.2.0] - 2026-01-01
### Fixed
- Sample change ([#23])
- Internal: private change
LOG
node scripts/release/publish.mjs --version 1.2.0 --artifacts installers --out publish
mkdir publish/nightly
for day in 1 2 3; do printf 'MZnightly%s' "$day" > "publish/nightly/Skydocked-Nightly_1.2.0-nightly.2026010$day.1_x64-setup.exe"; done
node --input-type=module <<'JS'
import { createHash } from "node:crypto";
import fs from "node:fs";
const releases = [3, 2].map((day) => {
  const version = `1.2.0-nightly.2026010${day}.1`;
  const name = `Skydocked-Nightly_${version}_x64-setup.exe`;
  const bytes = fs.readFileSync(`publish/nightly/${name}`);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  return { version, date: `2026-01-0${day}`, sections: [], files: [{ kind: "windows", name, size: bytes.length, sha256 }] };
});
fs.writeFileSync("publish/nightly/nightly.json", JSON.stringify({ schemaVersion: 1, releases }));
JS
python3 -m http.server 3221 --bind 127.0.0.1 --directory publish > storage.log 2>&1 &
storage=$!
export SKYDOCKED_RELEASES_BASE_URL=http://127.0.0.1:3221
node --input-type=module <<'JS'
import fs from "node:fs";
const file = "src/lib/catalog.ts";
const updated = fs.readFileSync(file, "utf8").replace('export const featuredIds = ["dr-eggbot"];', `
for(const id of ["juno","quill","sprocket","tally","fern"]){
 const bot={...catalog[0],id,name:id[0].toUpperCase()+id.slice(1),category:"Sample",summary:"Illustrative template.",about:"An illustrative template."};
 catalog.push(bot);
}
export const featuredIds = ["dr-eggbot","juno","sprocket"];`);
fs.writeFileSync(file,updated);
JS
unset SITE_URL SHOTS
npm run build
SAMPLE_RELEASE=1 npm run test:e2e -- --grep "spotlight independence|published installers" --reporter=line
