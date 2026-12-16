# STATE — Rainforce Ultimate re-conception (execution state & resume anchor)

Master prompt: `/home/dhh/Projects/I  Desktop/II  Girl/Rainforce_Ultimate_Upgrade_Master_Prompt.md` (v2.1 General Edition).
Canonical file: `task_plan.md`. Contradiction precedence: task_plan.md → STATE.md → evidence files.

## Phase tracker

| Phase | Status | Notes |
|---|---|---|
| P1 Reality Track | COMPLETE 2026-12-16 | findings.md + loop_census.md written; version 2.1.1 / commit 41876a5 recorded; 8 loops classified (0 CLOSED, 4 PARTIAL/MISSING-ancestral, 4 MISSING/UNDESIGNED engines) + 4 sweeps; live DB pristine (day 5/19, zero learner rows); content recounted by script; ~15 defects with file:line evidence |
| P2 Paradigm rotation | COMPLETE 2026-12-16 | paradigms.md: 6 lenses, 4 inexpressible insights (I1-I4) |
| P3 Rival review | COMPLETE 2026-12-16 | rival_review.md: rival understood; 10 wrong/never-asked items; 5 beat-points (B1-B5) |
| P4 Track B concepts | COMPLETE 2026-12-16 | concepts.md: Kernel / Contract / Instrument stress-tested; selected The Contract (synthesis with evidence log + daily mark); 3 structural differences documented |
| P5 Challenge sweep | COMPLETE 2026-12-16 | challenge_sweep.md: ~120 named items swept; 0 kept "because it exists" |
| P6 Ultimate design | COMPLETE 2026-12-16 | task_plan.md + data_model.md + ui_spec.md; version 2.1.2 (patch from base 2.1.1 — captain selection 2026-12-16); 4 labeled 10x moves; 12 invariants + 21 failure modes; every module one owner; every loop closure criterion |
| P7 Migration & safety | COMPLETE 2026-12-16 | data_model.md §2–4: M0–M4 phases, zero destructive paths, preservation proofs per phase, backup v5 |
| P8 Roadmap | COMPLETE 2026-12-16 | implementation_roadmap.md: ULT-001…023, critical path, loop/invariant mappings (§8), B1–B8 superseded (§7), out-of-scope backlog (§9) |
| P9 Quality gates + report | COMPLETE 2026-12-16 | rubric 39/40 no zeros (progress.md); consistency script 14/14 PASS; structural diff 6/7 axes; package consistent; STATE.md marked complete |

## Pinned facts (verified 2026-12-16, this worktree)

- Repo: si-priam/reinforce worktree at detached HEAD `41876a5` "Re-anchor Rainforce campaign dates to 2026-12-12 (#7)". Clean tree.
- Version: `rainforce/package.json` = **2.1.1**. Latest release: v2.1.1 (2026-12-11). Earlier: 2.1.0, 2.0.0, 1.2.2, 1.2.1, 1.2.0.
- Stack confirmed: Bun 1.4.5 available; `Bun.serve` on 127.0.0.1:4173; `bun:sqlite` WAL + FK; Preact + htm + @preact/signals bundled at build; strict CSP; service worker; additive schema migrations v2→v5; backup format export schemaVersion 4 / `payload.schema.version` 5; acceptance suite `scripts/test.sh` + `scripts/test.ts` (565 lines); CI `.github/workflows/bun-ci.yml` (build + test on PR/push to main touching rainforce/** or scripts/**); release workflow present.
- Campaign (data/plan.ts): start 2026-12-12, deadline 2026-12-31, 8h/day, targets 1590 total (790 R&W / 800 Math), acceptable 1580, stretch 1600. 19 days, anchors math+reading daily, Bluebook mocks day 8 & 15, taper day 19.
- `dayDate()` hardcoded `Date.UTC(2026,11,11+day)` in server/db/schema.ts:87 → day 1 = 2026-12-12. Changing campaign.start_date via Settings updates `campaign.start_date` and `currentDay()` but NOT `days.date` rows (seeded via dayDate at pack seed time). Re-anchor inconsistency.
- Content verified by script (bun, read-only import): 26 topics (17 Math / 9 R&W; all 8 official domains represented); 67 questions (30 Easy / 28 Medium / 9 Hard; 61 MCQ + 6 SPR); **all 9 Hard questions are R&W; zero Hard in any of the 17 Math topics**; R&W question pool exactly 27 (= exam module size; zero variety across R&W exam runs); Math pool 40. 380 vocabulary rows, all unique, 19 days × 20. 9 Desmos lessons. 16 SAT resources. IELTS: 8 pillars, 64 actions, 17 missions, 12 lessons, 10 resources.
- Schema v5 tables exist (skill_state, error_events, tribunal_items, gate_runs, block_runs, daily_logs, external_practice_logs) + campaign baseline/capacity columns + tasks block/quota columns. **Zero application writers**: only backup import/reset touch them; `nextAction` (server/domain/plan.ts:75-108) reads tribunal_items/gate_runs/baseline columns and can route to `/review/errors` — a client route that does not exist (entry.ts registers 28 routes; no /review/*).
- Mastery promotion rule (server/domain/practice.ts:56): needs n≥6, ≥85%, ≥1 correct Hard, retention ≥24h span. With zero Math Hard questions, **no Math topic can ever reach 'mastered'** — the mastery ladder is unreachable for 17/26 topics.
- Client attempt recording hardcodes `timeMs: 30000` (src/pages/practice/Practice.ts:119) → pace/timing analytics are fabricated constants, not measurements.
- IELTS client defects (verified by reading): mission pages filter `String(m.day) === day` where day param is "day-XX" → all 17 mission pages dead-end; module pages filter actions by `a.module` but actions carry `pillarId` → pillar-action lists always empty; lesson lookup by `l.module === module` mismatches ("reading"/"writing" vs "academic-reading"/"writing-task-1/2") → lessons hidden on 3 of 5 module pages; assessment form supports a single band only → full-mock (5 components) cannot be recorded via UI, and editing any assessment replaces all scores with one (data-loss hazard).
- Backup/version labeling drift: export writes `schemaVersion:4` + `payload.schema.version:5`; README (rainforce/README.md:81,83) says "current format: version 3"; Data.ts toasts "Backup v4"; bootstrap reports app.version "2.1.0" while package.json is 2.1.1; AppShell fallback "2.0.0".
- README claim "22-route IA": IA_ROUTES and entry.ts actually register/list 28 routes. IA_ROUTES lists "/sat" but entry registers "/sat/overview".
- README (rainforce/README.md:22) says "December 18 external IELTS full mock" — stale: day 12 = 2026-12-23 under the current anchor (Dec 18 was day 12 under the old Dec-7 anchor; re-anchor commit updated SAT dates in README but not this line).
- IELTS data references a "December 6 baseline" (feedback-a1, mission d02) from an earlier campaign era; no baseline exists in DB (campaign.baseline_* columns null).
- Live learner DB: pending read-only check (expected: seven v5 tables zero rows).
- Live install ~/.local/opt/rainforce: pending read-only check.
- Built bundles are committed to git (public/assets/app.js, styles.css) and were hand-edited in the re-anchor commit — build artifacts in VCS.
- `applyV2` hardcodes `UPDATE app_state SET selected_day=2` (historical one-time).
- Settings save handler issues a stray dead `apiPost("/api/settings", {method:"PATCH"})` before the real PATCH (src/pages/data/Data.ts:142) — 404 swallowed.
- `last_anchor` in app_state: client always sends anchor:null → column never meaningfully written.
- Sat.ts lesson completion: `findTaskFor` always returns null; `completeByTopic` fetches /api/plan + up to 19 day-details sequentially per completion (N+1 fetch pattern).
- `/practice?topic=` and `/practice?math=&reading=` query params are ignored by PracticePage (form state is module-level) — deep links from tasks/mistakes/lessons lose their filter.
- gateDays in nextAction = {8,15,18}; day 18 has no mock in DAY_PLAN (day 18 = IELTS review mission day + consolidation).
- openQuestions for captain: SAT baseline, IELTS component bands, true daily capacity, admission-ticket date, Bluebook test count (master prompt §3.5 defaults apply: 8h assumed, 4 Bluebook assumed, self-assessed IELTS assumed).

## Loop census status

COMPLETE — loop_census.md: L1 PARTIAL, L2 MISSING, L3 MISSING, L4 MISSING, L5 PARTIAL, L6 PARTIAL, L7 UNDESIGNED, L8 MISSING. 0 of 8 CLOSED. All 4 sweeps done (dead-data, dead-route, flow-dead-end, visual-consistency). Live DB verified pristine (day 5/19, zero learner rows).

## Paradigm rotation status

IN PROGRESS — see paradigms.md. Lenses: game design, aviation HRO, trading-desk risk, OS kernel, elite sports periodization, manufacturing. Insights the current design cannot express: daily-mark trajectory (I1), score-as-trigger (I2), interrupt handlers (I3), invalid-states-unrepresentable (I4).

## Canonical decisions

See decisions.md (D-ULTRA-1…17). Headlines: re-anchor-forward campaign frame (captain-confirm), stack stays Bun/TS/SQLite/Preact (authority exercised, not inherited), The Contract selected (3 structural differences), version 2.1.2, light accent #3565c0 (WCAG fix), tribunal→deviation-review vocabulary, satisfiable proven rule (I-9), computed vocabulary quota, evidence insert-only, S0 before Dec 19. Open: Q-A1…A6 captain-held facts; Q-D1/Q-D2 confirmations.

## Open questions

1. Captain-held facts (master prompt §3.5/A1–A6): SAT baseline, IELTS bands, true capacity, admission-ticket date, Bluebook count, IELTS assessor mode. Plan proceeds with labeled defaults.
2. Should the 2.1.1 campaign (day 5 of 19 as of 2026-12-16) be treated as sacrosanct frame, or may the re-conception re-cut the remaining 14 days? Master prompt §1.3 allows re-conception of the campaign frame; the real exam is near. Decision deferred to P4 stress test; flagged for captain.
3. Live DB row counts (pending) determine migration starting point.

## Next action

None for this engagement — all nine phases complete, package consistent, gates green. Build execution (ULT-001…023) is a separate, captain-authorized engagement; S0 must land before the day-8 checkpoint (2026-12-19). If this engagement is re-invoked, resume by reading this file: nothing is to be redone; the package is the deliverable.

## Resume log

- 2026-12-16: Engagement start. Master prompt read in full. Repo discovery: git log, layout, package.json, releases, full server/client/data/scripts/docs read. Content counts verified by read-only bun scripts (/tmp/opencode/rf-count*.ts). STATE.md created.