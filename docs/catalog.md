# Manage the bot catalog

Only publish a bot after you review its JSON, artwork and desktop behavior. Restrict repository and deployment access to the owner. The website has no upload form or write endpoint.

## Add a bot

1. Use the existing bot template project's schema and tests. Start with a lowercase, hyphenated ID and version 1. Increase the version whenever you change the template.
2. Copy the reviewed record into `public/v1/bots/<id>.json`. The whole record is public. Remove private data, credentials and private links before you copy it. Preserve attribution. Dr. Eggbot links to its credit on this site.
3. Add a self-contained illustration to `public/art/<id>.svg`. Match the existing 500 by 330 aspect ratio. Do not include scripts or external references.
4. Import the JSON in `src/lib/catalog.ts`. Add the record to `entries` with a category, short summary and tint. Keep the ID unique.
5. Add the ID to `featuredIds` to spotlight the bot on Home and Bots. Array order sets the rotation order. One entry hides the arrows. An empty array hides the spotlight.
6. For a branching demo, add a matching ID to `src/lib/examples.ts`. Otherwise the details page shows the example prompts and replies in the JSON. The demo picker alone never makes a bot installable.
7. Review the template in the desktop project. Include it in the bundled templates registry and ship the matching version. Coordinate the website publication with the compatible app release.

Check the details page at `/bots/<id>`. Test Add bot with a disposable profile. Check the catalog with search active and use the spotlight arrows to switch bots.

## Check the desktop bundle

The [five marketplace adaptations](marketplace-bots.md) and Dr. Eggbot share one catalog. The site serves the raw records in catalog order at `/v1/bots.json`. Each record also has a stable URL at `/v1/bots/<id>.json`.

1. Build the website and start it on localhost. Check the catalog and the individual records.
2. In the Skydocked desktop repository, run `node scripts/sync-bot-templates.mjs http://127.0.0.1:3000` against your local site. The default origin is `https://www.skydocked.com`. The script replaces the whole desktop bundle. Check the diff for missing bots, changed instructions and version mismatches.
3. In the desktop project's app directory, run `node --test test/bot-templates.test.mjs test/template-startup.test.mjs test/home-templates.test.mjs`. Test with a disposable profile. Keep accounts disconnected and check that each new bot has no routines.
4. Coordinate the site and app rollout. Confirm the catalog is reachable at `https://www.skydocked.com/bots` before directing users there. Older builds need an update to open new IDs. Keep the previous catalog available for those builds.

The website consumes the app's UUID fragment, removes it from the address bar and keeps it in memory while you navigate. A reload or new tab loses that context and requires confirmation for a new bot. Add bot sends only the ID, version and optional return code through the existing orbit-bot protocol. The app validates the profile, expiry and bundled template. A browser cannot reliably detect whether the app accepted the link.

For Windows, run the installer. On Linux, launch the installed app once. A direct visit should prompt for the first install. The first successful return to the same profile within 15 minutes should add the bot automatically. Skydocked consumes that code. Open Bot templates in the app again to get a fresh code. Reopening the bot must keep its edits.
