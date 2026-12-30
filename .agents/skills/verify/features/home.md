# Homepage

Visitors can try Quill and open documentation from the landing page.

## Sub-features

- `home-chat` reveals follow-up questions.
- `home-docs` opens the documentation page.

## How to get to it (user POV)

Open `/`. Find Sample chat below App walkthrough and Documentation in the hero.

## Driving it with Playwright

Preconditions: Use the production build and passing catalog check.

- **Chat.** Run `journey='the homepage links'`. Verify App walkthrough is visible and clicking the sole `.replies button` reveals two choices.
- **Docs.** In the same trace check the first navigation link targets `/docs` and clicking Documentation changes the URL to `/docs`.

## Gotchas

The walkthrough heading alone says nothing about video playback. Use `journey='real screenshots'` for Sprocket image selection and caption cues.
