# Progress

## Current phase
**V1 is live: https://janhavipatel25-builds.github.io/cleanr-nyc/ (tag `v1.0.0`). Waiting on Checkpoint 3 (Janhavi's phone).**
**Deadline: V1 live by the evening of 2026-10-15.** Full plan: [docs/plan.md](docs/plan.md).

## Plan steps
- [x] 1. Data foundations (backend)
- [x] 2. The tonight model + contract
- [x] 3. Frontend foundations
- [x] 4. Port the prototype
- [x] 5. Ship

## Done
- 2026-10-14: Created the GitHub repo with `main` and `develop` branches.
- 2026-10-14: Added `cleanr-prototype.html` (approved prototype, mock data) to the repo root.
- 2026-10-14: Created the starter template (CLAUDE.md, progress, README, .gitignore, docs, frontend/backend READMEs).
- 2026-10-14: Checked the NYISO CSV feeds. There's no separate Solar category.
- 2026-10-15: Locked the open decisions (see `docs/decisions.md`). Wrote plan v1.
- 2026-10-15: Installed the Superpowers plugin (v6.4.1). Rewrote the plan as v2: 5 steps × ≤5 substeps, with an architecture review.
- 2026-10-15: **Step 1 done.** Python backend: fetch NYISO (daily + zip + DST), hourly mix, eGRID intensity,
  forecast, labels, 21-night backtest. 41 tests pass. Forecast `load` (option a) wins: 9.5 g/kWh average error.
- 2026-10-15: **Step 2 done.** `docs/tonight.schema.json` contract, `tonight.py` model, `python -m cleanr` command
  (checks before writing, never overwrites a good file with a bad one). First real run: tonight's calmest hour 3 AM. 73 tests pass.
- 2026-10-15: Checkpoint 1 approved ("looks good").
- 2026-10-15: **Step 3 done.** Vite + React 19 + Tailwind 4 app with the prototype's tokens and fonts; loads `tonight.json`;
  clock logic (Live, best hour, calm stretch, stale) in New York time; 28 frontend tests; works at 320–390px.
- 2026-10-15: **Step 4 done.** Ported the prototype: skyline + scrubber, both lenses, info tooltip, .ics calendar,
  share sheet with 1080×1920 Stories image. Fixed: moon/tag overlap, reduced motion, desktop tooltip, 320px layout.
  43 frontend tests + 35/35 click-through checks.
- 2026-10-15: Step 5 prep: CI + hourly deploy workflows, README with screenshots, fresh-clone dress rehearsal.
  Final review by a fresh reviewer: 0 critical, 3 important (+3 re-graded) → all fixed test-first.
  Now: 73 backend tests, 55 frontend tests, 42/42 click-through checks.
- 2026-10-15: **Step 5 done. V1 released.** Pushed `develop`, turned on GitHub Pages, CI green, release PR #2 merged
  by Janhavi, Deploy green, live site verified, tagged `v1.0.0`.
- 2026-10-25: Thinner gradient scrubber (PR #3). V1 polish (PR #5): removed a stray README line, added the MIT
  `LICENSE`, added a social link preview (`og-image.png` + Open Graph and Twitter tags). Release PR #6 merged,
  Deploy green, live og tags and image checked.
- 2026-10-27: Created the GitHub Release for `v1.0.0` on the existing Oct 15 tag (nothing moved).

- 2026-11-03: Hardening PR (`chore/hardening`): exit code 3 for unexpected pipeline errors, folded `.ics` lines,
  Dependabot, daily Actions cache key, off-peak window now comes from `tonight.json` (`offpeak`, in the contract).
  77 backend + 62 frontend tests pass. Click-through check (`ui-check.mjs`) was not run this time.
- 2026-11-04: Hardening PR 2 (`chore/hardening-2`): yesterday's NYISO file is no longer cached too early, the contract
  cross-checks night/hours/times, CI cancels stale runs and has timeouts, PR template, removed unused `nyParts`.
  80 backend + 61 frontend tests pass.

## Next up
**Next time (Janhavi's notes, 2026-12-14): visual refinements**
- Refine the share card and its design.
- Refine some visuals on the main screen, including the add-to-calendar flow.
- Add to calendar should send the user straight to Google Calendar, not save a file.
- Other small UI tweaks (to be listed).

**Also open**
0. After release: check that the data now refreshes more often (Actions tab).
1. Checkpoint 3: Janhavi opens the live URL on her phone.
2. Dependabot update PRs are open: review and merge the safe ones.
3. Fast follows (see "Deferred" below).

## Deferred (minor review findings, for after V1)
- **Every ~50 days:** push a commit or re-enable "Deploy" in Actions (GitHub pauses schedules after 60 quiet days).

## Open questions
- None right now.

## Session log
- **2026-12-14**
  - Old data no longer leaves the card empty: it shows an estimated time, labelled, with no calendar or share.
  - Set up an hourly timer on cron-job.org that starts Deploy. First run succeeded. It uses a GitHub token (`cleanr-timer`, renew before it expires).
  - Share sheet button now says "Save". All released to the live site.
- **2026-12-10**
  - Data was stale: GitHub ran the hourly Deploy only every 10–14 hours. Ran it by hand, then asked for 4 runs an hour (best effort).
  - Fixed: a picked hour now stays on the same time when a new night loads. 62 frontend tests, 42/42 click-through checks.
  - New README screenshots and link preview image with the gradient scrubber. Design spec updated.
  - Janhavi asked Claude to run the remaining commits and push.
- **2026-10-14**
  - Read the kickoff brief and the prototype.
  - Created the project template (docs + empty skeleton).
  - Verified the NYISO feed URLs, columns and fuel categories.
  - Deadline set: V1 live by the evening of 2026-10-15. Committing straight to `develop` for this sprint.
- **2026-10-15**
  - Locked decisions: forecast (a), EPA eGRID, relative labels, Solar parked, fossil under Gas, wall is a fast follow.
  - Installed Superpowers. Architecture review → plan v2: the app owns clock-based logic, NYC time everywhere,
    a JSON Schema contract, one city config, and a backtest of two forecast versions.
  - Added the step-report format (what we did · example · analogy · what's next) to `CLAUDE.md`.
  - Built step 1 test-first. Found and fixed a daylight-saving bug (the night was 1 hour short).
  - Backtest over 21 nights picked option (a), Janhavi's original choice.
  - Built step 2 test-first. First live run of the pipeline on real NYISO data.
  - Built step 3 test-first. Checked the real app at phone width with a screenshot script.
  - Built step 4. A click-through script found 3 real bugs (desktop tooltip, desktop Stories, 320px overflow); all fixed.
  - Step 5: final review found an honesty slip after ~4 AM ("tonight's calmest" for a Busy hour), a focus bug,
    and the 60-day schedule pause. All fixed and covered by tests.
  - Released: Janhavi merged PR #2 on GitHub. The site is live and refreshes every hour.
- **2026-11-03**
  - Made `chore/hardening` off `develop`. Five small changes, one commit each, checked before every push.
  - Janhavi asked Claude to commit, push and merge this time (PRs into `develop`, then `develop` → `main`).
- **2026-11-04**
  - Made `chore/hardening-2` off `develop`. Five more small changes, one commit each. Janhavi again asked Claude to commit, push and merge.
- **2026-10-25 to 2026-10-27**
  - Made `chore/v1-polish` from an up-to-date `develop`: README fix, MIT license, social preview. 55 frontend tests pass.
  - Opened PR #5 (into `develop`) and release PR #6 (`develop` → `main`). Janhavi merged both.
  - Checked the live site: all 13 og/twitter tags and `og-image.png` (200) are served.
  - `v1.0.0` already existed (Oct 15), so no tag was moved. Added a Release on it. Today's polish is on `main`, after the tag.
  - Janhavi asked Claude to make the commits this time (normally Janhavi commits). Pushes were still approved first.
