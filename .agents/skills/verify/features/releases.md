# Releases and downloads

Visitors choose a platform package and check release notes.

## Sub-features

- `platform` prioritizes the detected operating system.
- `packages` exposes published files and checksums.
- `notes` shows public changes.

## How to get to it (user POV)

Open `/download` from the header, mobile menu or home Download link. Open `/changelog` from Main or the footer. Both routes support direct visits.

## Driving it with Playwright

Preconditions: For deterministic files use Linux with Python 3, GNU cp, Bash and free ports 3221 and 3222.

- **Platform.** Check visible links to `/download` in header, nav and main separately. Run `journey='real screenshots|only published installers'`. Expect four package sections with Debian or Windows first for the simulated platform.
- **Files.** After the normal run execute `bash tests/fixtures.sh 2>&1 | tee "$proof/fixtures.log"` with pipefail. Expect five links, matching SHA-256 values, the two recent nightlies available and older or unknown files returning 404.
- **Notes.** Check `nav a[href="/changelog"]` and `footer a[href="/changelog"]` reach the changelog. The fixture expects one release containing Sample change and no private notes.

## Gotchas

Live links depend on current manifests. Missing nightly data cannot prove a nightly download. The fixture uses local sample bytes, cleans its temporary copy on exit and retains only the redirected log. Its HTTP checks do not prove a browser saved a file. For that claim capture a download event, save the file in proof and compare its digest to the visible code.
