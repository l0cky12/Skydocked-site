# Manage the bot catalog

Only publish a bot after you review its JSON, artwork and desktop behavior. Restrict repository and deployment access to the owner. The website has no upload form or write endpoint.

## Add a bot

1. Use the existing bot template project's schema and tests. Start with a lowercase, hyphenated ID and version 1. Increase the version whenever you change the template.
2. Copy the reviewed record into `public/v1/bots/<id>.json`. The whole record is public. Remove private data, credentials and private links before you copy it. Preserve attribution. Dr. Eggbot links to its credit on this site.
3. Add a self-contained illustration to `public/art/<id>.svg`. Match the existing 500 by 330 aspect ratio. Do not include scripts or external references.
4. Import the JSON in `src/lib/catalog.ts`. Copy the existing catalog entry and change the import, category, short summary and tint. Keep the ID unique.
5. Add the ID to `featuredIds` to spotlight the bot on Home and Bots. Array order sets the rotation order. One entry hides the arrows. An empty array hides the spotlight.
6. For a branching demo, add a matching ID to `src/lib/examples.ts`. Otherwise the details page shows the example prompts and replies in the JSON. The demo picker alone never makes a bot installable.
7. Review the template in the desktop project. Include it in the bundled templates registry and ship the matching version. Coordinate the website publication with the compatible app release.

Check the details page at `/bots/<id>`. Test Add bot with a disposable profile. Check the catalog with search active and use the spotlight arrows to switch bots.

## Point the desktop app to this site

The current desktop source still opens the old catalog. Keep that catalog available to older clients until you complete the switch.

1. Verify the public site can serve both `/bots` and `/v1/bots/dr-eggbot.json`.
2. In the desktop repository, set `TEMPLATE_SITE` in `app/src/core/templates.ts` to `https://www.skydocked.com/bots`. Update the expected origin and path in `app/test/bot-templates.test.mjs`.
3. Change the default origin in `scripts/sync-bot-templates.mjs` to `https://www.skydocked.com`. Keep the origin free of the `/bots` path. The sync script updates existing bundled files. Register new IDs separately.
4. Run `node scripts/sync-bot-templates.mjs https://www.skydocked.com`. Review the diff before accepting any changes.
5. In the desktop project's app directory, run `node --test test/bot-templates.test.mjs test/template-startup.test.mjs test/home-templates.test.mjs`. Test installed Windows and Linux builds before release.

The website consumes the app's UUID fragment, removes it from the address bar and keeps it in memory while you navigate. A reload or new tab loses that context and requires confirmation for a new bot. Add bot sends only the ID, version and optional return code through the existing orbit-bot protocol. The app validates the profile, expiry and bundled template. A browser cannot reliably detect whether the app accepted the link.

For Windows, run the installer. On Linux, launch the installed app once. A direct visit should prompt for the first install. A return to the same profile within 15 minutes should add the bot automatically. Reopening the bot must keep its edits.
