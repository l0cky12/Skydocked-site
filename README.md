# Skydocked website

This Next.js site serves the public pages, reviewed bot templates and scripted demos. It needs no desktop repository access or AI account at runtime.

## Local preview

Use Node 24 or later. Run these commands in the project root.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000. The download and changelog pages show their empty states until you configure a release feed.

## Checks

```sh
npx playwright install chromium
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
bash tests/fixtures.sh
```

The browser suite starts a local production server on port 3220. To capture both themes at phone and desktop widths, run `SHOTS="$HOME/Code/skydocked-shots" npm run test:e2e`.

The fixture test builds a temporary copy with six example bots and four sample packages. It uses Bash, Python 3 and GNU cp on Linux. Leave ports 3221 and 3222 free. The sample files never enter the production build.

## Maintenance

- [Manage bots and connect the desktop app](docs/catalog.md)
- [Publish app updates and downloads](docs/releases.md)
- [Recreate the captioned app recording](docs/recording.md)

The app uses the Next.js App Router and the existing Tailwind setup. Keep private credentials out of public files and client components. Only deploy the server build. The download route and release feed need a server.
