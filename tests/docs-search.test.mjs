import assert from "node:assert/strict";
import test from "node:test";
import { articles } from "../src/lib/docs.ts";
import { createSearch, excerpt, highlight } from "../src/lib/docs-search.ts";

const entries = articles.map(({ path, title, topic, summary, keywords = "" }) => ({
  path,
  title,
  topic: topic.title,
  summary,
  keywords,
  text: "",
}));
const search = createSearch(entries);

const questions = {
  "it keeps asking me": "permissions/review-modes",
  "bot not answering": "troubleshooting/bot-doesnt-answer",
  "My bot doesn't answer!": "troubleshooting/bot-doesnt-answer",
  "how much does it cost": "models/costs",
  "replies too long": "bots/write-instructions",
  "move to new laptop": "your-data/back-up-chats",
  "scary warning when installing": "installing/windows-warning",
  chatgpt: "models/use-a-subscription",
  uninst: "installing/uninstall",
  shcedule: "routines/create-a-routine",
};
for (const [question, path] of Object.entries(questions)) {
  test(`“${question}” finds ${path}`, () => {
    assert.ok(
      search(question)
        .slice(0, 3)
        .some((entry) => entry.path === path),
      search(question)
        .slice(0, 3)
        .map((entry) => entry.path)
        .join(", "),
    );
  });
}

test("nothing matches a made-up word or an empty search", () => {
  assert.deepEqual(search("zzzz"), []);
  assert.deepEqual(search(" ?! "), []);
});

test("results mark the words that matter and show the line that has them", () => {
  assert.deepEqual(highlight("Connect Slack (to me)", "slack to me ("), ["Connect ", "Slack", " (to me)"]);
  const entry = { ...entries[0], text: `${"Before it. ".repeat(20)}Paste the token here. ${"After it. ".repeat(20)}` };
  assert.match(excerpt(entry, "token"), /^….*Paste the token here.*…$/);
  assert.equal(excerpt(entry, "nowhere"), entry.summary);
});
