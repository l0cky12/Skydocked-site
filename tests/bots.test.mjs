import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const dir = new URL("../public/v1/bots/", import.meta.url);
const ids = ["dr-eggbot", "email-inbox-manager", "overheard", "projects-manager", "researchy", "tradbot"];
const versions = { "dr-eggbot": 3 };

const records = Object.fromEntries(
  await Promise.all(
    ids.map(async (id) => [id, JSON.parse(await readFile(new URL(`${id}.json`, dir), "utf8"))]),
  ),
);

test("the published records are exactly the six catalog bots", async () => {
  assert.deepEqual(
    (await readdir(dir)).sort(),
    ids.map((id) => `${id}.json`).sort(),
  );
});

for (const id of ids) {
  test(`${id} is a valid template record`, () => {
    const bot = records[id];
    assert.equal(bot.schemaVersion, 1);
    assert.equal(bot.id, id);
    assert.equal(bot.version, versions[id] ?? 1);
    for (const key of ["name", "about", "shape", "color", "instructions"]) {
      assert.equal(typeof bot[key], "string", key);
      assert.ok(bot[key].trim(), key);
    }
    assert.ok(bot.name.length <= 40);
    assert.ok(bot.about.length <= 400);
    assert.ok(bot.instructions.length <= 4000);
    assert.equal(new URL(bot.source.url).protocol, "https:");
    for (const list of ["suggestions", "examples", "capabilities"]) assert.ok(bot[list].length > 0, list);
    for (const { prompt, reply } of bot.examples) assert.ok(prompt && reply);
    for (const { title, description } of bot.capabilities) assert.ok(title && description);
    assert.ok(bot.source.author);
  });
}

test("install records carry no connections or schedules", () => {
  for (const bot of Object.values(records)) {
    for (const key of ["apps", "routines", "permissions"]) assert.ok(!(key in bot), bot.id);
  }
});
