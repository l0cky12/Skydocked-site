import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const dir = new URL("../public/v1/bots/", import.meta.url);
const files = await readdir(dir);
const shapes = ["pebble", "clover", "trefoil", "petal", "ripple", "tile", "gem", "drop", "bean", "crest", "nova", "drift", "kite"];
const colors = ["white", "brown", "red", "orange", "amber", "green", "teal", "blue", "purple", "pink", "grey"];
const icons = ["clock", "mail", "page", "search", "calendar", "bell", "people", "terminal", "globe", "star"];
const fields = ["schemaVersion", "id", "version", "name", "about", "shape", "color", "instructions", "suggestions", "examples", "capabilities", "source"];

for (const file of files) {
  test(`${file} is a compatible template record`, async () => {
    const data = await readFile(new URL(file, dir));
    assert.ok(data.length <= 64 * 1024);
    const bot = JSON.parse(data);
    assert.deepEqual(Object.keys(bot).sort(), fields.toSorted());
    assert.equal(file, `${bot.id}.json`);
    assert.match(bot.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(bot.id.length <= 80);
    assert.equal(bot.schemaVersion, 1);
    assert.ok(Number.isSafeInteger(bot.version) && bot.version > 0);
    assert.ok(shapes.includes(bot.shape));
    assert.ok(colors.includes(bot.color));
    assert.ok(Array.isArray(bot.suggestions) && bot.suggestions.length <= 12);
    for (const { icon, label } of bot.suggestions) {
      assert.ok(typeof label === "string" && label.trim() && label.length <= 200 && !label.includes("\0"));
      assert.ok(icons.includes(icon), `Choose a suggestion icon supported by Skydocked: ${icon}`);
    }
    for (const key of ["name", "about", "shape", "color", "instructions"]) {
      assert.equal(typeof bot[key], "string", key);
      assert.ok(bot[key].trim() && !bot[key].includes("\0"), key);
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
