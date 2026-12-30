// Run with Node 24 after npm ci in the Skydocked checkout's app directory.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

const checkout = process.argv[2];
if (!checkout) {
  console.error("Usage: node scripts/check-desktop-templates.mjs <path-to-Skydocked-repo>");
  process.exit(1);
}

const helper = (file) => import(pathToFileURL(resolve(checkout, "app/test", file)));
const directory = new URL("../public/v1/bots/", import.meta.url);

test("Skydocked installs the website's templates", async (t) => {
  const { load } = await helper("vite.mjs");
  const { answers, emit, openWindow } = await helper("shell.mjs");
  openWindow("");
  Object.assign(document, { querySelectorAll: () => [], getElementById: () => ({}) });
  let catalog;
  window.open = (url) => { catalog = new URL(url); };
  const { start, core, currentBot, uiStorage } = await load("/src/ui/session.ts");
  const { overlays } = await load("/src/ui/overlay-state.ts");
  const { openTemplates, watchTemplates } = await load("/src/native/templates.ts");
  const { bundledTemplate, readTemplate } = await load("/src/core/templates.ts");
  await start();
  await watchTemplates();

  const follow = (url) => emit("deep-link://new-url", [url]);
  const files = (await readdir(directory)).filter((file) => file.endsWith(".json"));
  assert.ok(files.length);
  for (const file of files) {
    await t.test(file, async (context) => {
      const record = JSON.parse(await readFile(new URL(file, directory), "utf8"));
      const { id, version, name } = record;
      assert.equal(file, `${id}.json`);
      const expected = readTemplate({ id, version }, record);
      assert.ok(expected, "Desktop rejected the site record");
      const bundled = bundledTemplate({ id, version });
      if (bundled) {
        const changed = Object.keys(expected).filter(
          (key) => !isDeepStrictEqual(expected[key], bundled[key]),
        );
        assert.equal(changed.length, 0,
          `Desktop prefers bundled ${id} v${version}. Bump the site version for changed fields: ${changed.join(", ")}`);
      }

      const requests = [];
      answers.download_bot_template = (args) => {
        requests.push(args);
        return record;
      };
      const installed = () => core.snapshot().bots.filter((bot) => bot.templateId === id);
      context.after(async () => {
        overlays.set({ dialogs: [], toast: null });
        for (const bot of installed()) await core.deleteBot(bot.id);
      });

      const link = `orbit-bot://install/${id}/${version}`;
      const next = bundledTemplate({ id, version: version + 1 }) ? version + 2 : version + 1;
      const newer = `orbit-bot://install/${id}/${next}`;
      await follow(newer);
      assert.match(overlays.get().toast?.text, /changed or is invalid/);
      assert.deepEqual(requests, [{ id }]);
      requests.length = 0;
      assert.equal(installed().length, 0);

      await follow(link);
      const dialog = overlays.get().dialogs.at(-1);
      assert.equal(dialog?.title, `Add ${name}?`);
      assert.equal(dialog.body.props.confirm, "Add bot");
      assert.equal(installed().length, 0);
      dialog.body.props.onSubmit(new FormData());
      overlays.set({ dialogs: [] });
      assert.partialDeepStrictEqual(currentBot(), expected);
      assert.equal(installed().length, 1);
      await core.deleteBot(currentBot().id);
      assert.equal(installed().length, 0);

      openTemplates();
      assert.equal(catalog.origin + catalog.pathname, "https://www.skydocked.com/bots");
      await follow(link + "?" + catalog.hash.slice(1));
      assert.equal(uiStorage().getItem("template-return"), null);
      assert.equal(overlays.get().dialogs.length, 0);
      const bot = currentBot();
      assert.partialDeepStrictEqual(bot, expected);
      assert.equal(bot.apps, undefined);
      assert.deepEqual(bot.routines, []);
      assert.equal(installed().length, 1);
      assert.deepEqual(requests, bundled ? [] : [{ id }, { id }]);
      requests.length = 0;

      const botId = bot.id;
      core.updateBot({ botId, patch: { instructions: "My edits" } });
      await follow(newer);
      assert.equal(currentBot().id, botId);
      assert.equal(currentBot().instructions, "My edits");
      core.updateBot({ botId, patch: { hidden: true } });
      await follow(link);
      assert.match(overlays.get().toast?.text, /Unarchive/);
      assert.equal(installed().length, 1);
      assert.equal(installed()[0].hidden, true);
      assert.deepEqual(requests, []);
    });
  }
});
