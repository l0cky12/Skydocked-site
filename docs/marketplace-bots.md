# How the Skydocked templates work

Skydocked installs its own instructions, appearance and conversation starters. Each template starts without connections or routines. Choose a model before you chat. Connect accounts separately in Apps. For a recurring job, ask for the routine text and review it in Routines before you enable it.

The public Grok listings describe the authors' playbooks and jobs. They omit the full playbooks and some settings. The [Personal review](personal-review.md) covers the 17 listings checked on December 29, 2026. The other listings were checked on December 28. The linked JSON files contain the exact Skydocked settings.

## Email Inbox Manager

[Shub Gaur's listing](https://grok.com/marketplace/bots/email-inbox-manager) groups mail into Needs you, Waiting on others, FYI and Archive. Six playbooks cover setup, triage, context, drafting, cleanup and follow-ups. It supports Gmail or Outlook, with optional Slack context. Three routines start off. It can run two weekday sweeps, an evening review and a Friday writing style review.

[Skydocked settings](../public/v1/bots/email-inbox-manager.json) use Gmail or pasted messages. The bot remembers sorting rules and follow-ups in its workspace. It asks before using sent mail to learn your style. You send the draft yourself. The bot suggests a Gmail search for bulk archiving. It cannot label or move mail.

## Research and Fact Check

[Farzad's listing](https://grok.com/marketplace/bots/researchy) describes an on-demand fact check with live search. The published setup uses the Grok CLI with Grok 4.6 at xhigh effort. It waits for the search to finish and returns dated evidence to the requester.

[Skydocked settings](../public/v1/bots/researchy.json) use your selected model and Skydocked's web search. It opens original sources and looks for evidence against each claim. It gives a verdict with a link and a date, or marks a source undated. If live search fails, it reports the gap.

## Projects Manager

[Eric Zakariasson's listing](https://grok.com/marketplace/bots/projects-manager) names Notion and Slack. In [his project walkthrough](https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots), each project has a Notion row and a Grok Bot channel. Specialists claim tasks. A blocked task gets the status Blocked and a question in Note. The manager coordinates the work. The listing specifies no schedule.

[Skydocked settings](../public/v1/bots/projects-manager.json) use a workspace index and one file per project. The manager proposes existing bots, waits for your approval to assign work and checks results before closing tasks. It does not create a Notion database or team channel.

## Mention Finder

[Lenny Rachitsky's listing](https://grok.com/marketplace/bots/overheard) starts with a watch list and filters out your own posts, duplicates and spam. It checks Reddit, Hacker News, news and X. Its weekday monitor defaults to 8:30 a.m. local time and stays paused until you enable it. Slack delivery requires approval.

[Skydocked settings](../public/v1/bots/overheard.json) keep a dated list of links to avoid repeat mentions. Each digest has at most seven results. Blocked sources count as unchecked. X needs a separate tool. The bot can draft a reply for you to post.

## School and Family Organizer

[Claire Vo's listing](https://grok.com/marketplace/bots/tradbot-2) covers household plans, school forms, bills and pickup conflicts. Its five jobs cover a weekday digest, afternoon pickup, a printable newspaper, Friday planning and a monthly parent note. The digest defaults to 6:30 a.m. The listing leaves the jobs' initial state unspecified. [Vo's walkthrough](https://www.chatprd.ai/how-i-ai/workflows/how-to-create-an-ai-powered-family-newspaper-and-logistics-coordinator) explains the newspaper.

[Skydocked settings](../public/v1/bots/tradbot.json) accept pasted plans or optional Gmail and Google Calendar access. The bot tracks outstanding tasks and prepares replies for you to send. It keeps private reminders out of the children's newspaper, which it creates as a Skydocked Page. Version 2 also covers [Dennison's NYC Parent listing](https://grok.com/marketplace/bots/nyc-parent), which does nearly the same job. It adds a check for tomorrow, a look a few weeks ahead and activity research. It works in any city and never books.

## Names and IDs

A name says what the bot does. Three bots were renamed in version 2 and keep their IDs, so a bot that someone already added still matches its template. Adding it again opens the existing bot with its old name and any edits.

| ID | Name | Name in version 1 |
| --- | --- | --- |
| `overheard` | Mention Finder | Overheard |
| `researchy` | Research and Fact Check | Researchy |
| `tradbot` | School and Family Organizer | Tradbot |

## Bots from the Personal page

These 15 templates, Email Inbox Manager and School and Family Organizer cover all 17 listings on [Grok's Personal page](https://grok.com/marketplace/personal) at the time of review.

| Skydocked bot | Listing | What changed for Skydocked |
| --- | --- | --- |
| [Morning Briefing](../public/v1/bots/morning-briefing.json) | [Karen X. Cheng, The Morning Newspaper](https://grok.com/marketplace/bots/the-morning-newspaper) | Makes a Page. It can't print. |
| [Year Ahead Planner](../public/v1/bots/year-ahead-planner.json) | [Grok Bot Team, Your 2027 Jumpstart Bot](https://grok.com/marketplace/bots/2027-jumpstart-bot) | Works for any year. Google Slides gets plain text slides only. Notion isn't available. |
| [Year in Review](../public/v1/bots/year-in-review.json) | [Grok Bot, Year Wrapped](https://grok.com/marketplace/bots/year-wrapped) | Checks milestones with you before making a Page. A plain text Google Slides deck requires your approval. |
| [Daily Workout Coach](../public/v1/bots/daily-workout-coach.json) | [AJAC, Chief Health Officer](https://grok.com/marketplace/bots/chief-health) | No watch or fitness app. The user types or pastes results. |
| [Houseplant Care](../public/v1/bots/houseplant-care.json) | [Rich Silver, Flora](https://grok.com/marketplace/bots/flora) | The journal is a Page without photos. |
| [Date and Gift Planner](../public/v1/bots/date-and-gift-planner.json) | [Danny Buck, Love](https://grok.com/marketplace/bots/love) | Never sends. The user presses Send on a draft. |
| [Best Price Finder](../public/v1/bots/best-price-finder.json) | [Shimecki, Deal Hunting](https://grok.com/marketplace/bots/deal-hunting) | Never buys, even when asked. |
| [Card Rewards Helper](../public/v1/bots/card-rewards-helper.json) | [Trevin Chow, Credit Card Max](https://grok.com/marketplace/bots/credit-card-max) | No bank connection. It works from card names and never takes card numbers. |
| [Website Updater](../public/v1/bots/website-updater.json) | [Farzad, Webby](https://grok.com/marketplace/bots/webby) | Opens pull requests and never merges. It drafts newsletters but can't send them or read X. |
| [Code Demo Builder](../public/v1/bots/code-demo-builder.json) | [Matt Palmer, Tech Demos](https://grok.com/marketplace/bots/tech-demos) | Looks at Hacker News and GitHub in place of X bookmarks. Builds in the workspace without a cloud agent. |
| [AI Setup Importer](../public/v1/bots/ai-setup-importer.json) | [Shub Gaur, Import Bot](https://grok.com/marketplace/bots/import-bot) | Works from pasted text and files. You can preview a draft with Review bot or explicitly request creation. |
| [SF Street Cleaning](../public/v1/bots/sf-street-cleaning.json) | [Matt Palmer, skippy](https://grok.com/marketplace/bots/skippy) | Asks for the cross streets and side. Uses the same city data. |
| [AI Phone Caller](../public/v1/bots/ai-phone-caller.json) | [Matt Palmer, dial bot](https://grok.com/marketplace/bots/dial-bot) | Needs `BLAND_API_KEY` in the Vault. Every call needs a yes, says that it's an AI and isn't recorded. |
| [Home Robot Control](../public/v1/bots/home-robot-control.json) | [Sawyer Merritt, Home robots](https://grok.com/marketplace/bots/home-robots) | Works only through Home Assistant on the same network, with `HOME_ASSISTANT_TOKEN` in the Vault. |
| [Avatar Maker](../public/v1/bots/avatar-maker.json) | [Shub Gaur, Pfp Bot](https://grok.com/marketplace/bots/pfp-bot) | Draws original SVG icons in chat. Choose Preview and Download. No profile lookup, photo generator or account update. |

[Earlier test chats](test-chats/README.md) cover previous versions. See the [current checks](personal-review.md) for this revision.

## Platform limits

Grok explains [what templates share](https://docs.grok.com/grok-bot/bots#share-a-bot), [how authors package them](https://grok.com/guides/bot/templates-for-grok-bot) and [which actions need approval](https://docs.grok.com/grok-bot/approvals-security-and-privacy). Those rules apply to Grok. In Skydocked, the [catalog and desktop installer](catalog.md) reopen existing installs by ID. For a new install the desktop app checks its bundle, then downloads the matching ID and version if needed. Model instructions guide replies. The app controls access to tools.
