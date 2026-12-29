import aiPhoneCaller from "../../public/v1/bots/ai-phone-caller.json";
import aiSetupImporter from "../../public/v1/bots/ai-setup-importer.json";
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
    category: "Email",
    summary: "Sort your Gmail and draft replies in your voice. You press Send.",
    tint: "#5aa9ff",
  },
  {
    record: overheard,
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
    category: "Research",
    summary: "Look into a question or check a claim, with a source for every finding.",
    tint: "#a98bff",
  },
  {
    record: tradbot,
    category: "Home",
    summary: "Track school forms, bills, RSVPs and activities. Spot pickup conflicts.",
    tint: "#ff9a3c",
  },
  {
    record: morningBriefing,
    category: "Planning",
    summary: "See your day, email, weather and news on one page.",
    tint: "#ffb340",
  },
  {
    record: yearAheadPlanner,
    category: "Planning",
    summary: "Turn your goals and current work into a short plan for the year.",
    tint: "#5aa9ff",
  },
  {
    record: yearInReview,
    category: "Planning",
    summary: "Look back at what you did this year in a private recap.",
    tint: "#a98bff",
  },
  {
    record: dailyWorkoutCoach,
    category: "Health",
    summary: "Check in each day and adjust the next workout if you missed one.",
    tint: "#ff6b6b",
  },
  {
    record: houseplantCare,
    category: "Home",
    summary: "Keep a care log for each plant and see what needs attention.",
    tint: "#4fd08a",
  },
  {
    record: dateAndGiftPlanner,
    category: "Home",
    summary: "Plan dates, remember occasions and choose gifts.",
    tint: "#ff7ab8",
  },
  {
    record: bestPriceFinder,
    category: "Shopping",
    summary: "Compare the full price across stores, with shipping and tax.",
    tint: "#3fd0c0",
  },
  {
    record: cardRewardsHelper,
    category: "Shopping",
    summary: "Know which of your credit cards to use, and use perks in time.",
    tint: "#aab2c0",
  },
  {
    record: websiteUpdater,
    category: "Work",
    summary: "Write and update pages on your website. You approve each change.",
    tint: "#5aa9ff",
  },
  {
    record: aiPhoneCaller,
    category: "Work",
    summary: "Have a phone call made for you and get a report. It asks before it dials.",
    tint: "#4fd08a",
  },
  {
    record: codeDemoBuilder,
    category: "Build",
    summary: "Find a new coding library and build a small working demo.",
    tint: "#a98bff",
  },
  {
    record: aiSetupImporter,
    category: "Build",
    summary: "Bring your setup from ChatGPT, Claude or Codex into Skydocked.",
    tint: "#3fd0c0",
  },
  {
    record: sfStreetCleaning,
    category: "Home",
    summary: "Know when to move your car for street cleaning in San Francisco.",
    tint: "#dfe6f2",
  },
  {
    record: homeRobotControl,
    category: "Home",
    summary: "Start, pause or dock a robot vacuum or mower with Home Assistant.",
    tint: "#ff9a3c",
  },
];

export const records = entries.map(({ record }) => record);
export const catalog: Bot[] = entries.map(({ record, ...display }) => ({ ...record, ...display }));

export const featuredIds = ["dr-eggbot"];

export function cardInfo(bot: Bot) {
  const { id, name, version, category, summary, about, tint } = bot;
  return { id, name, version, category, summary, about, tint };
}
export type CardInfo = ReturnType<typeof cardInfo>;

export const cards = catalog.map(cardInfo);
export const featured = featuredIds.map((id) => {
  const card = cards.find((item) => item.id === id);
  if (!card) throw new Error(`Unknown featured bot: ${id}`);
  return card;
});
