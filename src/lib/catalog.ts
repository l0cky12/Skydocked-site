import eggbot from "../../public/v1/bots/dr-eggbot.json";

export type Bot = {
  id: string;
  name: string;
  version: number;
  category: string;
  summary: string;
  about: string;
  tint: string;
  capabilities: { title: string; description: string }[];
  examples: { prompt: string; reply: string }[];
  source: { author: string };
};

export const catalog: Bot[] = [
  { ...eggbot, category: "Build", summary: "Draft a new bot for a job you have in mind.", tint: "#ffbd64" },
];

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
