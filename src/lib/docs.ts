/** The published version that the docs were checked against. Recheck the articles before changing it. */
export const docsVersion = "0.2.0";

type Article = { slug: string; title: string; summary: string; keywords?: string };
type Topic = { slug: string; title: string; description: string; articles: readonly Article[] };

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
    articles: [
      { slug: "set-up-skydocked", title: "Set up Skydocked", summary: "Connect a model and meet your first bot.", keywords: "begin start welcome onboarding chief of staff offline demo" },
      { slug: "send-a-message", title: "Send your first message", summary: "Write to a bot and answer when it asks for permission.", keywords: "chat enter new line" },
      { slug: "attach-files", title: "What files can I attach?", summary: "File types, sizes and how many you can add.", keywords: "upload image photo pdf limit" },
      { slug: "keyboard-shortcuts", title: "Keyboard shortcuts", summary: "Move around Skydocked without the mouse.", keywords: "keys hotkeys" },
    ],
  },
  {
    slug: "installing",
    title: "Install and update",
    description: "Download Skydocked, keep it current or remove it.",
    articles: [
      { slug: "install-on-windows", title: "Install Skydocked on Windows", summary: "Download and run the Windows 11 installer.", keywords: "setup exe download pc" },
      { slug: "check-your-download", title: "Check your download", summary: "Compare the file’s checksum before you open it.", keywords: "sha-256 hash verify safe" },
      { slug: "windows-warning", title: "Why does Windows warn me about the installer?", summary: "What “unknown publisher” means and what to do.", keywords: "smartscreen unsigned signed protected blocked" },
      { slug: "update-skydocked", title: "Update Skydocked", summary: "Save a backup, then run the new installer.", keywords: "upgrade new version" },
      { slug: "close-or-quit", title: "Close or quit Skydocked", summary: "What keeps running after you close the window.", keywords: "exit tray notification area stop background" },
      { slug: "windows-limits", title: "What isn’t available on Windows yet?", summary: "Features that are missing from the Windows version.", keywords: "voice dictation google meet missing" },
      { slug: "nightly", title: "Try Skydocked Nightly", summary: "Get the newest changes in a separate app.", keywords: "beta preview early" },
      { slug: "linux", title: "Can I use Skydocked on Linux?", summary: "Where to find the Linux packages.", keywords: "ubuntu debian arch appimage deb" },
      { slug: "uninstall", title: "Uninstall Skydocked", summary: "Remove the app and find out what stays behind.", keywords: "remove delete" },
    ],
  },
  {
    slug: "models",
    title: "Models and accounts",
    description: "Pick what writes your bots’ replies and connect it.",
    articles: [
      { slug: "choose-a-model", title: "Which way should I connect a model?", summary: "Compare a subscription, an API key and Ollama.", keywords: "provider ai compare options" },
      { slug: "use-a-subscription", title: "Use a subscription you already have", summary: "Sign in with Claude Code, Codex, Grok or OpenCode.", keywords: "claude chatgpt openai plan cli login" },
      { slug: "use-an-api-key", title: "Use an API key", summary: "Add a key from OpenAI, Anthropic, Gemini, OpenRouter or xAI.", keywords: "provider token" },
      { slug: "use-ollama", title: "Use Ollama on your own computer", summary: "Chat with a model that runs locally.", keywords: "local offline private free" },
      { slug: "switch-models", title: "Switch models", summary: "Change the model for one chat or for a bot.", keywords: "change default menu" },
      { slug: "costs", title: "What will I pay for?", summary: "What your provider charges and what adds to it.", keywords: "price money bill credits free limit" },
    ],
  },
  {
    slug: "bots",
    title: "Your bots",
    description: "Create bots, shape how they answer and keep them tidy.",
    articles: [
      { slug: "create-a-bot", title: "Create a bot", summary: "Start with a blank bot and give it a name.", keywords: "new make add" },
      { slug: "add-a-template", title: "Add a ready-made bot", summary: "Install a template from the Bots page.", keywords: "catalog marketplace install add bot" },
      { slug: "ask-dr-eggbot", title: "Ask Dr. Eggbot to design a bot", summary: "Describe what you want and review the result.", keywords: "generate create" },
      { slug: "write-instructions", title: "Write good instructions", summary: "Tell a bot what it’s for and how to answer.", keywords: "prompt personality tone manage" },
      { slug: "see-what-a-bot-is-doing", title: "See what a bot is doing", summary: "Follow its tasks, files and web pages.", keywords: "details panel activity library browser" },
      { slug: "memory", title: "Choose what bots remember", summary: "Add, find or delete saved facts.", keywords: "facts forget" },
      { slug: "organize-bots", title: "Organize your bots", summary: "Pin, group, archive or export them.", keywords: "sidebar section sort" },
      { slug: "delete-a-bot", title: "Delete a bot", summary: "What goes with it and what can stay.", keywords: "remove" },
    ],
  },
  {
    slug: "group-chats",
    title: "Group chats",
    description: "Put several bots in one room and choose who answers.",
    articles: [
      { slug: "create-a-room", title: "Create a room", summary: "Bring two or more bots together.", keywords: "new group team" },
      { slug: "choose-who-answers", title: "Choose who answers", summary: "Mention one bot, several or nobody.", keywords: "@ mention lead" },
      { slug: "stop-a-reply", title: "Stop a reply in a room", summary: "Stop one bot or all of them.", keywords: "cancel" },
      { slug: "change-or-delete-a-room", title: "Change or delete a room", summary: "Rename it, swap bots or remove it.", keywords: "edit remove" },
    ],
  },
  {
    slug: "apps",
    title: "Connected apps",
    description: "Let your bots work with the services you use.",
    articles: [
      { slug: "connect-google", title: "Connect Gmail, Calendar and other Google apps", summary: "Sign in and choose what your bots can use.", keywords: "email docs sheets slides drive tasks contacts sites" },
      { slug: "google-sharing", title: "Who receives my Google data?", summary: "Allow or stop sharing with an AI provider.", keywords: "privacy stop sharing" },
      { slug: "google-accounts", title: "Use more than one Google account", summary: "Keep work and personal accounts side by side.", keywords: "multiple second default" },
      { slug: "connect-repositories", title: "Connect GitHub", summary: "Choose which repositories your bots can use.", keywords: "code git repo" },
      { slug: "connect-slack", title: "Connect Slack", summary: "Create a Slack app and invite it to a channel.", keywords: "workspace token message" },
      { slug: "other-services", title: "Connect other services", summary: "Find more services or add your own server.", keywords: "vercel tailscale custom mcp" },
      { slug: "disconnect-an-app", title: "Disconnect an app", summary: "Remove an account and know what stays.", keywords: "remove revoke sign out" },
    ],
  },
  {
    slug: "routines",
    title: "Routines",
    description: "Have a bot work on a schedule or when something happens.",
    articles: [
      { slug: "create-a-routine", title: "Create a routine", summary: "Set up a job that runs at a time you choose.", keywords: "schedule daily weekly automatic remind" },
      { slug: "start-from-an-event", title: "Start a routine from an event", summary: "Run it when an email or a code change arrives.", keywords: "trigger gmail filter" },
      { slug: "keep-it-running", title: "Do routines run when Skydocked is closed?", summary: "What needs to stay on for a routine to run.", keywords: "sleep off background missed" },
      { slug: "approvals-in-routines", title: "Permissions during a routine", summary: "Avoid a routine that waits for you.", keywords: "approve ask waiting" },
      { slug: "manage-routines", title: "Check, pause or delete a routine", summary: "See past runs or stop future ones.", keywords: "history run now" },
    ],
  },
  {
    slug: "permissions",
    title: "Permissions",
    description: "Decide what bots can do on their own.",
    articles: [
      { slug: "what-bots-can-do", title: "What can a bot do without asking?", summary: "The defaults for files, commands, apps and secrets.", keywords: "safe default auto-review" },
      { slug: "review-modes", title: "Choose a review mode", summary: "Compare Auto-review and Run everything.", keywords: "approval settings" },
      { slug: "permission-cards", title: "Answer a permission card", summary: "Know what you’re allowing before you choose.", keywords: "allow deny approve request" },
      { slug: "ask-first", title: "Make bots ask more often", summary: "Write a rule in your own words.", keywords: "ask first never ask confirm" },
      { slug: "block-an-action", title: "Block an action", summary: "Stop a tool from ever running.", keywords: "never allow deny internet" },
      { slug: "what-commands-can-reach", title: "What can a bot’s commands reach?", summary: "The files and settings that commands can see.", keywords: "sandbox security computer folder" },
      { slug: "past-decisions", title: "See past decisions", summary: "Review and save your approval history.", keywords: "log export csv json" },
    ],
  },
  {
    slug: "your-data",
    title: "Data and backups",
    description: "Know where things are kept and save a copy.",
    articles: [
      { slug: "who-receives-your-data", title: "Where do my chats go?", summary: "What stays on your computer and what doesn’t.", keywords: "privacy storage local provider" },
      { slug: "keys-and-passwords", title: "Where should I keep keys and passwords?", summary: "Use Providers for model keys and the Vault for the rest.", keywords: "secret login card encrypted" },
      { slug: "back-up-chats", title: "Back up your conversations", summary: "Save every conversation or just one.", keywords: "export import json html markdown" },
      { slug: "back-up-the-vault", title: "Back up your Vault", summary: "Save an encrypted copy of your secrets.", keywords: "passphrase restore move computer" },
      { slug: "delete-your-data", title: "Delete your data", summary: "Remove chats, files, facts and connections.", keywords: "erase privacy" },
    ],
  },
  {
    slug: "troubleshooting",
    title: "Fix a problem",
    description: "Work through common problems or ask us for help.",
    articles: [
      { slug: "bot-doesnt-answer", title: "My bot doesn’t answer", summary: "Check the model, the key and the connection.", keywords: "stuck error not working reply" },
      { slug: "add-bot-doesnt-open", title: "Add bot doesn’t open Skydocked", summary: "Get bot links working or add the bot by hand.", keywords: "link template browser" },
      { slug: "google-wont-connect", title: "Google won’t connect", summary: "Fix a sign-in that is refused or has ended.", keywords: "gmail calendar reconnect blocked error" },
      { slug: "cant-open-web-pages", title: "My bot can’t open a web page", summary: "Why this happens on Windows and what to do instead.", keywords: "browser chrome website" },
      { slug: "command-doesnt-work", title: "A command doesn’t work", summary: "Check the program and its internet access.", keywords: "git bash network powershell" },
      { slug: "routine-didnt-run", title: "My routine didn’t run", summary: "Four things to check.", keywords: "schedule missed skipped" },
      { slug: "voice-doesnt-work", title: "Dictation or voice calls don’t work", summary: "Voice isn’t part of the Windows version yet.", keywords: "microphone speak call audio" },
      { slug: "get-help", title: "Contact support or report a bug", summary: "What to send us and what to leave out.", keywords: "email human contact security" },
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
