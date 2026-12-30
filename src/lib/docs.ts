/** The published version that the docs were checked against. Recheck the articles before changing it. */
export const docsVersion = "0.2.0";

type Article = { slug: string; title: string; summary: string; keywords?: string };
type Topic = { slug: string; title: string; description: string; bot: string; articles: readonly Article[] };

/**
 * Every topic and article, in reading order. The pages, search, sitemap and tests use this list.
 * The text of an article is in src/content/docs. Next.js redirects /docs/install, /docs/architecture,
 * /docs/skills and /docs/security, so a topic can't use those names.
 */
export const topics = [
  {
    slug: "getting-started",
    title: "Get started",
    description: "Set up the app and have your first conversation.",
    bot: "dr-eggbot",
    articles: [
      { slug: "set-up-skydocked", title: "Set up Skydocked", summary: "Connect a model and meet your first bot.", keywords: "begin start welcome onboarding chief of staff offline demo first time new here how to use tour" },
      { slug: "send-a-message", title: "Send your first message", summary: "Write to a bot and answer when it asks for permission.", keywords: "chat enter new line talk type write" },
      { slug: "attach-files", title: "What files can I attach?", summary: "File types, sizes and how many you can add.", keywords: "upload image photo pdf limit spreadsheet excel csv document picture send big size" },
      { slug: "keyboard-shortcuts", title: "Keyboard shortcuts", summary: "Move around Skydocked without the mouse.", keywords: "keys hotkeys hotkey quick key" },
    ],
  },
  {
    slug: "installing",
    title: "Install and update",
    description: "Download Skydocked, keep it current or remove it.",
    bot: "ai-setup-importer",
    articles: [
      { slug: "install-on-windows", title: "Install Skydocked on Windows", summary: "Download and run the Windows 11 installer.", keywords: "setup exe download pc get app computer" },
      { slug: "check-your-download", title: "Check your download", summary: "Compare the file’s checksum before you open it.", keywords: "sha-256 hash verify safe virus trust real genuine" },
      { slug: "windows-warning", title: "Why does Windows warn me about the installer?", summary: "What “unknown publisher” means and what to do.", keywords: "smartscreen unsigned signed protected blocked blue box popup dangerous unsafe virus unknown publisher run anyway" },
      { slug: "update-skydocked", title: "Update Skydocked", summary: "Save a backup, then run the new installer.", keywords: "upgrade new version latest newest old" },
      { slug: "close-or-quit", title: "Close or quit Skydocked", summary: "What keeps running after you close the window.", keywords: "exit tray notification area stop background shut window turn off keeps running" },
      { slug: "windows-limits", title: "What isn’t available on Windows yet?", summary: "Features that are missing from the Windows version.", keywords: "voice dictation google meet missing cannot not supported" },
      { slug: "nightly", title: "Try Skydocked Nightly", summary: "Get the newest changes in a separate app.", keywords: "beta preview early test early access" },
      { slug: "linux", title: "Can I use Skydocked on Linux?", summary: "Where to find the Linux packages.", keywords: "ubuntu debian arch appimage deb other computer" },
      { slug: "uninstall", title: "Uninstall Skydocked", summary: "Remove the app and find out what stays behind.", keywords: "remove delete get rid off my pc" },
    ],
  },
  {
    slug: "models",
    title: "Models and accounts",
    description: "Pick what writes your bots’ replies and connect it.",
    bot: "researchy",
    articles: [
      { slug: "choose-a-model", title: "Which way should I connect a model?", summary: "Compare a subscription, an API key and Ollama.", keywords: "provider ai compare options which best start" },
      { slug: "use-a-subscription", title: "Use a subscription you already have", summary: "Sign in with Claude Code, Codex (ChatGPT), Grok or OpenCode.", keywords: "claude chatgpt openai plan cli login already pay plus pro account" },
      { slug: "use-an-api-key", title: "Use an API key", summary: "Add a key from OpenAI, Anthropic, Gemini, OpenRouter or xAI.", keywords: "provider token paste code" },
      { slug: "use-ollama", title: "Use Ollama on your own computer", summary: "Chat with a model that runs locally.", keywords: "local offline private free without internet no cloud" },
      { slug: "switch-models", title: "Switch models", summary: "Change the model for one chat or for a bot.", keywords: "change default menu different smarter faster" },
      { slug: "costs", title: "What will I pay for?", summary: "What your provider charges and what adds to it.", keywords: "price money bill credits free limit cost expensive charge fee cheap how much" },
    ],
  },
  {
    slug: "bots",
    title: "Your bots",
    description: "Create bots, shape how they answer and keep them tidy.",
    bot: "avatar-maker",
    articles: [
      { slug: "create-a-bot", title: "Create a bot", summary: "Start with a blank bot and give it a name.", keywords: "new make add start build own" },
      { slug: "add-a-template", title: "Add a ready-made bot", summary: "Install a template from the Bots page.", keywords: "catalog marketplace install add bot example premade" },
      { slug: "ask-dr-eggbot", title: "Ask Dr. Eggbot to design a bot", summary: "Describe what you want and review the result.", keywords: "generate create help me build" },
      { slug: "write-instructions", title: "Write good instructions", summary: "Tell a bot what it’s for and how to answer.", keywords: "prompt personality tone manage replies too long short shorter stiff talk differently style behave wording answers" },
      { slug: "see-what-a-bot-is-doing", title: "See what a bot is doing", summary: "Follow its tasks, files and web pages.", keywords: "details panel activity library browser watch progress busy working on" },
      { slug: "memory", title: "Choose what bots remember", summary: "Add, find or delete saved facts.", keywords: "facts forget old remembers stop bringing up wrong fact" },
      { slug: "organize-bots", title: "Organize your bots", summary: "Pin, group, archive or export them.", keywords: "sidebar section sort tidy folder hide move" },
      { slug: "delete-a-bot", title: "Delete a bot", summary: "What goes with it and what can stay.", keywords: "remove get rid" },
    ],
  },
  {
    slug: "group-chats",
    title: "Group chats",
    description: "Put several bots in one room and choose who answers.",
    bot: "ai-phone-caller",
    articles: [
      { slug: "create-a-room", title: "Create a room", summary: "Bring two or more bots together.", keywords: "new group team several bots together" },
      { slug: "choose-who-answers", title: "Choose who answers", summary: "Mention one bot, several or nobody.", keywords: "@ mention lead only one bot reply all talk at once too many answer" },
      { slug: "stop-a-reply", title: "Stop a reply in a room", summary: "Stop one bot or all of them.", keywords: "cancel interrupt quiet" },
      { slug: "change-or-delete-a-room", title: "Change or delete a room", summary: "Rename it, swap bots or remove it.", keywords: "edit remove rename add bot" },
    ],
  },
  {
    slug: "apps",
    title: "Connected apps",
    description: "Let your bots work with the services you use.",
    bot: "email-inbox-manager",
    articles: [
      { slug: "connect-google", title: "Connect Gmail, Calendar and other Google apps", summary: "Sign in and choose what your bots can use.", keywords: "email docs sheets slides drive tasks contacts sites link mail inbox" },
      { slug: "google-sharing", title: "Who receives my Google data?", summary: "Allow or stop sharing with an AI provider.", keywords: "privacy stop sharing see my email private" },
      { slug: "google-accounts", title: "Use more than one Google account", summary: "Keep work and personal accounts side by side.", keywords: "multiple second default work personal email two both" },
      { slug: "connect-repositories", title: "Connect GitHub", summary: "Choose which repositories your bots can use.", keywords: "code git repo project programming" },
      { slug: "connect-slack", title: "Connect Slack", summary: "Create a Slack app and invite it to a channel.", keywords: "workspace token message team channel" },
      { slug: "other-services", title: "Connect other services", summary: "Find more services or add your own server.", keywords: "vercel tailscale custom mcp more apps integration plugin" },
      { slug: "disconnect-an-app", title: "Disconnect an app", summary: "Remove an account and know what stays.", keywords: "remove revoke sign out unlink log out" },
    ],
  },
  {
    slug: "routines",
    title: "Routines",
    description: "Have a bot work on a schedule or when something happens.",
    bot: "morning-briefing",
    articles: [
      { slug: "create-a-routine", title: "Create a routine", summary: "Set up a job that runs at a time you choose.", keywords: "schedule daily weekly automatic remind every day morning timer alarm repeat" },
      { slug: "start-from-an-event", title: "Start a routine from an event", summary: "Run it when an email or a code change arrives.", keywords: "trigger gmail filter when email arrives automatically" },
      { slug: "keep-it-running", title: "Do routines run when Skydocked is closed?", summary: "What needs to stay on for a routine to run.", keywords: "sleep off background missed shut window computer off night overnight" },
      { slug: "approvals-in-routines", title: "Permissions during a routine", summary: "Avoid a routine that waits for you.", keywords: "approve ask waiting stuck asking" },
      { slug: "manage-routines", title: "Check, pause or delete a routine", summary: "See past runs or stop future ones.", keywords: "history run now turn off stop cancel" },
    ],
  },
  {
    slug: "permissions",
    title: "Permissions",
    description: "Decide what bots can do on their own.",
    bot: "tally",
    articles: [
      { slug: "what-bots-can-do", title: "What can a bot do without asking?", summary: "The defaults for files, commands, apps and secrets.", keywords: "safe default auto-review safe allowed" },
      { slug: "review-modes", title: "Change when bots ask for permission", summary: "Pick a review mode: Auto-review or Run everything.", keywords: "approval settings stop asking me every time asks too much annoying fewer prompts keeps asking" },
      { slug: "permission-cards", title: "Answer a permission card", summary: "Know what you’re allowing before you choose.", keywords: "allow deny approve request popup yes no" },
      { slug: "ask-first", title: "Make bots ask more often", summary: "Write a rule in your own words.", keywords: "ask first never ask confirm careful check with me" },
      { slug: "block-an-action", title: "Block an action", summary: "Stop a tool from ever running.", keywords: "never allow deny internet stop prevent forbid" },
      { slug: "what-commands-can-reach", title: "What can a bot’s commands reach?", summary: "The files and settings that commands can see.", keywords: "sandbox security computer folder access my files" },
      { slug: "past-decisions", title: "See past decisions", summary: "Review and save your approval history.", keywords: "log export csv json what did i allow" },
    ],
  },
  {
    slug: "your-data",
    title: "Data and backups",
    description: "Know where things are kept and save a copy.",
    bot: "year-in-review",
    articles: [
      { slug: "who-receives-your-data", title: "Where do my chats go?", summary: "What stays on your computer and what doesn’t.", keywords: "privacy storage local provider who can see read saved stored private" },
      { slug: "keys-and-passwords", title: "Where should I keep keys and passwords?", summary: "Use Providers for model keys and the Vault for the rest.", keywords: "secret login card encrypted store safe token" },
      { slug: "back-up-chats", title: "Back up your conversations", summary: "Save every conversation or just one.", keywords: "export import json html markdown move new computer laptop pc transfer save copy history chats" },
      { slug: "back-up-the-vault", title: "Back up your Vault", summary: "Save an encrypted copy of your secrets.", keywords: "passphrase restore move computer save copy passwords" },
      { slug: "delete-your-data", title: "Delete your data", summary: "Remove chats, files, facts and connections.", keywords: "erase privacy wipe clear history start over" },
    ],
  },
  {
    slug: "troubleshooting",
    title: "Fix a problem",
    description: "Work through common problems or ask us for help.",
    bot: "sprocket",
    articles: [
      { slug: "bot-doesnt-answer", title: "My bot doesn’t answer", summary: "Check the model, the key and the connection.", keywords: "stuck error not working reply nothing happens comes back no response silent frozen broken" },
      { slug: "add-bot-doesnt-open", title: "Add bot doesn’t open Skydocked", summary: "Get bot links working or add the bot by hand.", keywords: "link template browser button nothing happens" },
      { slug: "google-wont-connect", title: "Google won’t connect", summary: "Fix a sign-in that is refused or has ended.", keywords: "gmail calendar reconnect blocked error sign in failed login" },
      { slug: "cant-open-web-pages", title: "My bot can’t open a web page", summary: "Why this happens on Windows and what to do instead.", keywords: "browser chrome website internet site link" },
      { slug: "command-doesnt-work", title: "A command doesn’t work", summary: "Check the program and its internet access.", keywords: "git bash network powershell failed terminal" },
      { slug: "routine-didnt-run", title: "My routine didn’t run", summary: "Four things to check.", keywords: "schedule missed skipped didn’t happen late" },
      { slug: "voice-doesnt-work", title: "Dictation or voice calls don’t work", summary: "Voice isn’t part of the Windows version yet.", keywords: "microphone speak call audio sound talk mic" },
      { slug: "get-help", title: "Contact support or report a bug", summary: "What to send us and what to leave out.", keywords: "email human contact security talk to someone person broken" },
    ],
  },
] as const satisfies readonly Topic[];

type Topics = (typeof topics)[number];
export type TopicSlug = Topics["slug"];
export type ArticleSlug<T extends TopicSlug> = Extract<Topics, { slug: T }>["articles"][number]["slug"];

export const commonQuestions = [
  "models/choose-a-model",
  "installing/windows-warning",
  "permissions/what-bots-can-do",
  "your-data/who-receives-your-data",
  "troubleshooting/bot-doesnt-answer",
];

export const articles = topics.flatMap((topic) =>
  topic.articles.map((article: Article) => ({ ...article, topic, path: `${topic.slug}/${article.slug}` })),
);

export function findTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}
export function findArticle(topic: string, slug: string) {
  return articles.find((article) => article.path === `${topic}/${slug}`);
}
