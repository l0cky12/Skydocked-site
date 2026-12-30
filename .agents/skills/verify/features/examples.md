# Offline examples

Visitors can explore scripted conversations and change a sample routine.

## Sub-features

- `demo` branches and restarts chats.
- `examples` switches speakers and active weekdays.

## How to get to it (user POV)

Open `/demo` or `/features` directly, from Main navigation, or from the matching homepage links. Features also links to Demo.

## Driving it with Playwright

Preconditions: Load each page online and finish loading images before going offline.

- **Links.** Click `nav a[href="/demo"]` and `main a[href="/demo"]` separately from home, then the main link from Features. Expect Choose a sample bot. Repeat home links with `/features` and expect Sample routine.
- **Chat.** Run `journey='all sample branches'`. Select each picker bot, prompt and follow-up. Check the last bubble matches the scripted reply and Restart restores the prompt.
- **Examples.** Run `journey='feature examples work offline'`. Select @Tally then @Quill for $85 for 50 posters and Friday at noon. Mondays, Every day and Weekdays activate 1, 7 and 5 days at both widths.

## Gotchas

Both offline tests require zero attempted requests after disconnection. They open routes directly. Test link entry separately before disconnecting.
