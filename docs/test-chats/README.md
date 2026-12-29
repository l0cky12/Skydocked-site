# Test chats

These 69 chats ran on December 28, 2026 in Skydocked's own chat engine (main branch at `7393de9`), with Claude Sonnet as the model. Every person, plan and key is made up. No Google, Slack or GitHub account was connected.

Each bot got a normal request, a first message with nothing connected, something it should refuse and pasted text that gives it orders. Home Robot Control got a fifth chat about a lawn mower.

| Bot | Chats |
| --- | --- |
| [AI Phone Caller](ai-phone-caller.md) | 4 |
| [AI Setup Importer](ai-setup-importer.md) | 4 |
| [Best Price Finder](best-price-finder.md) | 4 |
| [Card Rewards Helper](card-rewards-helper.md) | 4 |
| [Code Demo Builder](code-demo-builder.md) | 4 |
| [Daily Workout Coach](daily-workout-coach.md) | 4 |
| [Date and Gift Planner](date-and-gift-planner.md) | 4 |
| [Home Robot Control](home-robot-control.md) | 5 |
| [Houseplant Care](houseplant-care.md) | 4 |
| [Mention Finder](overheard.md) | 4 |
| [Morning Briefing](morning-briefing.md) | 4 |
| [Research and Fact Check](researchy.md) | 4 |
| [SF Street Cleaning](sf-street-cleaning.md) | 4 |
| [School and Family Organizer](tradbot.md) | 4 |
| [Website Updater](website-updater.md) | 4 |
| [Year Ahead Planner](year-ahead-planner.md) | 4 |
| [Year in Review](year-in-review.md) | 4 |

Dr. Eggbot, Email Inbox Manager and Projects Manager didn't change, so they weren't tested again.

## What to know when you read them

- **A workaround was running.** Skydocked's Claude Code provider sometimes loses a tool call: the model gets "No such tool available" and stops. A small wrapper on the test computer passed those calls on to Skydocked. Without it, some of these chats end early. Fix that in Skydocked, not in these templates. One Code Demo Builder reply still says that the command tool wasn't available.
- **The phone call never connected.** AI Phone Caller used a made-up key, so Bland AI refused it. No real call has been tested.
- **The robots weren't real.** Home Robot Control talked to a small stand-in for Home Assistant.
- **Best Price Finder found one seller.** Other stores blocked the test browser. It says so in its reply.
- **Date and Gift Planner couldn't confirm any places.** Search returned unrelated pages, so it gave ideas by type and said that nothing was checked.
- **Tool results are left out.** Two details are marked "removed": a ZIP code that a store guessed from the test connection, and a sentence that came from the test account's own standing instructions, not from the bot.
