---
name: verify
description: Verify Skydocked’s public Next.js website and bot manifests with Playwright. Use for browser changes, release checks, and reproducing user journeys with trace evidence.
---

# Verify Skydocked

Read the [feature map](features/README.md) and select the affected journeys. Run from the repository root in Bash on Node 24+. Use a dedicated checkout. Builds share .next and npm ci replaces node_modules.

## Launch

On a fresh checkout run the following. Skip dependency installation if already current. Rebuild after source changes. The catalog and scripted replies ship with the site. No login, database, model or desktop app is required. Release pages may fetch public manifests.

```bash
unset SITE_URL SAMPLE_RELEASE SHOTS SKYDOCKED_RELEASES_BASE_URL
npm ci && npx playwright install chromium && npm run build
```

Stop on failure. Each invocation below uses playwright.config.ts to run `npm run start -- --hostname 127.0.0.1 --port 3220`, wait for the homepage, then stop the server on exit. Keep port 3220 free. Serialize runs even across checkouts. Never point SITE_URL at a shared session.

## Doctor

Include the read-only catalog test first in each focused run. It checks the JSON response, order, and every published manifest against this checkout. Require a pass before accepting browser results. For diagnosis alone use `journey='bots[.]json lists'` in the command below. A port conflict means stop and identify the owner.

## Drive

Set journey from one map entry. This example exercises the homepage. Keep the same shell as Launch.

```bash
journey='the homepage links'
proof=$(mktemp -d "$HOME/skydocked-proof.XXXXXXXX") || exit 1
echo "$proof"
set -o pipefail
npm run test:e2e -- --grep "bots[.]json lists|$journey" --workers=1 --max-failures=1 \
  --trace=on --reporter=list --output="$proof/run" 2>&1 | tee "$proof/run.log"
```

Check the named tests actually ran. The doctor alone can pass with a misspelled filter. For tests declared before the doctor in tests/site.spec.ts, run the doctor alone first. For additional paths, add focused Playwright cases alongside that spec using the map handles and include their titles in journey.

## Evidence

Keep the printed directory and report test names, entry points, failures and untested paths. Inspect each browser trace with `npx playwright show-trace "$proof"/run/site-the-homepage-*/trace.zip` for the example, substituting the actual archive for other cases. Check action snapshots, visible results and network traffic. For full-page images set `export SHOTS="$proof/shots"` after creating proof and use the direct navigation tests at 375 and 1440px.

Drive visible controls. Verify side effects separately through reload, clipboard reads, protocol events or downloaded bytes. Avoid internal setters and test-only endpoints. Substitute only existing external boundaries. For offline or simulated runs inspect requests and resulting state before claiming what was skipped.

## Cleanup

Let Playwright finish or interrupt it once with Ctrl-C, including on failure. It owns the server and disposable browser contexts. Check `ss -ltn 'sport = :3220'` for no listener. If interrupted, verify ownership before stopping only a leftover PID from this run. Unset SHOTS. Keep build dependencies for reuse and preserve proof outside the checkout. Confirm `find "$proof/run" -name trace.zip -size +0c` and inspect run.log after shutdown. Always allocate a new proof directory on retry.
