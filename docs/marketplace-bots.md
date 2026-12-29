# How the five Skydocked templates work

Skydocked installs its own instructions, appearance and conversation starters. Each template starts without connections or routines. Choose a model before you chat. Connect accounts separately in Connect apps. For a recurring job, ask for the routine text and review it in Routines before you enable it.

The public Grok listings describe the authors' playbooks and jobs. They omit the full playbooks and some settings. The notes below cover the listings as of December 28, 2026. The linked JSON files contain the exact Skydocked settings.

## Email Inbox Manager

[Shub Gaur's listing](https://grok.com/marketplace/bots/email-inbox-manager) groups mail into Needs you, Waiting on others, FYI and Archive. Six playbooks cover setup, triage, context, drafting, cleanup and follow-ups. It supports Gmail or Outlook, with optional Slack context. Three routines start off. It can run two weekday sweeps, an evening review and a Friday writing style review.

[Skydocked settings](../public/v1/bots/email-inbox-manager.json) use Gmail or pasted messages. The bot remembers sorting rules and follow-ups in its workspace. It asks before using sent mail to learn your style. You send the draft yourself. The bot suggests a Gmail search for bulk archiving. It cannot label or move mail.

## Researchy

[Farzad's listing](https://grok.com/marketplace/bots/researchy) describes an on-demand fact check with live search. The published setup uses the Grok CLI with Grok 4.6 at xhigh effort. It waits for the search to finish and returns dated evidence to the requester.

[Skydocked settings](../public/v1/bots/researchy.json) use your selected model and Skydocked's web search. Researchy opens original sources and looks for evidence against each claim. It gives a verdict with a link and a date, or marks a source undated. If live search fails, it reports the gap.

## Projects Manager

[Eric Zakariasson's listing](https://grok.com/marketplace/bots/projects-manager) names Notion and Slack. In [his project walkthrough](https://grok.com/guides/bot/how-i-run-multiple-teams-of-grok-bots), each project has a Notion row and a Grok Bot channel. Specialists claim tasks. A blocked task gets the status Blocked and a question in Note. The manager coordinates the work. The listing specifies no schedule.

[Skydocked settings](../public/v1/bots/projects-manager.json) use a workspace index and one file per project. The manager proposes existing bots, waits for your approval to assign work and checks results before closing tasks. It does not create a Notion database or team channel.

## Overheard

[Lenny Rachitsky's listing](https://grok.com/marketplace/bots/overheard) starts with a watch list and filters out your own posts, duplicates and spam. It checks Reddit, Hacker News, news and X. Its weekday monitor defaults to 8:30 a.m. local time and stays paused until you enable it. Slack delivery requires approval.

[Skydocked settings](../public/v1/bots/overheard.json) keep a dated list of links to avoid repeat mentions. Each digest has at most seven results. Blocked sources count as unchecked. X needs a separate tool. The bot can draft a reply for you to post.

## Tradbot

[Claire Vo's listing](https://grok.com/marketplace/bots/tradbot-2) covers household plans, school forms, bills and pickup conflicts. Its five jobs cover a weekday digest, afternoon pickup, a printable newspaper, Friday planning and a monthly parent note. The digest defaults to 6:30 a.m. The listing leaves the jobs' initial state unspecified. [Vo's walkthrough](https://www.chatprd.ai/how-i-ai/workflows/how-to-create-an-ai-powered-family-newspaper-and-logistics-coordinator) explains the newspaper.

[Skydocked settings](../public/v1/bots/tradbot.json) accept pasted plans or optional Gmail and Google Calendar access. Tradbot tracks outstanding tasks and prepares replies for you to send. It keeps private reminders out of the children's newspaper, which it creates as a Skydocked Page. The Skydocked ID is `tradbot`.

## Platform limits

Grok explains [what templates share](https://docs.grok.com/grok-bot/bots#share-a-bot), [how authors package them](https://grok.com/guides/bot/templates-for-grok-bot) and [which actions need approval](https://docs.grok.com/grok-bot/approvals-security-and-privacy). Those rules apply to Grok. In Skydocked, the [catalog and desktop installer](catalog.md) select a reviewed local copy by ID and version. Model instructions guide replies. The app controls access to tools.
