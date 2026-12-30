import { test, expect } from "@playwright/test";
import { catalog, featuredIds } from "../src/lib/catalog";
import { articles, commonQuestions, topics } from "../src/lib/docs";
import { examples } from "../src/lib/examples";
import cases from "./personal-cases.json";
import { createHash } from "node:crypto";
import { readdir } from "node:fs/promises";
import path from "node:path";

const routes = [
  "/",
  "/features",
  "/bots",
  ...catalog.map((b) => "/bots/" + b.id),
  "/demo",
  "/download",
  "/changelog",
  "/docs",
  "/faq",
  "/privacy",
];
for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test(`direct navigation, both themes at ${width}px`, async ({ page }) => {
    if (!process.env.SITE_URL) {
      await page.route("/_vercel/insights/script.js", (route) =>
        route.fulfill({ contentType: "application/javascript", body: "" }),
      );
    }
    const failures: string[] = [];
    page.on("pageerror", (e) => failures.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) failures.push(r.url());
    });
    await page.setViewportSize({ width, height: width < 700 ? 812 : 1000 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            return img.decode();
          }),
        );
      });
      const usesGitHub = ["/bots/website-updater", "/bots/code-demo-builder", "/docs"].includes(route);
      await expect(page.locator("body")).not.toContainText(usesGitHub ? /grokbot|pricing/i : /github|grokbot|pricing/i);
      await expect(page.locator('[href*="github"], [content*="github"],dialog')).toHaveCount(0);
      for (const mode of ["dark", "light"]) {
        await expect(page.locator("html")).toHaveClass(mode === "dark" ? "dark" : "");
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (process.env.SHOTS && [375, 1440].includes(width)) {
          const name = (route.slice(1) || "home").replaceAll("/", "-");
          await page.screenshot({
            path: path.join(process.env.SHOTS, `${name}-${width}-${mode}.png`),
            fullPage: true,
            animations: "disabled",
          });
        }
        await page.locator(".mode").click();
      }
    }
    expect(failures).toEqual([]);
  });
}
test("navigation, mobile menu, theme persistence and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.locator(".eyes")).toHaveCSS("animation-name", "none");
  await page.locator(".mode").click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass("");
  await page.locator("#menu").press("Enter");
  await page.locator("nav").getByText("Docs").click();
  await expect(page.getByRole("heading", { name: "Ask the crew." })).toBeVisible();
  await expect(page.locator(".docs-sections section")).toHaveCount(topics.length + 1);
  await page.locator('footer a[href="/privacy"]').click();
  await expect(page.locator("#contact")).toContainText("vernondustin047@gmail.com");
  await page.goBack();
  await expect(page).toHaveURL(/\/docs$/);
});
test("all sample branches work offline without a model", async ({ page, context }) => {
  const requests: string[] = [];
  await page.goto("/demo");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".picker button")).toHaveCount(examples.length);
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())));
  page.on("request", (r) => {
    requests.push(r.url());
  });
  await context.setOffline(true);
  for (const sample of examples) {
    await page.locator(".picker").getByText(sample.name).click();
    for (const choice of sample.choices) {
      await page.getByText(sample.prompt, { exact: true }).click();
      await page.getByText(choice.question, { exact: true }).click();
      await expect(page.locator(".bubble").last()).toHaveText(choice.reply);
      await page.getByRole("button", { name: /Restart/ }).click();
    }
  }
  expect(requests).toEqual([]);
});
test("real screenshots, captioned video, and platform choices", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Sprocket" }).click();
  await expect(page.locator(".screen img")).toHaveAttribute("src", /sprocket/);
  await page.locator("video").evaluate(async (video: HTMLVideoElement) => {
    video.muted = true;
    await video.play();
  });
  await expect
    .poll(() => page.locator("video").evaluate((v: HTMLVideoElement) => v.textTracks[0].cues?.length))
    .toBeGreaterThan(0);
  for (const platform of ["Linux x86_64", "Win32"]) {
    await page.addInitScript(
      (s) => Object.defineProperty(navigator, "platform", { value: s, configurable: true }),
      platform,
    );
    await page.goto("/download");
    await expect(page.locator(".pack h2").first()).toContainText(platform === "Win32" ? "Windows" : "Debian");
    await expect(page.locator(".prose > .package")).toHaveCount(4);
  }
});
test("catalog search, filters and spotlight independence", async ({ page }) => {
  await page.goto("/bots");
  await expect(page.locator(".tile")).toHaveCount(catalog.length);
  const search = page.getByRole("searchbox");
  await search.fill("no matches at all");
  await page.getByText("Clear filters").click();
  await page.locator(".categories").getByText(catalog[0].category).click();
  await search.fill(catalog[0].name);
  await expect(page.locator(".tile")).toHaveCount(1);
  if (featuredIds.length > 1) {
    await page.locator(".next").click();
    await expect(page.locator(".spotlight h2 a")).toHaveAttribute("href", "/bots/" + featuredIds[1]);
    await expect(search).toHaveValue(catalog[0].name);
    await expect(page.locator(".tile")).toHaveCount(1);
    await page.locator(".prev").click();
  } else await expect(page.locator(".turn")).toHaveCount(0);
});
test("original listing names find the adaptation and its setup before Add bot", async ({ page }) => {
  const listings = [
    ["Email Inbox Manager", "email-inbox-manager", /Gmail.*paste an email/],
    ["NYC Parent", "tradbot", /Paste your plans.*Google Calendar.*optional/],
    ["The Morning Newspaper", "morning-briefing", /Gmail.*Google Calendar.*paste/],
    ["Your 2027 Jumpstart Bot", "year-ahead-planner", /pasted notes.*Google Sheets/],
    ["Year Wrapped", "year-in-review", /photos.*Google Slides/],
    ["Chief Health Officer", "daily-workout-coach", /paste.*can’t sync/],
    ["Flora: Plant Care Log", "houseplant-care", /plant name or photo/],
    ["Pfp Bot", "avatar-maker", /No photo.*SVG file.*PNG/],
    ["Love", "date-and-gift-planner", /Gmail.*copy/],
    ["Deal Hunting", "best-price-finder", /postal code/],
    ["Credit Card Max", "card-rewards-helper", /Never share card numbers/],
    ["Webby", "website-updater", /GitHub.*pull requests.*paste/],
    ["Tech Demos", "code-demo-builder", /Node.js or Python.*GitHub is optional/],
    ["Import Bot", "ai-setup-importer", /export.*Review bot/],
    ["skippy", "sf-street-cleaning", /cross streets.*side/],
    ["dial bot", "ai-phone-caller", /paid Bland AI.*BLAND_API_KEY.*Vault/],
    ["Home robots", "home-robot-control", /Home Assistant.*same network.*HOME_ASSISTANT_TOKEN.*Vault/],
  ] as const;
  expect(Object.keys(cases).sort()).toEqual([...listings.map(([, id]) => id), "dr-eggbot"].sort());
  for (const [query, id, setup] of listings) {
    await page.goto("/bots");
    await page.getByRole("searchbox").fill(query);
    const result = page.locator(".tile .big");
    await expect(result).toHaveAttribute("href", "/bots/" + id);
    await result.click();
    await expect(page.locator(".spot:has(h1)")).toContainText(new RegExp(setup.source + ".*Add bot", "s"));
    await expect(page.locator("#credits")).toContainText(query);
  }
});
test("tool searches respect the category and cards flag prerequisites", async ({ page }) => {
  await page.goto("/bots");
  const search = page.getByRole("searchbox");
  const cards = page.locator(".tile");
  await search.fill("  gitHUB  ");
  await expect(cards.locator("h2")).toHaveText(["Website Updater", "Code Demo Builder"]);
  await page.locator(".categories").getByText("Build").click();
  await expect(cards.locator("h2")).toHaveText(["Code Demo Builder"]);
  await search.fill("Flora");
  await page.getByText("Clear filters").click();
  await search.fill("Vault");
  await expect(cards).toHaveText([/paid Bland AI/, /Home Assistant on the same network/]);
  await search.fill("Tradbot");
  await expect(cards.locator("h2")).toHaveText(["School and Family Organizer"]);
  await search.fill("Love ❤️");
  await expect(cards.locator("h2")).toHaveText(["Date and Gift Planner"]);
});
for (const bot of catalog) {
  for (const code of ["", "invalid", "0d335000-c296-4087-9c7e-c8f596de8cf0"]) {
    test(`launch ${bot.id} v${bot.version} from card and details with ${code || "no return"}`, async ({
      page,
      request,
    }) => {
      const session = await page.context().newCDPSession(page);
      await session.send("Page.enable");
      const launches: string[] = [];
      session.on("Page.frameRequestedNavigation", (e) => {
        if (e.url.startsWith("orbit-bot:")) launches.push(e.url);
      });
      const manifest = await (await request.get("/v1/bots/" + bot.id + ".json")).json();
      expect(manifest.id).toBe(bot.id);
      expect(manifest.version).toBe(bot.version);
      const url = `orbit-bot://install/${bot.id}/${bot.version}` + (code.length === 36 ? "?from=" + code : "");
      const start = "/bots" + (code ? "#from=" + code : "");
      const tile = page.locator(".tile", { has: page.locator(`a[href="/bots/${bot.id}"]`) });
      await page.goto(start);
      await expect(page).toHaveURL(/\/bots$/);
      await tile.locator(".big").click();
      await expect(page).toHaveURL(new RegExp("/bots/" + bot.id + "$"));
      expect(launches).toEqual([]);
      await page.getByRole("button", { name: `Add bot: ${bot.name}` }).click();
      await expect(page.getByRole("status")).toContainText("try again");
      await expect.poll(() => launches).toEqual([url]);

      await page.goto(start);
      await expect(page).toHaveURL(/\/bots$/);
      await tile.getByRole("button", { name: `Add bot: ${bot.name}` }).click();
      await expect(tile.getByRole("status")).toContainText("try again");
      await expect.poll(() => launches).toEqual([url, url]);
    });
  }
}
test("bots.json lists the published records in catalog order", async ({ request }) => {
  const files = await readdir("public/v1/bots");
  expect(files.sort()).toEqual(catalog.map((bot) => bot.id + ".json").sort());
  const res = await request.get("/v1/bots.json");
  expect(res.ok()).toBeTruthy();
  expect(res.headers()["content-type"]).toContain("application/json");
  const list = await res.json();
  expect(list.map((r: { id: string }) => r.id)).toEqual(catalog.map((b) => b.id));
  for (const record of list) {
    expect(record).toEqual(await (await request.get("/v1/bots/" + record.id + ".json")).json());
    for (const key of ["category", "summary", "tint"]) expect(record).not.toHaveProperty(key);
  }
});
test("details credit the original author and link their source", async ({ page }) => {
  for (const bot of catalog) {
    await page.goto("/bots/" + bot.id);
    const credit = page.locator("#credits");
    await expect(credit).toContainText(bot.source.author);
    if (bot.id === "dr-eggbot") await expect(credit.locator("a")).toHaveCount(0);
    else await expect(credit.getByRole("link", { name: bot.source.author })).toHaveAttribute("href", bot.source.url);
    if (bot.id === "tradbot") {
      await expect(credit.getByRole("link", { name: "NYC Parent by Dennison" })).toHaveAttribute(
        "href", "https://grok.com/marketplace/bots/nyc-parent",
      );
    }
  }
});
test("only published installers and checksums are linked", async ({ page, request }) => {
  await page.goto("/download");
  const links = page.locator(".package a[download]");
  if (!process.env.SAMPLE_RELEASE) {
    // The live feed decides which packages have a link, and whether there is a nightly.
    await expect(page.locator(".prose > .package")).toHaveCount(4);
    for (const link of await links.all()) await expect(link).toHaveAttribute("href", /^\/downloads\/\d/);
    return;
  }
  await expect(links).toHaveCount(5);
  await expect(page.locator(".nightly")).toContainText("built January 3, 2026");
  for (const link of await links.all()) {
    const href = (await link.getAttribute("href"))!;
    const res = await request.get(href);
    expect(res.ok()).toBeTruthy();
    const checksum = createHash("sha256")
      .update(await res.body())
      .digest("hex");
    await expect(link.locator("xpath=ancestor::article").locator("code")).toHaveText(checksum);
  }
  const nightly = (day: number) =>
    `/downloads/1.2.0-nightly.2026010${day}.1/Skydocked-Nightly_1.2.0-nightly.2026010${day}.1_x64-setup.exe`;
  await expect(page.locator(".nightly a[download]")).toHaveAttribute("href", nightly(3));
  // A page that someone opened yesterday still links to the nightly before.
  expect((await request.get(nightly(2))).ok()).toBeTruthy();
  expect((await request.get(nightly(1))).status()).toBe(404);
  expect((await request.get("/downloads/1.2.0/unknown.exe")).status()).toBe(404);
  await page.goto("/changelog");
  await expect(page.locator(".release")).toHaveCount(1);
  await expect(page.locator(".release")).toContainText("Sample change");
  await expect(page.locator(".release")).not.toContainText(/unreleased|private|#23/i);
});

test("the homepage links to documentation and keeps the video and sample chat", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("nav a").first()).toHaveAttribute("href", "/docs");
  await expect(page.getByRole("link", { name: /Browse bots/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "App walkthrough" })).toBeVisible();
  await page.locator(".replies button").click();
  await expect(page.locator(".replies button")).toHaveCount(2);
  await page.getByRole("link", { name: /Documentation/ }).click();
  await expect(page).toHaveURL(/\/docs$/);
});

for (const topic of topics) {
  test(`docs in ${topic.slug} fit every width and only link to pages that exist`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const targets = new Set<string>();
    const paths = [topic.slug, ...topic.articles.map(({ slug }) => `${topic.slug}/${slug}`)];
    for (const path of paths) {
      await page.goto("/docs/" + path);
      await expect(page.locator("h1")).toHaveCount(1);
      // Only the articles about connecting an app and about its events may name the service.
      const namesService = topic.slug === "apps" || path === "routines/start-from-an-event";
      await expect(page.locator("main")).not.toContainText(
        namesService ? /grokbot|pricing|agentd|orbit/i : /github|grokbot|pricing|agentd|orbit/i,
      );
      await expect(page.locator('[href*="github"]')).toHaveCount(0);
      for (const width of [320, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width);
      }
      for (const link of await page.locator("main a").all()) {
        const url = new URL((await link.getAttribute("href"))!, page.url());
        if (url.origin === new URL(page.url()).origin) targets.add(url.pathname + url.hash);
      }
    }
    for (const target of targets) {
      const [path, id] = target.split("#");
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), target).toBe(200);
      if (id) expect(await response.text(), target).toContain(`id="${id}"`);
    }
    expect(errors).toEqual([]);
  });
}
test("docs lead from the index to an article, the next article, its topic and back", async ({ page }) => {
  const [topic] = topics;
  await page.goto("/docs");
  const section = (name: string) => page.getByRole("region", { name });
  await expect(section("Common questions").getByRole("link")).toHaveCount(commonQuestions.length + 1);
  await section(topic.title).getByRole("link").first().click();
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveText(topic.articles[0].title);
  // The router keeps earlier pages in the document, hidden.
  await page.locator(".docs-next:visible").click();
  await expect(heading).toHaveText(topic.articles[1].title);
  await expect(page.locator(".docs-side [aria-current]:visible")).toHaveText(topic.articles[1].title);
  await expect(page.locator("#navigation [aria-current]")).toHaveText("Docs");
  await page.locator(".breadcrumb:visible").getByRole("link", { name: topic.title }).click();
  await expect(page).toHaveURL(new RegExp(`/docs/${topic.slug}$`));
  await expect(heading).toHaveText(topic.title);
  await expect(page.locator(".docs-list:visible a")).toHaveCount(topic.articles.length);
  await page.locator(".breadcrumb:visible").getByRole("link").click();
  await expect(page).toHaveURL(/\/docs$/);
});
for (const width of [375, 1280]) {
  test(`docs jump to a topic and show the search box first at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/docs");
    await expect(page.getByRole("searchbox")).toBeInViewport({ ratio: 1 });
    const topic = topics.find(({ slug }) => slug === "permissions")!;
    const menu = page.locator(".docs-menu summary");
    const phone = width < 700;
    if (phone) await menu.click();
    const link = page.locator(`a[href="#${topic.slug}"]:visible`);
    await link.click();
    await expect(page).toHaveURL(/#permissions$/);
    const heading = page.getByRole("heading", { name: topic.title, exact: true });
    await expect(heading).toBeInViewport({ ratio: 1 });
    await expect(heading).toBeFocused();
    if (phone) {
      await expect(link).toHaveCount(0);
      await expect(menu).toHaveText(`Jump to ${topic.title}`);
      await expect(menu).toBeInViewport({ ratio: 1 });
      await menu.click();
      await page.keyboard.press("Escape");
      await expect(link).toHaveCount(0);
      await expect(menu).toBeFocused();
    } else {
      await expect(link).toHaveAttribute("aria-current", "true");
      await expect(link).toBeInViewport({ ratio: 1 });
    }
    await page.getByRole("region", { name: topic.title }).getByRole("link").first().click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(topic.articles[0].title);
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ask the crew.");
    await expect(heading).toBeInViewport({ ratio: 1 });
  });
}
test("docs search ranks titles first, finds article text and opens with Enter", async ({ page }) => {
  await page.goto("/docs");
  const search = page.getByRole("searchbox");
  const results = page.locator(".docs-results a");
  await search.fill("slack");
  await expect(results.first()).toContainText("Connect Slack");
  await search.fill("git bash");
  await expect(results.first()).toHaveAttribute("href", "/docs/troubleshooting/command-doesnt-work");
  await search.fill("doesn't answer");
  await expect(results.first()).toContainText("My bot doesn’t answer");
  await search.fill("xoxb");
  await expect(results).toHaveCount(1);
  await expect(page.locator(".docs-count")).toHaveText("1 article");
  await search.fill("zzzz");
  await expect(page.locator(".docs-results")).toContainText("Nothing matches that");
  await search.press("Escape");
  await expect(search).toHaveValue("");
  await expect(page.locator(".docs-results")).toHaveCount(0);
  await search.fill("ollama");
  await page.getByRole("heading", { level: 1 }).click();
  await expect(results).toHaveCount(0);
  await search.press("Tab");
  await search.focus();
  await search.press("Enter");
  await expect(page).toHaveURL(/\/docs\/models\/use-ollama$/);
  // Every article has the same search. A focused result opens itself, not the first one.
  const again = page.locator(".docs-search:visible input");
  await again.fill("google");
  const second = page.locator(".docs-results a").nth(1);
  const target = await second.getAttribute("href");
  await again.press("Tab");
  await page.keyboard.press("Tab");
  await expect(second).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(target + "$"));
});
test("the sitemap lists every docs page and unknown ones are not found", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of [...topics.map(({ slug }) => slug), ...articles.map(({ path }) => path)])
    expect(sitemap).toContain(`/docs/${path}<`);
  for (const path of ["nothing", "models/nothing"]) {
    await page.goto("/docs/" + path);
    await expect(page.getByText(/not found|doesn’t exist|can’t find/i).first()).toBeVisible();
  }
});

for (const width of [375, 1280]) {
  test(`feature examples work offline at ${width}px`, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto("/features");
    await expect(page.locator("main h2")).toHaveText([
      "Personal bots",
      "Voice calls",
      "Local and hosted models",
      "Group chats",
      "Routines",
      "Connected apps",
      "Desktop compatibility",
    ]);
    await expect(page.locator("main")).not.toContainText(/eggbot|permissions|\bfiles\b/i);
    await expect(page.locator('main [href*="eggbot"], main [src*="eggbot"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Documentation" })).toHaveAttribute("href", "/docs");
    const chat = page.getByRole("group", { name: "Sample group chat" });
    const routine = page.getByRole("group", { name: "Sample routine" });
    await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
    await page.waitForLoadState("networkidle");
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await context.setOffline(true);
    await chat.getByRole("button", { name: /@Tally/ }).click();
    await expect(chat.getByRole("button", { pressed: true })).toContainText("@Tally");
    await expect(chat).toContainText("$85 for 50 posters");
    await chat.getByRole("button", { name: /@Quill/ }).press("Enter");
    await expect(chat).toContainText("Friday at noon");
    for (const [name, count] of [
      ["Mondays", 1],
      ["Every day", 7],
      ["Weekdays", 5],
    ] as const) {
      const button = routine.getByRole("button", { name });
      if (width === 375) await button.click();
      else await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(routine.locator("[data-active=true]")).toHaveCount(count);
    }
    expect(requests).toEqual([]);
  });
}

test("an older app can use the exact instructions from every catalog entry", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 375, height: 812 });
  for (const bot of catalog) {
    await page.goto("/bots");
    const tile = page.locator(".tile", { has: page.locator(`a[href="/bots/${bot.id}"]`) });
    await tile.getByRole("button", { name: `Add bot: ${bot.name}` }).click();
    await tile.getByRole("link", { name: "Set up manually" }).click();
    await expect(page).toHaveURL(new RegExp("/bots/" + bot.id + "#manual-setup$"));
    await expect(page.locator("#manual-setup")).toBeInViewport();
    await expect(page.getByLabel(bot.name + " instructions")).toHaveValue(bot.instructions);
    await page.getByRole("button", { name: "Copy instructions" }).click();
    await expect(page.getByText("Instructions copied.")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(bot.instructions);
  }
});

test("blocked clipboard access selects the instructions for manual copying", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await page.goto("/bots/researchy");
  await page.getByRole("button", { name: "Copy instructions" }).click();
  await expect(page.getByText(/Press Ctrl\+C/)).toBeVisible();
  const field = page.getByLabel("Research and Fact Check instructions");
  await expect(field).toBeFocused();
  expect(await field.evaluate((el: HTMLTextAreaElement) => el.value.slice(el.selectionStart, el.selectionEnd))).toBe(
    catalog.find((bot) => bot.id === "researchy")!.instructions,
  );
});

test("FAQ opens from the footer and answers expand with the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "FAQ" }).click();
  await expect(page).toHaveURL(/\/faq$/);
  await expect(page.getByRole("heading", { name: "FAQ" })).toBeVisible();
  const answers = page.locator("main details");
  await expect(answers).toHaveCount(7);
  await expect(page.locator("main details[open]")).toHaveCount(1);
  await expect(answers.first().getByRole("link", { name: "browser demo" })).toBeVisible();
  for (const answer of await answers.all()) {
    const question = answer.locator("summary");
    if (await answer.locator("p").isVisible()) await question.press("Enter");
    await expect(answer.locator("p")).toBeHidden();
    await question.press("Space");
    await expect(answer.locator("p")).toBeVisible();
  }
  await page.getByRole("link", { name: "Read the privacy policy" }).click();
  await expect(page).toHaveURL(/\/privacy$/);
});

test("sitemap pages have clean canonicals and matching structured data", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) {
    const response = await request.get(url.pathname + "?utm_source=test");
    expect(response.status(), url.pathname).toBe(200);
    const html = await response.text();
    const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    expect(canonicals.map((match) => new URL(match[1]).href), url.pathname).toEqual([url.href]);
    const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (url.pathname === "/") {
      const graph = JSON.parse(script![1])["@graph"];
      expect(graph.map((node: { "@type": string }) => node["@type"])).toEqual([
        "Organization", "WebSite", "SoftwareApplication",
      ]);
    } else if (/^\/(bots|docs)\//.test(url.pathname)) {
      const crumbs = JSON.parse(script![1]);
      expect(crumbs["@type"]).toBe("BreadcrumbList");
      expect(crumbs.itemListElement.at(-1).item).toBe(url.href);
    }
  }
});

test("platform guidance links to downloads and model setup", async ({ page }) => {
  await page.goto("/faq");
  await page.getByText("Which platforms are supported?").click();
  await page.getByRole("link", { name: "compare platform limits" }).click();
  await expect(page.locator("#compatibility")).toBeInViewport();
  await expect(page.getByRole("table")).toContainText("0.2.0");
  await page.getByRole("link", { name: "Check available downloads" }).click();
  await expect(page).toHaveURL(/\/download$/);
  await page.getByRole("link", { name: "Compare platform support" }).click();
  await page.getByRole("link", { name: "Ollama", exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/models\/use-ollama$/);
});

test("docs share the FAQ theme on the index, topics and articles", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/faq");
    for (const mode of ["dark", "light"]) {
      await expect(page.locator("html")).toHaveClass(mode === "dark" ? "dark" : "");
      const palette = await page.locator("html").evaluate((root) => {
        const style = getComputedStyle(root);
        return { paper: style.backgroundColor, ink: style.color };
      });
      for (const route of ["/docs", "/docs/models", "/docs/models/choose-a-model"]) {
        await page.goto(route);
        await expect(page.locator("html")).toHaveCSS("background-color", palette.paper);
        await expect(page.locator(".docs-sheet")).toHaveCSS("color", palette.ink);
        await expect(page.getByRole("searchbox")).toHaveCSS("color", palette.ink);
        if (process.env.SHOTS) {
          await page.screenshot({ path: path.join(process.env.SHOTS, route.slice(1).replaceAll("/", "-") + `-${width}-${mode}.png`) });
        }
      }
      await page.locator(".mode").click();
      await page.goto("/faq");
    }
  }
});
