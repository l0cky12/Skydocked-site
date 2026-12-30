# Navigation and appearance

Visitors can change themes and navigate with a narrow screen.

## Sub-features

- `theme` remembers light mode after reload.
- `mobile` opens Docs and returns from Privacy.
- `docs` opens topics and articles from the index and finds them through search.

## How to get to it (user POV)

At 375px open `/`, use the header theme control and Open menu. Choose Docs, then Privacy in the footer.

## Driving it with Playwright

Preconditions: Fresh dark-mode context with reduced motion.

- **Appearance.** Run `journey='navigation, mobile menu'`. Check that `.eyes` has no animation and clicking `.mode` then reloading leaves the html class empty.
- **Menu.** In that run press Enter on `#menu`, choose Docs in nav and expect its heading. Follow `footer a[href="/privacy"]`, verify the support address in `#contact`, then go Back to `/docs`.
- **Docs.** Run `journey='docs'`. Check the path from index to topic to article, search results, every internal link and the layout at three widths.

## Gotchas

The docs sidebar is hidden on narrow screens, where the links above the heading lead back. Use `journey='direct navigation'` for overflow checks in both themes across six widths.
