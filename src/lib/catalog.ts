import eggbot from "../../public/v1/bots/dr-eggbot.json";
import emailInboxManager from "../../public/v1/bots/email-inbox-manager.json";
import overheard from "../../public/v1/bots/overheard.json";
import projectsManager from "../../public/v1/bots/projects-manager.json";
import researchy from "../../public/v1/bots/researchy.json";
import tradbot from "../../public/v1/bots/tradbot.json";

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
    summary: "Track school forms, bills and RSVPs. Spot pickup conflicts.",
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
