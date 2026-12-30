# Navigation and appearance

Visitors can change themes and navigate with a narrow screen.

## Sub-features

- `theme` remembers light mode after reload.
- `mobile` opens Docs and returns from Privacy.
- `docs` jumps to a topic, opens articles and topics, and finds articles through search.

## How to get to it (user POV)

At 375px open `/`, use the header theme control and Open menu. Choose Docs, then Privacy in the footer.

## Driving it with Playwright

Preconditions: Fresh dark-mode context with reduced motion.

- **Appearance.** Run `journey='navigation, mobile menu'`. Check that `.eyes` has no animation and clicking `.mode` then reloading leaves the html class empty.
- **Menu.** In that run press Enter on `#menu`, choose Docs in nav and expect the heading “Ask the crew.”. Follow `footer a[href="/privacy"]`, verify the support address in `#contact`, then go Back to `/docs`.
- **Docs.** Run `journey='docs'`. Check the path from index to article to topic, the jump list on a wide screen and the jump menu on a phone, search results, every internal link and the layout at three widths.

## Gotchas

On narrow screens the list beside an article moves below it, and the Docs page has a sticky jump menu instead. Use `journey='direct navigation'` for overflow checks in both themes across six widths.
