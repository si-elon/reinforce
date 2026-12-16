# loop_census.md — the eight loops, traced (P1 / §4)

Classification per loop: `CLOSED` / `PARTIAL` / `MISSING` / `BROKEN` / `UNDESIGNED`.
Evidence paths are from this worktree at commit `41876a5`. Live-DB facts from the read-only /tmp copy (findings.md §4).

## The loop table

| # | Loop | Verdict | Severity |
|---|---|---|---|
| L1 | Daily execution | **PARTIAL** | major |
| L2 | Error → tribunal → cleared | **MISSING** (2.0 mistake feed is a partial ancestor with no closure) | blocker |
| L3 | Gate → score → contingency → swaps | **MISSING** (score entry itself has no UI at all) | blocker |
| L4 | Volume ledger → rebalance | **MISSING** | major |
| L5 | Vocabulary SRS | **PARTIAL** | major |
| L6 | IELTS byproduct | **PARTIAL** (missions dead-ended in UI) | major |
| L7 | Verdict → cycle decision | **UNDESIGNED** (no mechanism in code; 2.1 plan named it) | major |
| L8 | Baseline capture → recalibration | **MISSING** (columns + trigger exist; no mechanism) | blocker |

No loop is CLOSED. The system's only fully closing cycle is the task-checklist micro-loop inside L1 (see below).

### L1 — Daily execution

- **Designed cycle:** open app → one next action → timed block → done → next block queues.
- **Entry:** `/` Overview (src/entry.ts:23; src/pages/Overview.ts:8-92) and `/plan` + `/plan/day/:n` (src/pages/plan/Plan.ts:14-75). Next-action card rendered from `bootstrap.nextAction` (Overview.ts:32).
- **API + domain:** `GET /api/bootstrap`, `/api/plan`, `/api/plan/day/:n`, `/api/plan/next` (server/routes.ts:26-39); `plan.nextAction` (server/domain/plan.ts:75-108); `POST /api/tasks/:id` toggle (routes.ts:196-203).
- **Tables:** days, tasks, app_state (read); tasks.completed/completed_at (write).
- **Closure criterion (designed):** all active tasks for the day complete → `nextAction` returns `kind:'complete'` (plan.ts:107).
- **What actually closes:** the task checkbox. Toggle → SQLite → toast → rf-refresh (Plan.ts:78-89, tested test.ts:167-170). That micro-loop closes and is tested.
- **What does not:** "timed block" — no block timer, no block_runs writes (zero), no capacity model (daily_minutes_target unread). "Next block queues" — the queue is a static per-day task list; nothing re-sequences. And `nextAction` has two branches that route into the void: tribunal → `/review/errors` (plan.ts:99, no such client route → 404), baseline gate → `/mocks` (redirects to a read-only page with no entry form).
- **Symptom:** "The app tells me what's on the calendar and ticks boxes, but it never times, schedules, or gates anything; if it ever thinks there's error work it sends me to a 404."
- **Verdict: PARTIAL** (checklist yes; engine no). **major.**

### L2 — Error loop

- **Designed cycle (2.1):** miss → classification → capture → re-quiz ladder → tribunal → exit rule → cleared. Backed by error_events + tribunal_items (migrations.ts:208-219) and read by nextAction's tribunal branch (plan.ts:82, 98-100).
- **Entry (shipped ancestor):** `/revision/mistakes` (entry.ts:40; Revision.ts:124-157) fed by `GET /api/practice/mistakes` (practice.ts:74-101).
- **API + domain:** mistakesFeed only. No classification endpoint, no cause/correction capture, no tribunal ladder, no exit rule. `POST /api/practice/sessions` with `questionIds` gives a re-quiz (Revision.ts:134-141) but records nothing about it.
- **Tables:** attempts (read); error_events, tribunal_items (**zero writers anywhere** — grep-verified; only backup import/reset touch them).
- **Closure criterion (designed):** "Close only after 2 clean hard solves on 2 rungs" (plan.ts:99 successCriteria text). No code implements or records this.
- **Structural flaw in the shipped ancestor:** mistakesFeed is derived from wrong/low-confidence attempts — an attempt history, not a queue. Correcting a mistake does not remove the old wrong attempt, so **the feed never drains**; "cleared" is not representable.
- **Symptom:** "My mistakes pile up in a list forever; re-quizzing them changes nothing; nothing tells me why I got them wrong or when I've truly fixed them."
- **Verdict: MISSING** (the designed loop has no implementation; the ancestor has no closure semantics). **blocker** — for a 1590 target, error correction is the core mechanism.

### L3 — Gate loop

- **Designed cycle (2.1):** checkpoint mock → score entry → band compare → contingency pick → content swaps. Backed by gate_runs (migrations.ts:220-224), read by nextAction's gate branch for days {8,15,18} + day-1 baseline (plan.ts:84-97).
- **Entry (shipped):** `/analytics/mocks` MocksPage (Analytics.ts:56-80) — read-only table of mock_tests; `POST /api/mock` exists server-side (routes.ts:162-167; resources.ts:4-12).
- **Finding F-mock-entry:** **no client code calls `POST /api/mock`** (grep-verified). The learner cannot record Bluebook scores through the UI. The one shipped input of this loop has no front door.
- **Tables:** mock_tests (2 rows, unscored, live DB); gate_runs (**zero writers**). No band comparison, no contingency selection, no content-swap mechanism exists.
- **Closure criterion (designed):** gate recorded for the day → nextAction stops blocking. Unreachable: nothing writes gate_runs, and the day-1 branch points at `/mocks` (legacy redirect to the read-only page).
- **Extra inconsistency:** gateDays = {8,15,18} (plan.ts:84) but day 18 carries no mock in DAY_PLAN (data/plan.ts:32) — the engine gates on a day the calendar doesn't support.
- **Symptom:** "I take the official practice test and the app has nowhere to put the score; the app never adjusts anything after a checkpoint."
- **Verdict: MISSING**. **blocker** — checkpoints are the campaign's only ground-truth feedback and they currently dead-end.

### L4 — Volume loop

- **Designed cycle (2.1):** set done → count/difficulty/accuracy logged → quota ledger → tomorrow rebalanced. Backed by daily_logs, external_practice_logs, block_runs (migrations.ts:225-239) and tasks.quota_json/planned_items columns (migrations.ts:187-189).
- **Entry:** none — no UI, no endpoint writes any of these tables (grep-verified zero writers outside backup/reset).
- **Tables:** all three **empty and writer-less**; `tasks.planned_items` is read once (plan.ts:105) but never seeded with values.
- **Closure criterion:** none exists.
- **Consequence:** external practice (College Board Question Bank, Bluebook, Khan) is invisible to the system; in-app supply (67 questions, 9 Hard) cannot be balanced against the mission; F5 (supply insufficiency) is undetectable by design.
- **Symptom:** "Whatever I do outside the app, the app doesn't know; whatever I do inside, it doesn't count; nothing rebalances."
- **Verdict: MISSING**. **major.**

### L5 — Vocabulary loop

- **Designed cycle:** new words + reviews → SRS → recall in questions → uncertain flagged back.
- **Entry:** `/revision/vocabulary` (entry.ts:39; Revision.ts:49-97) — deck, filters, FTS search, flashcards; daily vocabulary task per day (packs.ts:104).
- **API + domain:** `GET /api/revision/vocabulary`, `POST /api/vocabulary/review` → `revision.reviewVocab` (revision.ts:62-80) with SRS v2 math (src/shared/srs.ts:10-29, unit-tested test.ts:42-62).
- **Tables:** vocabulary (380, all `new` live), vocabulary_reviews (0 live; ease_after written, never read), vocabulary_fts.
- **What closes:** rate → next_review rescheduled → due again → mistake library picks up `uncertain`/`missed` words (practice.ts:88). The SRS mechanic closes and is tested (test.ts:254-271).
- **What doesn't:** "recall in questions" — no question is linked to any vocabulary item; questions never test the 380 words. And the quota itself (20 new/day × 19 = 380 words inside an 8h day that also carries 2 lessons + practice + IELTS missions) is an unexamined assumption: exposure ≠ mastery, as the task copy itself admits (packs.ts:104).
- **Symptom:** "I memorize a deck that the practice questions never draw from, and the daily word quota eats an hour of an 8-hour day."
- **Verdict: PARTIAL** (SRS closes; the question-linkage half of the designed cycle does not exist). **major.**

### L6 — Byproduct (IELTS)

- **Designed cycle:** SAT block → byproduct credit → dedicated dose → ledger shows coverage.
- **Entry:** `/ielts*` routes (entry.ts:31-35); 17 fixed missions seeded as tasks on days 2–19 (data/ielts.ts:100-118; packs.ts:134-157).
- **API + domain:** `GET /api/ielts/overview|progress|statics`, assessments CRUD (routes.ts:131-159; domain/ielts.ts). Server validation is solid (half-band steps, component rules, essay/audio rejection — tested test.ts:314-339).
- **Tables:** ielts_assessments* (0 rows live); missions live as tasks rows (completable).
- **What closes:** a mission task can be checked off on the Plan page. That's it.
- **What's broken (verified by reading, findings.md §6):** every mission page dead-ends ("No mission on this day" — param format mismatch, Ielts.ts:68); module pages show no actions (wrong filter field, Ielts.ts:51) and no lessons on 3 of 5 modules (id mismatch, Ielts.ts:50); the assessment form can record one band only, so **the day-12 full mock cannot be recorded via UI** (Ielts.ts:110-139 vs ielts.ts:40-41), and editing any assessment wipes its other component scores (ielts.ts:99-102).
- **"Byproduct credit":** the SAT→IELTS skill crosswalk exists as static content (64 actions with reuse/extend/new decisions, data/ielts.ts:18-98) but no mechanism credits SAT work toward IELTS coverage, and no coverage ledger exists.
- **Symptom:** "The IELTS side is a brochure: missions I can't open, lessons that don't show, and no way to enter my full-mock results."
- **Verdict: PARTIAL** (tasks completable; everything else broken or absent). **major.**

### L7 — Verdict loop

- **Designed cycle:** checkpoints + day 19 → trajectory + clear rate + bands → verdict → cycle decision.
- **In code:** nothing. No trajectory model beyond raw analytics (accuracy trend, mocks table), no verdict generation, no cycle-decision surface. The 2.1 plan package named a verdict concept (P3 reviews it on its own terms).
- **Tables:** none dedicated. mock_tests/gate_runs would feed it; both are empty/writer-less.
- **Closure criterion:** none.
- **Symptom:** "The campaign ends on day 19 with no answer to 'did it work, and what next?'"
- **Verdict: UNDESIGNED** (named in planning, never designed into a mechanism). **major** — it is the system's only closure surface; without it the campaign is an open-ended grind.

### L8 — Baseline

- **Designed cycle:** day-1 mock → baseline captured → quotas/bands derived → editable recalibration.
- **In code:** `campaign.baseline_*` columns exist (migrations.ts:178-182); nextAction has a day-1 gate branch when baseline is missing (plan.ts:83-96) routing to `/mocks`; `recordMock` accepts only mock ids 1|2 (resources.ts:5) — there is no baseline slot, no capture form, no quota derivation, no recalibration flow. Live DB: baseline NULL.
- **Tables:** campaign (baseline columns, zero writers).
- **Closure criterion:** `baseline_total > 0` (plan.ts:83) — unreachable through any UI path.
- **Symptom:** "The app knows it should have a baseline and says so on day 1, then offers nowhere to enter one; every quota stays a guess forever."
- **Verdict: MISSING**. **blocker** — F1 (calibration wrong) is unmitigatable without it; the 1590 plan is currently built on an unmeasured learner.

## Sweeps

### Dead-data sweep (written-never-read / read-never-written)

Full list in findings.md §6. Headlines: 21 dead/default-only columns; 7 dead tables (all v5 engine tables); `skill_state` dead in both directions; `ease_after` written-never-read; `last_anchor` always-null; `capacity_scenario`/`daily_minutes_target`/`deadline_verified` zero readers.

### Dead-route sweep (API without UI caller / UI call without handler)

- API without caller: `GET /api/plan/next`, `GET /api/counters`, `GET /api/analytics` (legacy), `GET /api/vocabulary` (legacy), `GET /api/topic/:id` (legacy alias) — all kept alive by the test suite only.
- **`POST /api/mock`: zero UI callers (F-mock-entry).**
- UI call without handler: stray `apiPost("/api/settings", {method:"PATCH"})` (Data.ts:142) → 405, swallowed.
- Route to nowhere: `/review/errors` (plan.ts:99) → client 404.
- Legacy deep-link layer (`/math/...`, `/reading/...`, `/vocabulary/day-...`, `/mocks/day-...`, `/desmos/...`, `/task/:id`) works via the redirect map but means **seeded task hrefs are stored in a dead format** and re-resolved at runtime — data carrying URLs that only exist to be redirected.

### Flow-dead-end sweep (primary action of every screen)

| Screen | Primary action | Lands |
|---|---|---|
| Overview | "Next: …" button | task route (ok) — or `/review/errors` **404** when tribunal branch fires |
| Overview | "Record mock scores" | `/analytics/mocks` — read-only, **no entry form** |
| Plan / day detail | task Open | legacyHref mapping — ok |
| Topic lesson | "Mark lesson complete" | ok (via N+1 fetch fallback) |
| Topic lesson / mistake drawer | "Practice this topic" | `/practice?topic=` — **param ignored** |
| Practice | Start session | ok |
| Exam center | Start module | ok (server-timed; but fake timeMs on attempts) |
| Session runner | Submit/Next/Finish | ok |
| Revision hub | rate buttons | ok |
| Vocabulary | flashcards / filters | ok |
| Mistake library | "Re-quiz these" | ok (but no closure recorded) |
| IELTS overview | mission row | `/ielts/mission/day-XX` — **always empty** |
| IELTS module | lesson / actions | **empty on 3/5 modules; actions always empty** |
| IELTS assessments | New assessment | single-band form — **full mock impossible; edit destroys components** |
| Analytics | chart links | ok |
| History | CSV export | ok |
| Resources | link cards | external, new tab — ok |
| Data | export/import/inspect/reset | ok |
| Settings | Save targets / start date | ok (plus the stray dead POST) |
| Command palette | items | ok |

### Visual-consistency sweep

- One token system (src/design/tokens.css:1-82) drives both themes; density + text-size variants; reduced-motion honored; focus-visible present (base.css:22). Consistent primitives: `.page-head` + `.kicker` + Card/Badge/StatCard/Progress used across all pages.
- Inconsistencies: page-title `font-size:24px` hardcoded inline on 27 h1s across 8 page files instead of the `--text-xl` token; version strings drift across 5 surfaces (findings.md §6); "22-route IA" claim vs 28 registered routes; IELTS pages render structurally empty cards (see L6); StatCard "Mastered topics /26" presents an unreachable denominator (F-hard); Sat overview delta text "26 across 4 domains each side" is loose (17+9 topics).
- Browser GET-only viewing: not performed in this engagement (no browser tooling run against the live app); all visual claims are from source reading. Marked as such.

## Census meta

- Zero "unknown" rows: every loop above has file:line evidence or an explicit grep-verified negative.
- The pattern behind the verdicts: **2.0 shipped a working checklist app with honest copy; 2.1 designed an engine and shipped its plumbing (DDL, backup columns, a reading projection) but no engine.** The living system is L1's checkbox and L5's SRS; everything that would make it a *system* is schema waiting for writers.