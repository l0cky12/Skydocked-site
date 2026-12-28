# Publish Skydocked releases

The desktop release workflow stages the installers and reads the tagged version of CHANGELOG.md. It uploads the packages to private-write storage before updating the public releases.json file. The website reads that file on the server.

## Configure storage and automation

1. Create a Cloudflare R2 bucket. Give it a public download hostname such as `downloads.skydocked.com`. Allow public reads only. Keep writes private.
2. Create a token with object read and write access for that bucket alone.
3. In the desktop repository's Actions settings, set the secrets `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY`. Set the variable `RELEASES_BUCKET` to the bucket name.
4. Set `SITE_REF` to a trusted commit in the website repository that includes the publisher. The default is main. If that repository is private, set `SITE_REPO_TOKEN` to a read-only token for its contents.
5. Copy [the workflow](release-workflow.yml) into the desktop repository at `.github/workflows/publish-website-release.yml`. Make sure the repository name in the checkout step matches the website repository.
6. Set `SKYDOCKED_RELEASES_BASE_URL=https://downloads.skydocked.com` on the website host. Use a server variable at build time and runtime. HTTP is accepted only on localhost or 127.0.0.1 for tests. Without a feed the site shows no published installers.

## Publish a version

1. Give the release a dated heading in the desktop changelog. For example, use `## [1.2.0] - 2026-03-01` and headings such as `### Fixed`. The publisher reads Added, Changed, Deprecated, Removed, Fixed and Security. It skips undated, unreleased, future and yanked entries. Keep internal notes out of published sections. The filters remove common development references but cannot identify all private prose.
2. Build and verify the installers. Give each file a versioned name such as `Skydocked-Setup-1.2.0.exe`. Supported formats are .exe, .msi, .deb, .AppImage and .pkg.tar.zst. Supply one x86-64 file per platform. The publisher checks names, size and file headers. These checks cannot verify an installer runs or replace code signing.
3. Attach the installers to the draft desktop release tagged `v1.2.0`. Check the assets before you publish. Publishing a stable release triggers the workflow. Manual runs also require an existing published release.
4. Check the workflow summary and inspect `/changelog` and `/download`. The site revalidates the feed in the background after a minute. Storage caches can add a delay. The download route redirects only listed files to the configured storage hostname.
5. Download a package and compare its SHA-256 digest with the site. Publish changed bytes under a new version. Keep prior dated releases in the changelog when adding a version.

## Test without publishing

Run `bash tests/fixtures.sh` for an isolated integration test. To prepare your own preview, select an empty output directory and run the following command. It makes no uploads.

```sh
node scripts/release/publish.mjs --version 1.2.0 \
  --changelog ../Skydocked/CHANGELOG.md --artifacts ./artifacts --out ./publish
```

For later releases, pass `--previous previous-releases.json` with a copy of the bucket's current manifest. Review the emitted JSON and files before any upload. A missing date, duplicate version or invalid set of installers stops publication.
