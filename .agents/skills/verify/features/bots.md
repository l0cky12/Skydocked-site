# Bot catalog and setup

Visitors find a bot and send it to the desktop app or copy its instructions.

## Sub-features

- `find` filters cards independently of the spotlight.
- `setup` finds bots by original name or tool and shows prerequisites before installation.
- `add` requests installation from cards and detail pages.
- `copy` supports manual setup.

## How to get to it (user POV)

Choose Bots in Main, follow the homepage catalog link or open `/bots`. Open a card or featured title for details. Use Add bot on a card or detail page.

## Driving it with Playwright

Preconditions: Published manifests match the catalog. Use isolated Chromium without a registered desktop handler.

- **Find.** Check `nav a[href="/bots"]` and `main a[href="/bots"]` reach the searchbox. Run `journey='catalog search'`. Fill “no matches at all”, clear filters, select a category and search its first bot by name. Expect one tile.
- **Setup.** Run `journey='original listing names|tool searches'`. Search for NYC Parent and open School and Family Organizer to check its setup guidance. Search for GitHub and select Build to narrow the results to Code Demo Builder. Clear filters and search Vault to see the Bland AI and Home Assistant prerequisites.
- **Add.** Run `journey='launch .* from card and details|details credit'`. Check each Add bot click requests one matching orbit-bot install URL and displays retry status. Only a valid return UUID survives. Opening details alone must launch nothing.
- **Copy.** Run `journey='older app|blocked clipboard'`. Follow Set up manually, click Copy instructions and compare clipboard contents to the full instructions. With clipboard blocked on `/bots/researchy`, verify focus and full selection.

## Gotchas

A protocol request proves handoff only. With one featured bot expect no arrows. Use the release fixture command for multiple featured bots and check that spotlight changes preserve filters.
