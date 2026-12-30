import aiPhoneCaller from "../../public/v1/bots/ai-phone-caller.json";
import aiSetupImporter from "../../public/v1/bots/ai-setup-importer.json";
import avatarMaker from "../../public/v1/bots/avatar-maker.json";
import bestPriceFinder from "../../public/v1/bots/best-price-finder.json";
import cardRewardsHelper from "../../public/v1/bots/card-rewards-helper.json";
import codeDemoBuilder from "../../public/v1/bots/code-demo-builder.json";
import dailyWorkoutCoach from "../../public/v1/bots/daily-workout-coach.json";
import dateAndGiftPlanner from "../../public/v1/bots/date-and-gift-planner.json";
import eggbot from "../../public/v1/bots/dr-eggbot.json";
import emailInboxManager from "../../public/v1/bots/email-inbox-manager.json";
import homeRobotControl from "../../public/v1/bots/home-robot-control.json";
import houseplantCare from "../../public/v1/bots/houseplant-care.json";
import morningBriefing from "../../public/v1/bots/morning-briefing.json";
import overheard from "../../public/v1/bots/overheard.json";
import projectsManager from "../../public/v1/bots/projects-manager.json";
import researchy from "../../public/v1/bots/researchy.json";
import sfStreetCleaning from "../../public/v1/bots/sf-street-cleaning.json";
import tradbot from "../../public/v1/bots/tradbot.json";
import websiteUpdater from "../../public/v1/bots/website-updater.json";
import yearAheadPlanner from "../../public/v1/bots/year-ahead-planner.json";
import yearInReview from "../../public/v1/bots/year-in-review.json";

export type Bot = {
  id: string;
  name: string;
  version: number;
  category: string;
  summary: string;
  about: string;
  instructions: string;
  tint: string;
  capabilities: { title: string; description: string }[];
  examples: { prompt: string; reply: string }[];
  source: { author: string; url: string };
  listing?: string;
  additionalListing?: { title: string; author: string; url: string };
  aliases?: string[];
  setup?: string;
};

const entries = [
  {
    record: eggbot,
    category: "Build",
    summary: "Draft a new bot for a job you have in mind.",
    tint: "#ffbd64",
  },
  {
    record: emailInboxManager,
    listing: "Email Inbox Manager",
    setup: "Connect Gmail in Apps to sort your inbox, or paste an email for a reply you can copy. Slack is optional for context.",
    category: "Email",
    summary: "Sort your Gmail and draft replies in your voice. You press Send.",
    tint: "#5aa9ff",
  },
  {
    record: overheard,
    listing: "Overheard",
    aliases: ["Slack"],
    category: "Research",
    summary: "Find out who mentioned you or your brand, with links to each post.",
    tint: "#3fd0c0",
  },
  {
    record: projectsManager,
    category: "Work",
    summary: "Keep a board for each project and hand tasks to your other bots.",
    tint: "#ff7ab8",
  },
  {
    record: researchy,
    listing: "Researchy",
    aliases: ["web search"],
    category: "Research",
    summary: "Look into a question or check a claim, with a source for every finding.",
    tint: "#a98bff",
  },
  {
    record: tradbot,
    listing: "Tradbot",
    additionalListing: { title: "NYC Parent", author: "Dennison", url: "https://grok.com/marketplace/bots/nyc-parent" },
    setup: "Paste your plans or share a photo of the family calendar. Gmail and Google Calendar are optional.",
    category: "Home",
    summary: "Track school forms, bills, RSVPs and activities. Spot pickup conflicts.",
    tint: "#ff9a3c",
  },
  {
    record: morningBriefing,
    listing: "The Morning Newspaper",
    setup: "Share your city and news topics. Connect Gmail and Google Calendar if you like, or paste your plans and messages.",
    category: "Planning",
    summary: "See your day, email, weather and news on one page.",
    tint: "#ffb340",
  },
  {
    record: yearAheadPlanner,
    listing: "Your 2027 Jumpstart Bot",
    setup: "Start with your goals or pasted notes. Gmail, Google Calendar, Google Docs, Google Sheets and Slack are optional. Connect Google Slides for a plain text deck.",
    category: "Planning",
    summary: "Turn your goals and current work into a short plan for the year.",
    tint: "#5aa9ff",
  },
  {
    record: yearInReview,
    listing: "Year Wrapped",
    setup: "Share memories, notes or photos. Gmail, Google Calendar, Google Docs, Slack and your code host are optional. Connect Google Slides for a plain text deck.",
    category: "Planning",
    summary: "Look back at what you did this year in a private recap.",
    tint: "#a98bff",
  },
  {
    record: dailyWorkoutCoach,
    listing: "Chief Health Officer",
    aliases: ["fitness", "exercise"],
    setup: "Type or paste your workout results, or share a screenshot. The bot can’t sync with a watch or fitness app.",
    category: "Health",
    summary: "Check in each day and adjust the next workout if you missed one.",
    tint: "#ff6b6b",
  },
  {
    record: houseplantCare,
    listing: "Flora: Plant Care Log",
    aliases: ["watering"],
    setup: "Start with a plant name or photo, where it sits and when you last watered it. No app connection needed.",
    category: "Home",
    summary: "Keep a care log for each plant and see what needs attention.",
    tint: "#4fd08a",
  },
  {
    record: dateAndGiftPlanner,
    listing: "Love",
    aliases: ["Love ❤️"],
    setup: "Share the occasion and your budget. Google Calendar is optional for dates. Connect Gmail for drafts or copy the message from chat.",
    category: "Home",
    summary: "Plan dates, remember occasions and choose gifts.",
    tint: "#ff7ab8",
  },
  {
    record: bestPriceFinder,
    listing: "Deal Hunting",
    aliases: ["web search", "deals"],
    setup: "Give the exact product for a live web search. Add your region or postal code for shipping and tax. Without it, you’ll see item prices only.",
    category: "Shopping",
    summary: "Compare the full price across stores, with shipping and tax.",
    tint: "#3fd0c0",
  },
  {
    record: cardRewardsHelper,
    listing: "Credit Card Max",
    aliases: ["cashback", "points"],
    setup: "List your cards by name. No bank connection needed. Never share card numbers, PINs or bank logins.",
    category: "Shopping",
    summary: "Know which of your credit cards to use, and use perks in time.",
    tint: "#aab2c0",
  },
  {
    record: websiteUpdater,
    listing: "Webby",
    setup: "Connect the site’s GitHub repository for pull requests. Vercel is optional for preview checks. Without GitHub, share a public URL for copy you can paste.",
    category: "Work",
    summary: "Write and update pages on your website. You approve each change.",
    tint: "#5aa9ff",
  },
  {
    record: aiPhoneCaller,
    listing: "dial bot",
    aliases: ["bland.ai"],
    setup: "Calls require a paid Bland AI account. Save BLAND_API_KEY in Settings → Vault, never in chat. Without a key, you can still draft a call plan.",
    category: "Work",
    summary: "Approve each call and get a report. Calls require a paid Bland AI account.",
    tint: "#4fd08a",
  },
  {
    record: codeDemoBuilder,
    listing: "Tech Demos",
    aliases: ["Hacker News", "npm"],
    setup: "Install the tools your demo needs, such as Node.js or Python, system-wide. Builds run in your workspace. GitHub is optional for publishing.",
    category: "Build",
    summary: "Find a new coding library and build a small working demo.",
    tint: "#a98bff",
  },
  {
    record: avatarMaker,
    listing: "Pfp Bot",
    aliases: ["profile picture", "profile photo", "vector art"],
    setup: "Describe an icon in words. No photo or social account needed. Choose Preview in chat to download the SVG file. Some sites require a separate PNG conversion.",
    category: "Build",
    summary: "Draw an original profile icon as an SVG and refine it in chat.",
    tint: "#ff7ab8",
  },
  {
    record: aiSetupImporter,
    listing: "Import Bot",
    setup: "Paste instructions or attach an export with secrets removed. No account connection needed. Choose Review bot for a draft, or ask to create an approved bot.",
    category: "Build",
    summary: "Bring your setup from ChatGPT, Claude or Codex into Skydocked.",
    tint: "#3fd0c0",
  },
  {
    record: sfStreetCleaning,
    listing: "skippy",
    aliases: ["DataSF", "street sweeping", "parking"],
    setup: "Give the San Francisco street, cross streets and side of the block. The bot needs internet access to check the city schedule. Check posted signs too.",
    category: "Home",
    summary: "Know when to move your car for street cleaning in San Francisco.",
    tint: "#dfe6f2",
  },
  {
    record: homeRobotControl,
    listing: "Home robots",
    setup: "Add the robot to Home Assistant on the same network as Skydocked. Save a long-lived access token as HOME_ASSISTANT_TOKEN in Settings → Vault, never in chat.",
    category: "Home",
    summary: "Control a vacuum or mower. Requires Home Assistant on the same network.",
    tint: "#ff9a3c",
  },
];

export const records = entries.map(({ record }) => record);
export const catalog: Bot[] = entries.map(({ record, ...display }) => ({ ...record, ...display }));

export const featuredIds = ["dr-eggbot"];

export function cardInfo(bot: Bot) {
  const { id, name, version, category, summary, about, tint } = bot;
  const keywords = [
    id, bot.listing, bot.source.author, bot.additionalListing?.title, bot.additionalListing?.author,
    bot.setup, ...(bot.aliases ?? []),
  ].join(" ");
  return { id, name, version, category, summary, about, tint, keywords };
}
export type CardInfo = ReturnType<typeof cardInfo>;

export const cards = catalog.map(cardInfo);
export const featured = featuredIds.map((id) => {
  const card = cards.find((item) => item.id === id);
  if (!card) throw new Error(`Unknown featured bot: ${id}`);
  return card;
});
