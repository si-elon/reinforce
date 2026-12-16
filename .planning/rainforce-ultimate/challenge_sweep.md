# challenge_sweep.md — the silly hunt (P5 / §2.4)

Every named thing in the current system: tables, routes, API surfaces, pages, settings, terms, defaults, doctrine words, content structures. One line each. Verdict: **KEEP** (re-earned, with why), **REPLACE** (with what), or **KILL** (what happens instead). Zero items kept "because it exists". Evidence anchors: findings.md / loop_census.md.

## Tables

| Thing | Verdict | Reason / replacement |
|---|---|---|
| schema_migrations | KEEP | Migration discipline is proven and tested (v1–v5 fixtures). |
| settings | REPLACE | Split: campaign identity (anchor, targets, deadline, baseline, capacity) belongs to `campaign` as single source; appearance (theme/text/density) stays. Today both live in one row and the anchor also lives in `campaign.start_date` — two sources of truth (F-date-2). |
| days | REPLACE | Static seeded calendar is the flat-calendar/re-anchor bug class. Becomes derived `day_plan_snapshots` (computed plan per day); old rows archive read-only. |
| topics | KEEP (extended) | Real curriculum units; extend: skills/prerequisites become the skill graph the scheduler actually orders by (prereq data exists and is ignored today — Sat.ts:70 shows it as decoration). |
| tasks | REPLACE | 123 seeded rows are the calendar-as-truth defect; completed history archives; active work becomes computed blocks + evidence. |
| lessons | KEEP | Two-page lessons per topic are working, tested content. |
| questions | KEEP (extended) | 67 original items verified; extend: skill tags, honest difficulty (zero-Math-Hard defect fixed via content pack + rule fix), source labeling. |
| attempts | REPLACE | Mutable-row attempts fold into the append-only `evidence` stream; attempts remain as a derived archive view for legacy analytics. Fixes fabricated `timeMs: 30000` (evidence timing is measured, server-reconciled). |
| mastery | REPLACE | Promotion rule is unreachable for 17/26 topics (zero Math Hard items, practice.ts:56). Replaced by `skill_state` projections with an evidence rule that is satisfiable for every topic (asserted at seed time — poka-yoke). |
| vocabulary | KEEP (extended) | 380 verified unique words, working SRS. The v5 `kind`/`tags_json`/`source_pack` columns (dead today) finally get writers when collocation/IELTS-tag packs land. |
| vocabulary_reviews | KEEP | SRS history is real. Kill column `ease_after` (written, never read). |
| revision_queue | REPLACE | Topic-only queue; becomes one unified due-queue projection (topics + words + skills) so the scheduler sees one review debt. |
| mock_tests | REPLACE | Two unscored rows, no UI to score them (F-mock-entry). Gate records live in `gate_runs` as evidence; mock_tests archives. |
| resources | KEEP | Curated links with honest unverified flags (playlists, Drive folder labeled as such). |
| desmos_lessons | KEEP | Nine working lessons mapped to days 1–9. |
| app_state | REPLACE | `last_anchor` always null, `selected_day` hardcoded 2 at v2; resume becomes session state; the row slims to a resume pointer or dies with the archive. |
| content_packs | KEEP | Version-gated seeding, zero-write steady state — proven mechanism, tested. |
| campaign | KEEP (extended) | Right home for the single anchor + writable baseline + capacity scenario (columns exist, zero readers today). |
| practice_sessions | KEEP (fixed) | Resumable server-side sessions are good; fix honest timing input. |
| session_attempts | KEEP | Session links are used and tested. |
| skill_state | KEEP | Was dead in both directions; re-earned as the projection the scheduler and skill graph write through. |
| error_events | KEEP | Re-earned as the blameless deviation stream (cause + correction-rule fields already designed; needs writers + capture UI). |
| tribunal_items | KEEP | Re-earned as the correction-loop queue with a real exit rule (2 clean / 2 rungs); learner-facing name changes (see terms). |
| gate_runs | KEEP | Re-earned as immutable gate records (day, kind, scores, decision, contingency applied). |
| block_runs | KEEP | Re-earned as the block lifecycle record (planned vs actual, success criteria outcome). |
| daily_logs | KEEP | Re-earned as the daily mark row (minutes, items, sleep/energy, notes). |
| external_practice_logs | KEEP | Re-earned as the external-supply ledger (CB QB / Bluebook sessions logged, never copied). |
| ielts_assessments / _scores / _criterion_scores | KEEP | Server model + validation are solid and tested; the defect is the client (single-band form, component-destroying edit) — poka-yoke fixes, not schema changes. |
| vocabulary_fts | KEEP | Working FTS with LIKE fallback. |
| **NEW** `evidence` | ADD | Append-only learner-output stream (answers, block events, deviations, scores, external logs, andon) — the Contract's single write path. |
| **NEW** `policy` | ADD | Versioned content-pack rows: contingency tables, risk-off triggers, load curve, phase policy, gate bands. Policy is data, not code (game-design lens). |
| **NEW** `day_plan_snapshots` | ADD | The computed day plan, snapshotted per day for stability; re-derivation is an explicit logged event. |
| skill_nodes / skill_edges (rival's proposal) | KILL | Not needed: 26 topics already carry skills + prerequisites; deriving the graph from `topics` avoids two tables and a seed pack. The rival designed them and never shipped them; we don't inherit the未建 tables. |

## Routes and pages (registry of 28; README claims "22" — the claim itself is killed below)

| Thing | Verdict | Reason / replacement |
|---|---|---|
| `/` Overview | REPLACE | Becomes **Mission Control** — the one primary surface (next block, why, quota, done-means, Start, andon). |
| `/plan` | REPLACE | Read-only derived view of computed plans; work happens in Mission Control. |
| `/plan/day/:n` | KEEP | Read-only day archive (plan + evidence log for the day). |
| `/sat`, `/sat/math`, `/sat/reading-writing` | KEEP | Working library indexes; the archive stays browsable. |
| `/sat/topic/:topicId/:page` | KEEP (fixed) | Working lesson page; fix the ignored `?topic=` deep-link param and the N+1 completion fetch. |
| `/sat/desmos`, `/sat/desmos/:id` | KEEP | Working mini-course. |
| `/sat/progress` | KEEP | Working gauges; denominators become honest after the mastery-rule fix. |
| `/sat/overview` | KEEP | Note: IA_ROUTES lists `/sat` (unregistered) — registry becomes CI-enforced truth; the false "/sat" entry dies. |
| `/ielts` | KEEP | Workspace overview works. |
| `/ielts/:module` | KEEP (fixed) | Poka-yoke: lesson/action lookup by real ids; the page cannot render structurally empty. |
| `/ielts/mission/:day` | REPLACE | Param is "day-XX" but compared as number → all 17 pages dead (Ielts.ts:68). Routes become `/ielts/mission/:missionId` with server-minted ids; the page cannot exist for a mission that isn't seeded. |
| `/ielts/assessments` | KEEP (fixed) | Poka-yoke form: component-complete for full mocks; edit never destroys unsent components; server refuses partial full-mock writes. |
| `/ielts/progress` | KEEP | Band history works. |
| `/practice` | KEEP (fixed) | Honors `?topic=`/`?subject=` params (deep links from tasks/mistakes/lessons stop losing intent). |
| `/practice/session/:id` | KEEP (fixed) | Becomes the block runner surface; honest measured timing. |
| `/practice/exam` | KEEP (renamed label) | "Examination Center" → "Timed module simulator" (honest label; see terms). |
| `/revision` | KEEP (extended) | Hub becomes the unified due-queue view (topics + words + skills). |
| `/revision/vocabulary` | KEEP | Working deck + flashcards + SRS. |
| `/revision/mistakes` | REPLACE | "Mistake library" never drains (append-only history masquerading as a queue). Replaced by `/review/deviations` — the real tribunal queue with exit rules. This is also where the engine's dead `/review/errors` route finally gets a real, registered target. |
| `/review/deviations` | ADD | The correction-loop surface: deviation queue, cause + correction-rule capture, re-quiz ladder, clear/recurrence stats. Registered; engine routes only to registry routes (CI diff gate). |
| `/analytics` | KEEP | Honest gauges; trajectory/daily mark moves to Mission Control + `/ledger`. |
| `/analytics/mocks` | KEEP (fixed) | Gets the missing score-entry form (F-mock-entry) wired to gate evidence. |
| `/analytics/history` | KEEP | Attempt log + CSV export works. |
| `/resources` | KEEP | Working grouped links. |
| `/data` | KEEP | Export/import/reset with typed confirmation. |
| `/data/inspect` | KEEP | Integrity/counts; extended with evidence-log and policy-pack visibility. |
| `/settings` | KEEP (fixed) | Kills the stray dead POST (Data.ts:142); gains baseline capture, capacity scenario, admission-ticket confirmation; single anchor source. |
| `/ledger` | ADD | Daily marks, trajectory vs goal, queue health, risk-off status, external-supply ledger (trading-desk lens as product). |
| `/mission` | ADD | Mission Control proper (if `/` stays as the route, `/mission` is its alias — one surface, one registry entry enforced). |
| `/review/errors` (dead) | KILL | The dead route dies: engine emits only registry routes; CI diffs emitter output against the registry. |
| Legacy redirect map (`/math/...`, `/vocabulary/day-...`, `/mocks/...`, `/task/:id`) | KEEP | Bookmarks survive — safety floor. Seeded hrefs stop being stored in dead format (archive only). |

## API surfaces

| Thing | Verdict | Reason |
|---|---|---|
| `/api/bootstrap`, `/api/plan*`, `/api/counters`, `/api/sat/*`, `/api/lessons/:key/read`, `/api/questions`, `/api/practice/*`, `/api/revision/*`, `/api/vocabulary*` (legacy), `/api/analytics*`, `/api/ielts/*`, `/api/mock`, `/api/resources`, `/api/settings`, `/api/state/route`, `/api/tasks/:id`, `/api/export`, `/api/import`, `/api/reset`, `/api/data/inspect`, `/api/topic/:id` (alias), `/api/health` | KEEP | The working surface stays working; tests keep passing. Legacy duplicates (`/api/analytics`, `/api/vocabulary`, `/api/topic/:id`) kept through the migration window, then archived — the test suite is the regression floor. |
| `POST /api/mock` | KEEP (given a front door) | The endpoint is right; the missing UI is the defect (F-mock-entry). Wired to gate evidence in slice 1. |
| `/api/plan/next` | KEEP (fixed) | Currently no client caller; becomes the Mission Control feed source (or folds into `/api/mission`). |
| **NEW** `/api/mission` | ADD | The next-action projection: block, why, quota, done-means, state, fallback. |
| **NEW** `/api/blocks/start`, `/api/blocks/:id/answer`, `/api/blocks/:id/close` | ADD | Block lifecycle commands writing evidence + block_runs. |
| **NEW** `/api/evidence` | ADD | The append-only write path (answers, deviations, scores, external logs, andon, sleep/energy). |
| **NEW** `/api/gates/:day/score` | ADD | Gate score entry (baseline/checkpoint/dress/IELTS) → band decision → contingency preview/apply. |
| **NEW** `/api/andon` | ADD | Stop-the-line: handler switches the day to recovery mode, logged as a decision. |
| **NEW** `/api/plan/rederive` | ADD | Explicit logged re-derivation (interrupt path); never silent mid-day. |
| **NEW** `/api/ledger`, `/api/trajectory` | ADD | Daily marks and position-vs-goal projections. |

## Settings and defaults

| Thing | Verdict | Reason / replacement |
|---|---|---|
| deadline (editable) | KEEP | Learner-reported, unverified badge — honesty works. Gains admission-ticket confirmation state (`deadline_verified` finally read). |
| dailyTargetHours / capacity 'A8' 480m | KEEP (extended) | Scenario concept is right; becomes selectable A8/B6/C5 + measured actuals (daily_logs writers). |
| targetTotal/RW/Math (1590/790/800) | KEEP | The mission. Acceptable/stretch bands keep. |
| theme / textSize / density | KEEP | Working token system. |
| startDate | REPLACE | Single source: `campaign.start_date`; `dayDate()` hardcode (schema.ts:87) dies — every date derives from the anchor. |
| revision_config_json | KEEP (wired) | Documented extension point with zero readers; SRS_DEFAULTS route through it (cheap honesty) or the column dies. Wired. |
| "20 new words/day" | REPLACE | Fixed quota ignores periodization and capacity; computed from scenario + phase policy (load curve in `policy` pack). |
| 8 h/day | KEEP (as default scenario) | With B6/C5 protected-core fallbacks (rival's scenario work, inherited). |
| mastery rule n≥6 / ≥85% / hard≥1 / retention | REPLACE | hard≥1 unreachable for Math (F-hard). New rule: proven = evidence rule satisfiable per topic (in-app hard OR logged external hard OR equivalent), asserted satisfiable at seed time. |
| SRS 1/3/7 ladder, ease 2.5/1.3/2.8, topic ladder 2/4/7/14/21 | KEEP | Tested, honest, works. |
| gateDays {8,15,18} | REPLACE | Day 18 has no mock in the calendar (inconsistency); gates become policy rows in the arc pack; the engine reads policy, not a hardcoded set. |
| `timeMs: 30000` | KILL | Fabricated measurement; evidence timing is measured and server-reconciled. Unrepresentable in the new write path. |
| `selected_day=2` hardcoded default | KILL | Resume derives from session state, not a fixture. |
| `applyV2`'s `UPDATE app_state SET selected_day=2` | KEEP (historical) | One-time historical migration; stays as-is (archive semantics). |
| backup schemaVersion 4 vs `payload.schema.version` 5 vs README "v3" | REPLACE | One version source, one label, script-checked (consistency gate). |
| app.version "2.1.0" in bootstrap vs 2.1.1 package vs "2.0.0" fallback | REPLACE | Single source: build injects package version into the bundle; no fallback strings. |
| "22-route IA" claim | KILL | False by 6; the registry is the truth, CI-enforced. |
| "380 words" claim | KEEP | Now verified true (380 unique, 19×20). |
| "SM-2-lite" | KEEP (internal) | Accurate internal label; never learner-facing copy. |
| "1590 quota tables" (rival's) | REPLACE | Targets stay; quotas derive from baseline + remaining runway + capacity, not fixed tables (trading lens). |
| "IELTS 8 pillars" | KEEP | Real content structure; display fixed (module pages stopped showing it — bug, not concept). |
| "byproduct" / "dose" | KEEP | Correct IELTS framing (SAT owns calendar; IELTS rides along + small dedicated doses). |
| "protected core" | KEEP | The rival's best survival concept; becomes admission-control policy. |
| "anchor" (daily math/R&W) | KEEP | Real structure; computed plans keep anchors as constraints, not seeded tasks. |
| "checkpoint" vs "gate" | REPLACE | Two words for one thing; unify on **gate** (it blocks; a checkpoint you can walk past is the wrong metaphor). Table names stay (`gate_runs`). |
| "tribunal" (learner-facing) | REPLACE | Judicial/punitive frame contradicts blameless capture (HRO lens). Learner-facing: **deviation review** / **correction loop**. Table names stay (`tribunal_items`). |
| "mistake library" | REPLACE | Blame frame + never-drains queue; becomes the deviation queue with exit rules. |
| "Examination Center" | REPLACE | Grandiose name for a module simulator; honest label wins. |
| "mastery"/"mastered" (word) | KEEP (rule replaced) | The word is fine once the rule is satisfiable; poka-yoke asserts it. |
| "danger zone" | KEEP | Honest UI naming. |
| "sterile cockpit" | ADD | Exam-mode label (lens 2): during a timed module the app goes literally quiet. |
| "andon" | ADD | Stop-the-line label (lens 6). |
| "daily mark" / "risk-off" | ADD | Trading-desk vocabulary as product terms (I1). |
| "Day 19 taper" (shape) | REPLACE | One generic light day; becomes a peaking protocol (days 17–19: volume taper, sleep rules, logistics rehearsal, confidence reps — lens 5). Slot and name keep. |
| Phase labels (Foundation/Checkpoint 1/Correction/Checkpoint 2/Consolidation/Taper) | KEEP | Good arc; the load curve over them is reshaped (periodization), the names earn their place. |
| DAY_PLAN anchors (which topic on which day) | KEEP (as archive) | The anchor sequence is sensible content; it moves from source-of-truth to computed-plan input + archive. |
| 67 questions / Hard=9 all R&W | KEEP + EXTEND | Content pack adds Math hard items (labeled original) and the mastery rule references logged external hard supply; the unreachable state becomes unrepresentable. |
| 380 vocabulary | KEEP | Verified. |
| 9 Desmos lessons / 16 resources / IELTS 8-64-17-12-10 | KEEP | Verified inventories; IELTS display bugs fixed, not the content. |
| README "December 18 IELTS mock" | REPLACE (fact) | Stale; day 12 = Dec 23 under the current anchor (F-date-1). Docs become script-derived where possible. |
| "December 6 baseline" references (data/ielts.ts) | KILL | Artifact of an earlier era; no baseline exists; baseline capture is a live gate, not a referenced ghost. |

## Sweep meta

- Items swept: 33 tables (+4 new, 1 rival table-killed), 30 routes/surfaces (+4 new, 2 killed), 20 API surfaces (+7 new), 27 settings/defaults/terms, 9 content structures. Zero items kept "because it exists": every KEEP carries a re-earning reason traceable to evidence.
- The silly hunt's headline kills: the static task calendar as truth, the dead `/review/errors` route, "mistake library" semantics, "tribunal"/"checkpoint" vocabulary, the fabricated 30 s timing, the "22 routes" claim, the hardcoded `dayDate`, the unreachable mastery rule, the rival's unshipped skill-node tables (not inherited), and the ghost "December 6 baseline".