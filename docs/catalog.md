# Manage the bot catalog

Only publish a bot after you review its JSON, artwork and desktop behavior. Restrict repository and deployment access to the owner. The website has no upload form or write endpoint.

## Add a bot

1. Use the existing bot template project's schema and tests. Start with a lowercase, hyphenated ID and version 1. Increase the version whenever you change the template.
2. Copy the reviewed record into `public/v1/bots/<id>.json`. The whole record is public. Remove private data, credentials and private links before you copy it. Preserve attribution. Dr. Eggbot links to its credit on this site.
3. Add a self-contained illustration to `public/art/<id>.svg`. Match the existing 500 by 330 aspect ratio. Do not include scripts or external references.
4. Import the JSON in `src/lib/catalog.ts`. Add the record to `entries` with a category, short summary and tint. Keep the ID unique.
5. Add the ID to `featuredIds` to spotlight the bot on Home and Bots. Array order sets the rotation order. One entry hides the arrows. An empty array hides the spotlight.
6. For a branching demo, add a matching ID to `src/lib/examples.ts`. Otherwise the details page shows the example prompts and replies in the JSON. The demo picker alone never makes a bot installable.
7. Run `npm test`, `npm run build` and `npm run test:e2e`. Publish the site after review. Skydocked builds with catalog downloads can install new IDs and versions without a desktop release.

Check the details page at `/bots/<id>`. Test Add bot with a disposable profile. Check the catalog with search active and use the spotlight arrows to switch bots.

## Check a new template

Skydocked reads `https://www.skydocked.com/v1/bots/<id>.json` when the requested ID and version are missing from its bundle. It sends only the ID. The download must match the version in the link. If someone opened an older page, have them refresh it and choose Add bot again.

Keep the version 1 fields in the existing records. Use an ID of up to 80 lowercase letters, digits and single hyphens. Keep the file under 64 KiB. Include 1 to 12 suggestions with labels of up to 200 characters. Use icons that the oldest supported build knows, such as `clock`, `page` and `mail`. Never reuse an ID for a different bot. Skydocked opens a previously installed bot by ID and keeps the user's edits.

1. Open the published page on a disposable profile. Check that a direct link asks before creating a bot. Check the name and instructions. Leave apps disconnected and routines off.
2. In another test profile, open Connect apps, choose Bot templates and add the bot within 15 minutes. Skydocked should add it without a second prompt. A reload of the catalog loses the return code.
3. Edit the bot, restart Skydocked and open the link again. Check that the edits remain and only one bot exists.

Older builds only know bundled templates. Choose Set up manually after Add bot, then copy the instructions into a new bot. Manual setup does not link the bot to the catalog.

## Optional offline bundle

The full catalog at `/v1/bots.json` also feeds the desktop project's `node scripts/sync-bot-templates.mjs`. Run it only when refreshing the offline bundle for a desktop release. Review the diff and run the desktop template tests before committing it.
