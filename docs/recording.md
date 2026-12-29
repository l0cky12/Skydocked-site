# Workflow recording

`public/media/workflow.webm` is a screen recording of the real Skydocked desktop front end, running in its built-in sample mode. It shows one workflow: reviewing a tool approval, then finding the decision in the activity log.

## What the video shows

Sprocket is a sample coding agent. The approval card and every name in the clip come from the app's own sample data (`app/src/core/sample.ts`). No account, model, network call or shell command is involved.

1. Sprocket asks "Allow Sprocket to open a pull request?" and the card says it asks every time.
2. The pointer opens **Details** (3 files changed, 41 additions, 6 deletions).
3. The pointer clicks **Deny**. The card becomes a "Denied" receipt and the app adds a sample reply.
4. The pointer opens the **Activity log** in the right panel and filters to **Approvals**. Two denied requests are listed.

## Files

| File | What it is |
| --- | --- |
| `public/media/workflow.webm` | VP9, 1280×720, 25 fps, about 19 s, no audio, about 1 MB |
| `public/media/workflow.vtt` | English captions, 7 cues (WebVTT) |
| `public/media/workflow.webp` | 1280×720 poster: the approval card before any click |

Use the VTT as a text track (`<track kind="captions" srclang="en" label="English" src="/media/workflow.vtt" default>`) so viewers can turn captions off. The captions are not burned into the video.

## Source

- App: the `app/` front end of the Skydocked desktop repo at commit `2c80eb4daf322d90824c33a1334ea4065b22ba48`, built unmodified from `git archive` into a scratch folder. The build output was byte-identical to that repo's own `app/dist/index.html`.
- URL used: `index.html?demo&theme=dark&bot=sprocket`. `demo` loads the sample world and the app states "Simulated conversation. No model is connected."
- Browser: Playwright 1.66.1, headless Chromium with the sandbox on (`chromiumSandbox: true`).

The script adds a small pointer circle because Playwright does not paint a cursor. It follows the real mouse events. The published recording and poster replace the old profile initials with the Curl button from the updated desktop app. The screen tour uses the same replacement in its four wide screenshots.

## Reproduce

```sh
S=/path/to/skydocked-desktop            # checkout at the commit above
D=~/.cache/skydocked-demo; mkdir -p $D/src $D/work/raw
git -C $S archive 2c80eb4daf322d90824c33a1334ea4065b22ba48 app | tar -x -C $D/src
cd $D/src/app && npm ci && npm run build      # writes dist/index.html
cd $D/work                                    # save record.mjs below here; `npm i playwright` or link node_modules
env -u DISPLAY node record.mjs $D/src/app/dist/index.html $PWD/raw
ffmpeg -y -ss 0.3 -t 19.0 -i raw/*.webm -an -c:v libvpx-vp9 -b:v 0 -crf 36 \
  -pix_fmt yuv420p -row-mt 1 -deadline good -cpu-used 1 -g 50 -r 25 workflow.webm
ffmpeg -y -ss 1.5 -i workflow.webm -frames:v 1 -c:v libwebp -quality 85 workflow.webp
```

When recording the older build above, cover the initials with the current dark account button at x=16, y=670 (32×32 px). Include an 8 px margin of the sidebar on each side in the crop to hide compression artifacts. Use this 48×48 px crop as `badge.png`, then regenerate the poster from the branded clip.

```sh
ffmpeg -i workflow.webm -i badge.png -filter_complex '[0:v][1:v]overlay=8:662,format=yuv420p' \
  -an -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -deadline good -cpu-used 2 -g 50 -r 25 branded.webm
```

Captions are timed by hand against the frames. If you change a wait in the script, re-check the cue times in `workflow.vtt`: pull frames with `ffmpeg -ss <t> -i workflow.webm -frames:v 1 f.png`.

### `record.mjs`

```js
// Records a real workflow in the built Skydocked desktop front end (sample mode).
// usage: node record.mjs <path/to/app/dist/index.html> <outdir>
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";

const [page_, out] = process.argv.slice(2);
const browser = await chromium.launch({ chromiumSandbox: true });
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  recordVideo: { dir: out, size: { width: 1280, height: 720 } },
});
const t0 = Date.now();
const page = await ctx.newPage();
page.setDefaultTimeout(5000);
const marks = {};
const mark = (k) => (marks[k] = (Date.now() - t0) / 1000);

// Pointer overlay only: Playwright does not paint a cursor, so viewers could not follow the clicks.
await page.addInitScript(() => {
  addEventListener("DOMContentLoaded", () => {
    const dot = document.createElement("div");
    dot.style.cssText =
      "position:fixed;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;" +
      "background:rgba(255,255,255,.35);border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.6);" +
      "pointer-events:none;z-index:2147483647;transition:transform .12s,background .12s;display:none";
    document.documentElement.append(dot);
    addEventListener("mousemove", (e) => {
      dot.style.display = "block";
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    }, true);
    addEventListener("mousedown", () => { dot.style.transform = "scale(.7)"; dot.style.background = "rgba(255,255,255,.8)"; }, true);
    addEventListener("mouseup", () => { dot.style.transform = ""; dot.style.background = "rgba(255,255,255,.35)"; }, true);
  });
});

await page.goto(pathToFileURL(page_) + "?demo&theme=dark&bot=sprocket");
await page.waitForSelector("#composer-input");
await page.evaluate(() => document.fonts.ready);
await page.mouse.move(640, 650);

const go = async (sel, steps = 28) => {
  const box = await page.locator(sel).first().boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps });
};
const click = async (sel) => { await go(sel); await page.waitForTimeout(350); await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up(); };

await page.waitForTimeout(2600);
mark("approval-visible");
await click('[data-action="toggle-details-text"]');
mark("details");
await page.waitForTimeout(2400);
await go('[data-action="approval-deny"]:visible');
mark("hover-deny");
await page.waitForTimeout(900);
await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up();
mark("denied");
await page.getByText("Understood, I won't do that").first().waitFor();
await page.waitForTimeout(1200);
mark("reply");
await click('[data-action="toggle-activity"]');
mark("activity");
await page.waitForTimeout(700);
await page.locator('[data-action="toggle-activity"]').evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "start" }));
await page.waitForTimeout(1500);
mark("log-open");
await click('.chip:has-text("Approvals"), button:has-text("Approvals")');
mark("filter");
await page.waitForTimeout(1500);
await go('.log-entry[data-entry=approval]');
mark("entry");
await page.waitForTimeout(2600);
mark("end");
await ctx.close();
await browser.close();
writeFileSync(out + "/marks.json", JSON.stringify(marks, null, 1));
console.log(marks);
```

## Verify

```sh
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate -show_entries format=duration,size -of default=nw=1 public/media/workflow.webm
```

Expect `vp9`, 1280×720, 25 fps, about 19 s and 1 MB.
