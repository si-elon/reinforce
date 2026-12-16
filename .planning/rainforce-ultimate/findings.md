# findings.md — Reality Track (P1)

Engagement date: 2026-12-16. Worktree: fresh checkout of si-priam/reinforce at detached HEAD. All claims below are verified in this worktree unless labeled otherwise. Live learner DB and live install inspected strictly read-only (DB inspected via a /tmp copy; no live file touched).

## 1. Baseline (master prompt §3.1 discovery checklist)

| Item | Value | Evidence |
|---|---|---|
| Current commit | `41876a5` "Re-anchor Rainforce campaign dates to 2026-12-12 (#7)" | `git log --oneline -10` |
| Working tree | clean, detached HEAD | `git status --short --branch` |
| Version | **2.1.1** | `rainforce/package.json` `"version": "2.1.1"` |
| Releases | v2.1.1 (latest, 2026-12-11), 2.1.0, 2.0.0, 1.2.2, 1.2.1, 1.2.0 | `gh release list --repo si-priam/reinforce --limit 6` |
| Root layout | `README.md`, `docs/` (redesign release notes), `rainforce/` (app), `scripts/` (install.sh, uninstall.sh) | `ls` |
| App layout | `rainforce/{content,data,docs,public,scripts,server,src}` + `package.json`, `tsconfig.json`, `bun.lock` | `ls rainforce/` |
| Runtime | Bun 1.4.5 present on this machine; engines `bun >=1.2.0`; no Node fallback | `bun --version`; `rainforce/package.json` |
| Prior planning packages | `.planning/rainforce-2.1/` (15 files) — the rival; no other `.planning` packages; `docs/redesign/` holds only release notes (RELEASE-2.0.0.md, RELEASE-2.1.1.md) | `ls .planning/ docs/redesign/` |

Stack pattern verification (hint vs reality): **all hold** — Bun + TypeScript, `Bun.serve` (server/index.ts:72), `bun:sqlite` WAL + FK (server/db/connection.ts:19-21), Preact + htm + signals bundled at build (scripts/build.ts), loopback-only bind 127.0.0.1:4173 (server/index.ts:18-19), strict CSP (server/index.ts:34), service-worker caching (public/sw.js), additive schema with versioned migrations v1→v5 (server/db/migrations.ts), backup/export + pre-upgrade `.pre-2.0.bak` (migrations.ts:157-169), acceptance tests (scripts/test.sh, scripts/test.ts 565 lines), CI (`.github/workflows/bun-ci.yml`: build + test on PR/push touching `rainforce/**` or `scripts/**`), release workflow (`.github/workflows/release.yml`).

Code size: ~6,900 LOC total across TS/TSX/CSS (measured `wc -l`). This is a small, fully-readable system — re-conception cost is low, which matters for P4.

## 2. Campaign and mission (hint §3.2)

- `rainforce/data/plan.ts`: CAMPAIGN = start **2026-12-12**, deadline **2026-12-31**, dailyTargetHours **8**, targetTotal **1590** (R&W **790** / Math **800**), acceptable 1580, stretch 1600. DAY_PLAN: 19 days; one Math + one R&W anchor daily; Bluebook mocks day 8 & 15; taper day 19; phases Foundation (1–7) / Checkpoint 1 (8) / Correction (9–14) / Checkpoint 2 (15) / Consolidation (16–18) / Taper (19).
- Dates are learner-reported and labeled unverified in-app (README.md:27-31; resource `cb-dates` note: public CB calendar lists Dec 5 2026 and Mar 6 2027, not Dec 31). **A4 stands: dates stay editable and non-authoritative.**
- Today is 2026-12-16 = **day 5 of 19**. Remaining: 15 campaign days (today through day 19 = Dec 30), deadline Dec 31. The design must serve this remaining window.
- Re-anchor mechanics (commit 41876a5): `dayDate()` changed `Date.UTC(2026,11,6+day)` → `(2026,11,11+day)`; CAMPAIGN dates +5; README updated for SAT dates. **Finding F-date-1:** README line 22 still says "the December 18 external IELTS full mock remain fixed" — stale. Day 12 = **2026-12-23** under the current anchor (Dec 18 was day 12 under the old Dec-7 anchor). The IELTS mock date in the README was not re-anchored.
- **Finding F-date-2 (structural):** `days.date` rows are seeded from the hardcoded `dayDate()` (content/packs.ts:89-91, schema.ts:87). Settings can change `campaign.start_date` (routes.ts:183-185 → setCampaignStart), which moves `currentDay()` (domain/plan.ts:8-13), but `days.date` is never recomputed. After any re-anchor via Settings, the Plan timeline shows dates that disagree with the day mapping. Dates live in two places with two sources of truth.
- IELTS data still references a "December 6 baseline" (data/ielts.ts feedback-a1; mission d02 description) — an artifact of an earlier campaign era; no baseline exists anywhere (campaign.baseline_* all NULL in live DB).

## 3. Content inventories — recounted by script, never by trust (hint §3.3)

Counted with read-only bun scripts importing the data modules directly (`/tmp/opencode/rf-count*.ts`):

| Inventory | Verified count | Notes |
|---|---|---|
| Topics | **26** (Math 17, R&W 9) | all 8 official domains represented (4 Math + 4 R&W) — README claim holds |
| Questions | **67** (Easy 30 / Medium 28 / Hard 9; 61 MCQ + 6 SPR) | matches README "67 practice questions incl. six numeric-response" |
| Hard-tier distribution | **9 Hard, all R&W; 0 Hard in any of the 17 Math topics** | see Finding F-hard below |
| Question pool vs exam module | R&W pool = **exactly 27** = module size (zero variety across runs); Math pool 40 → 22 drawn | test.ts:217 asserts the 27 |
| Vocabulary | **380 rows, all unique, 19 days × 20** | hint's "761 raw rows" is stale — reality is 380; the old README-vs-data discrepancy no longer exists |
| Desmos lessons | 9 | |
| SAT resources | 16 | includes 3 learner-supplied unverified links (playlists A/B, Drive folder) labeled as such |
| IELTS | 8 pillars, 64 actions, 17 missions, 12 lessons, 10 resources | |
| Tasks (live DB) | 123 total | 5–7 per day; day 15 has 5, day 8 has 6 |
| Lessons (live DB) | 52 (26 topics × 2 pages) | |

**Finding F-hard (blocker-grade design defect):** the mastery promotion rule (server/domain/practice.ts:56) requires `hard >= 1` (≥1 correct Hard attempt) plus n≥6, ≥85%, and ≥24h retention span. With zero Hard questions in Math, **no Math topic can ever reach `mastered`** — 17 of 26 topics are permanently capped at `practised`. The Overview "Mastered topics /26" stat (Overview.ts:55) and the SAT progress screen therefore describe an unreachable state for more than half the curriculum. The vocabulary of "mastery" is partially fictional on the Math side. This is exactly the kind of thing the challenge sweep (§2.4) exists to kill.

**Finding F-supply:** in-app Hard supply is 9/67 = 13.4% of items, while a 1590 target (790/800) is a hard-tier-heavy mission. Official external supply (College Board Question Bank / Bluebook) is real but uncounted inside the app (no `external_practice_logs` writer). F5 pattern confirmed.

## 4. Live learner database (read-only, via /tmp copy)

`~/.local/share/rainforce/rainforce.sqlite` (176 KB + 712 KB WAL; service `rainforce.service` active, started 2026-12-16 13:02). Inspected a copy; integrity_check **ok**; migrations 1–5 all applied 2026-12-13.

| Table family | State |
|---|---|
| Content | days 19, topics 26, tasks 123, lessons 52, questions 67, vocabulary 380, resources 16, desmos 9, mock_tests 2 (unscored), packs sat-core v2 + ielts-academic v2 |
| Learner progress | **attempts 0, vocabulary_reviews 0, revision_queue 0, ielts assessments 0, practice_sessions 0, tasks completed 0, mastery all not-started, vocabulary all new** |
| v5 engine tables | **skill_state 0, error_events 0, tribunal_items 0, gate_runs 0, block_runs 0, daily_logs 0, external_practice_logs 0** |
| campaign | start 2026-12-12, baseline_* NULL, capacity_scenario 'A8', daily_minutes_target 480, deadline_verified 0 |
| settings | deadline 2026-12-31, 8h, 1590/790/800, theme light |
| app_state | last_route "/", selected_day 2, last_anchor NULL |

Verdict: **the live install is a pristine instance — the learner has recorded nothing.** Day 5 of 19 with zero progress. Consequences for the plan: (a) migration risk is near-zero today (only seeded content exists), but the safety floor still requires data-preserving paths because the learner may start any day; (b) the system's real first run is imminent — whatever ships next is what the remaining 15 days will run on; (c) "19-day campaign" is still 100% ahead of the learner.

Live install `~/.local/opt/rainforce`: package.json version **2.1.1**, same layout as repo, node_modules present. Read-only; untouched.

## 5. Thin-slice test — designed vs shipped (hint §3.4, the decisive one)

The rival 2.1 package (`.planning/rainforce-2.1/`) designed a full engine (read in P3). What actually shipped from it, verified against code:

| 2.1 design element | Shipped? | Evidence |
|---|---|---|
| Schema v5 tables (7) + campaign baseline/capacity columns + task block/quota columns | **YES** (DDL only) | migrations.ts:175-246 |
| Backup format extended to v4 superset (v5 tables included) | YES | backup.ts:6-13, 113-119 |
| Next-action engine reading gate/tribunal/baseline state | **PARTIAL** (reads only; routes to a nonexistent page) | domain/plan.ts:75-108; `/review/errors` not in entry.ts route table |
| Scheduler (block planning, capacity scenarios) | **NO** — zero writers to block_runs/daily_logs | grep: no INSERT/UPDATE outside backup/reset |
| Error-capture + tribunal ladder | **NO** — zero writers to error_events/tribunal_items | same |
| Gate/contingency engine | **NO** — zero writers to gate_runs; no band compare, no content swaps | same |
| Volume ledger | **NO** — zero writers to external_practice_logs | same |
| Content packs beyond the two seeded | NO (sat-core v2, ielts-academic v2 only) | content/packs.ts:27-44 |
| Skill-state model | NO — skill_state has zero readers AND zero writers | grep |

This reproduces the master prompt's §1.6 pattern exactly: **strong plans, thin implementation.** B1 shipped as DDL + backup plumbing; B2–B7 are absent. The shipped next-action engine is a reading projection over empty tables with one dead route.

## 6. Dead data / dead routes / dead ends (verified by grep + route-table diff)

**Dead columns (written by migration defaults or backup only; zero application readers):** `campaign.capacity_scenario`, `campaign.daily_minutes_target`, `campaign.deadline_verified`, `tasks.block_kind`, `tasks.planned_min`, `tasks.quota_json`, `tasks.success_criteria`, `tasks.why`, `vocabulary.kind`, `vocabulary.tags_json`, `vocabulary.source_pack`, `questions.source`, `questions.skill_node_id`, `mock_tests.kind`, `mock_tests.source`, `mock_tests.rw_score_recorded`, `mock_tests.math_score_recorded`, `settings.revision_config_json`, `vocabulary_reviews.ease_after` (written, never read), `app_state.last_anchor` (client always sends null). `tasks.planned_items` IS read (plan.ts:105) but never seeded with non-default values.

**Dead tables:** all seven v5 engine tables (see §4). `skill_state` is the purest case: zero readers, zero writers, anywhere.

**Dead API surface (no client caller):** `GET /api/plan/next`, `GET /api/counters`, `GET /api/analytics` (legacy blob), `GET /api/vocabulary` (legacy), `GET /api/topic/:id` (legacy alias) — kept for the test suite; `POST /api/mock` has **zero UI callers** (see below).

**Finding F-mock-entry (blocker):** `POST /api/mock` (routes.ts:162-167; domain/resources.ts:4-12) records Bluebook section scores — but **no screen calls it.** MocksPage (Analytics.ts:56-80) is a read-only table; the Overview "Record mock scores" button (Overview.ts:73) navigates to that read-only page. The learner cannot enter checkpoint scores through the UI at all. The checkpoint loop is not merely unbuilt — its one shipped input has no front door.

**Finding F-dead-route:** `nextAction` routes tribunal work to `/review/errors` (plan.ts:99) — not registered in entry.ts (28 routes, no `/review/*`) and not in the legacy redirect map → client 404 "Page not found". Latent today (tribunal table empty), broken the moment any tribunal logic ships.

**Dead client params:** `/practice?topic=...` (mistake drawer, Sat.ts:123), `/practice?math=&reading=...` (seeded task hrefs, packs.ts:101-103) — PracticePage never reads the URL; filters are module-level signals. Deep links silently drop their intent.

**Dead UI surfaces (client-side):**
- IELTS mission pages: route param is `"day-XX"` but the filter compares `String(m.day) === day` (Ielts.ts:68) → **all 17 mission pages render "No mission on this day"** (verified by reading; the seeded task hrefs are `/ielts/mission/day-02` etc., packs seed via data/ielts.ts missions + Plan.ts legacyHref pass-through).
- IELTS module pages: actions filtered by `a.module` but actions carry `pillarId` (Ielts.ts:51) → pillar-action lists always empty; lessons looked up by `l.module === module` but lesson module ids are `reading`/`writing` vs page ids `academic-reading`/`writing-task-1`/`writing-task-2` (Ielts.ts:50) → **no lesson renders on 3 of 5 module pages**.
- IELTS assessment form: single band input (Ielts.ts:110-139) → server validation requires 5 components for `full-mock` (domain/ielts.ts:40-41) → **a full mock can never be recorded through the UI**; editing any assessment replaces all its scores with the single entered band (saveAssessment deletes scores then re-inserts, ielts.ts:99-102) → **editing a multi-component record destroys the other components**.
- Settings save fires a stray `apiPost("/api/settings", {method:"PATCH"})` (Data.ts:142) → 405, swallowed by empty catch. Dead call.
- `completeByTopic` (Sat.ts:133-141): fetches `/api/plan` then up to 19 day-details sequentially to find one task — N+1 fetch on every lesson completion; `findTaskFor` is a stub returning null (Sat.ts:143).

**Timing fabrication (Finding F-time):** the session runner posts `timeMs: 30000` hardcoded (Practice.ts:119). Every attempt records exactly 30 s. All pace analytics (Analytics pace chart, summary pace, exam-window stats) are computed from a constant. The system measures nothing about speed while displaying speed dashboards.

**Version-string drift:** package.json 2.1.1; bootstrap reports `app.version "2.1.0"` (plan.ts:128); AppShell fallback "2.0.0" (AppShell.ts:110); Settings About fallback "2.1.0" + hardcoded "schema v5" (Data.ts:172-175); backup export writes `schemaVersion: 4` and `payload.schema.version: 5` (backup.ts:20-22); README says "current format: version 3" (rainforce/README.md:81,83). Five version stories, no single source.

**Route-count claim:** README + IA_ROUTES say "22-route IA"; IA_ROUTES lists 28 entries and entry.ts registers 28 routes (IA_ROUTES also lists `/sat` which is not registered; `/sat/overview` is). The claim is wrong by 6 and the list disagrees with the registry.

## 7. What is genuinely good (Track A survives that should)

- **Local-first security model**: loopback bind, strict CSP, nosniff, path-traversal guard, no third-party runtime deps (server/index.ts:31-35, 54-67). Keep.
- **Migration discipline**: additive-only migrations, pre-upgrade WAL-checkpointed backup + integrity check, idempotent, tested across v1/v2/v3 fixtures (migrations.ts:157-169, 248-269; test.ts:427-558). Keep the pattern.
- **Server-authoritative exam timing** and no-reveal-before-submit (sessions.ts:102-118; test.ts:213-240). Keep the principle; fix the client's fake timeMs feeding it.
- **SRS v2** with pure shared math, tested ladder (src/shared/srs.ts; test.ts:42-62). Keep mechanism; re-examine the 20-words/day quota.
- **Design-token system**: tokens.css with light/dark, density, text-size, reduced-motion, focus-visible; consistent kicker/page-head/card patterns (verified: all pages use the same primitives). The visual foundation is real — it is undermined by content bugs, not by the token system.
- **Honesty copy**: boundary statements ("original items, not College Board", "manually assessed bands", sample-size honesty `n=` on analytics). Keep and extend — this is the product's voice.
- **Zero-write steady-state boot gate** (zero-writes-check.ts; test.ts:413-425). Keep.
- **Acceptance suite** (565 lines, 18 documented checks in docs/ACCEPTANCE.md). Keep; extend to the new loops — the suite is the regression floor for the re-conception.

## 8. Hint-vs-reality disagreements (recorded as findings, per §3)

1. Hint said vocab file held "761 raw rows" — actual: 380 rows, all unique. Stale hint.
2. Hint confirmed: seven v5 tables zero rows in live DB — verified (they are zero, and so is everything else; the instance is pristine).
3. Hint confirmed: next-action engine can route to nonexistent `/review/errors` — verified at plan.ts:99.
4. New (not in hints): no UI to record mock scores; IELTS mission pages all dead; R&W exam pool has zero variety; Math topics can never be "mastered"; timeMs hardcoded; README IELTS-mock date stale; days.date not re-anchorable.

## 9. Assumptions status (master prompt §3.5)

| # | Assumption | Status at run time |
|---|---|---|
| A1 | Real SAT baseline | **Unverified — no baseline anywhere** (campaign.baseline_* NULL; learner has taken no recorded test). Day-1 baseline capture stays mandatory; recalibration rule required. |
| A2 | Real IELTS component bands | Unverified — zero assessments in live DB. Component baseline capture required. |
| A3 | True daily capacity | Engine value only: `daily_minutes_target` 480 / scenario 'A8' (columns exist, zero readers). Not measured. Capacity scenarios must exist in the design. |
| A4 | Exam dates | Learner-reported, editable, labeled unverified in-app (README:27-31). Re-anchor rule required; the re-anchor bug (F-date-2) shows why it must be single-source. |
| A5 | Bluebook supply | Unverified; assumed 4 (master prompt). In-app must degrade gracefully — today it cannot even record a score (F-mock-entry). |
| A6 | Single learner, self-run, no tutor | Design context; retained unless re-conception says otherwise (it will be stated explicitly in concepts.md). |

## 10. Commands run (evidence ledger)

- `git log --oneline -10`, `git status --short --branch`, `git show 41876a5 --stat` (+ diffs)
- `gh release list --repo si-priam/reinforce --limit 6`
- `ls` at root, `rainforce/`, `.planning/`, `docs/`, `.github/workflows/`, `public/`
- Read: every server TS file, every client page/router/store file, all data files, content packs, scripts (build/test/test.sh/zero-writes-check), docs (REFERENCES.md, ACCEPTANCE.md), both READMEs, tokens/base/components CSS, sw.js, index.html, workflows
- `bun /tmp/opencode/rf-count.ts`, `rf-count2.ts`, `rf-count3.ts` — read-only content counts
- `systemctl --user status rainforce.service` (read-only), `pgrep -af` (read-only)
- `cp` live DB triple → `/tmp/opencode/rf-live/`; `bun /tmp/opencode/rf-live-inspect.ts` — read-only queries against the copy
- grep sweeps for dead data/routes (output recorded in §6)

No command mutated the repo, the live DB, the live install, or any remote. `git status` clean at end of P1.