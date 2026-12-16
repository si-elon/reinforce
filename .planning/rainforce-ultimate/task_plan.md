# task_plan.md — Rainforce 2.1.2 "Mission Control" (canonical implementation-ready plan)

**Precedence:** task_plan.md → STATE.md → evidence files. Every number is labeled (verified / computed / assumed). Every claim traces to findings.md, loop_census.md, research.md, or a labeled decision in decisions.md.

---

## 1. Executive summary

Rainforce today (v2.1.1, commit 41876a5 — verified) is a working checklist app with honest copy and an engine that was designed but never built: seven v5 tables with zero writers, a next-action projection that can route to a 404, no way to enter a mock score, unreachable "mastery" for 17 of 26 topics, fabricated attempt timing, and every IELTS mission page dead-ended (findings.md; loop_census.md: 0 of 8 loops CLOSED). The learner is on **day 5 of 19 with a pristine database** — the remaining campaign is 15 days against an unverified Dec 31 deadline.

**Rainforce 2.1.2 is a re-conception, not an upgrade: the Campaign Operating System.** The plan is computed, never seeded. Every learner output is an append-only evidence event with measured truth. One surface — Mission Control — routes the learner to the next block; everything else is a read-only archive. Gates block; deviations are blameless reports with exit rules; stopping the line is a button; the system marks its own book daily and fires pre-written risk-off responses. The build is sliced so the learner's remaining 15 days run on the new system: slice 1 (days away) repairs every blocker-grade defect; later slices deepen the engine; the definition of done is loop closures + visual acceptance in the running app — never documents alone (F10).

**Target version: 2.1.2.** The captain's explicit version selection (2026-12-16) supersedes the master prompt's ambition heuristic: the next version is a patch increment from base 2.1.1. The re-conception's ambition (interaction inversion, computed plan as source of truth, evidence-first data model) is carried by the 10x ledger (§12), not by the major number. Data compatibility is preserved by additive migration (§10).

---

## 2. The concept (one page for a stranger)

Rainforce is a local-first operating system for one learner's final 15 days before a Digital SAT exam (target 1590: R&W 790 / Math 800), with an IELTS Academic 8.5 byproduct riding along. It runs on the learner's own machine (Bun + SQLite, loopback-only, no cloud, no accounts).

It works like this: the system knows the campaign — anchor date, target, capacity, baseline, phase policy — and it knows the learner — every answer, every timed block, every deviation, every official score, every logged external practice session, all recorded as evidence. Each morning it **computes** the day: a short list of blocks, each with a why, a quota, a success criterion, and a target duration. Mission Control shows exactly one next block. The learner starts it, works (the app measures real time, hides answers in exam mode, and stays sterile), closes it (what actually happened is recorded), and the system queues the next thing — corrections before new volume, gates before anything, recovery when the learner pulls the andon.

Official checkpoints (Bluebook) are **gates**: they block progression until scored; the score fires a pre-written contingency (band table in policy data, not code); the day plan re-derives. Missed days, sick days, capacity cuts, and wrong dates are **interrupts** with pre-written handlers — the learner never improvises the schedule during a crisis. Every day closes with a **daily mark**: trajectory vs goal, queue health, capacity spent. On the final day the system produces a **verdict** from the evidence: what worked, what didn't, honest projection, cycle decision.

It never lies: every number carries its n and source; dates are learner-reported until the admission ticket says otherwise; original items are labeled original; self-assessed IELTS bands are labeled provisional; no score is ever guaranteed.

---

## 3. Loop definitions (the new system's loops — each with entry, work, capture, closure, visible proof)

The old L1–L8 are superseded (mapping in §12). New loops NL1–NL8; every one has a closure criterion and a visible proof the learner can see.

### NL1 — Run loop (the day)
- **Entry:** app open on any day; Mission Control asks `/api/mission`.
- **Work:** blocks execute in scheduler priority order (gate > deviation > review > plan > recovery).
- **Capture:** block start/end/answer/close events → evidence; block_runs projection.
- **Closure:** all admitted blocks for the day closed (or day marked partial with reason) → close-out prompt fires.
- **Visible proof:** Mission Control day-progress bar + close-out card showing the day's marks.

### NL2 — Evidence loop (every output)
- **Entry:** any answer, block event, score, deviation, external-practice log, andon.
- **Work:** POST to the single evidence write path; validation; server timestamps.
- **Capture:** append-only `evidence` row; projections updated in the same transaction (skill_state, queues, ledger).
- **Closure:** every evidence row is projected (no orphan); projections are rebuildable from evidence + content.
- **Visible proof:** Data → Inspect shows evidence count == projected state checksum; history page lists every event.

### NL3 — Correction loop (deviations)
- **Entry:** wrong answer, guess, timeout, or manual "log a deviation" (blameless form: what happened, cause type, one-sentence correction rule).
- **Work:** deviation event → tribunal queue item; spaced re-quiz at hard/equivalent tier scheduled by SRS.
- **Capture:** cause + correction rule required before scheduling (poka-yoke: form cannot submit empty).
- **Closure:** **exit rule — 2 clean solves on 2 different rungs/days at hard/equivalent tier**; a miss resets the streak. Closure is a recorded event.
- **Visible proof:** deviation queue with clear-rate and recurrence stats; the queue visibly drains; closed items show their evidence trail.

### NL4 — Gate loop (checkpoints and baseline)
- **Entry:** gate due per arc policy (baseline on first run; campaign gates on policy days); scheduler GATE class blocks everything else.
- **Work:** gate ceremony (pre-flight checklist) → official test externally → score entry (all sources: baseline / Bluebook / paper / section simulation — each source-labeled) → band decision.
- **Capture:** immutable gate_runs record (scores, source, decision, contingency applied).
- **Closure:** gate scored and recorded, or explicitly deferred with a logged reason. Never silent.
- **Visible proof:** gate card on Mission Control; score form (the missing front door, F-mock-entry fixed); decision banner showing the contingency and the exact plan changes it makes.

### NL5 — Mark loop (the daily mark)
- **Entry:** day close-out (NL1 closure) or any evidence event that changes the position.
- **Work:** compute the daily mark: minutes planned/actual, items by difficulty, accuracy (rolling, with n), queue health, capacity spent, sleep/energy if logged; compare vs goal trajectory from baseline.
- **Capture:** daily_logs row; trajectory series.
- **Closure:** mark recorded for the day; risk-off check runs against triggers.
- **Visible proof:** Ledger screen: today's mark, trajectory line vs goal, risk flags.

### NL6 — Recovery loop (interrupts)
- **Entry:** andon button, missed day detected at next open, capacity shortfall (<80% admitted blocks, 2 consecutive days), sleep trigger, wrong date, exhausted user.
- **Work:** the interrupt handler re-derives the plan: protected core first (gates, corrections, SRS due, one anchor lesson), everything else deferred with a stated reason. No silent carry-forward, no guilt copy, no volume doubling.
- **Capture:** interrupt event + handler applied + re-derived plan (logged).
- **Closure:** next day's plan derives from the recovered state; the interrupt is visible in the day's evidence log.
- **Visible proof:** "Recovery mode" banner with the reason and what was deferred; the andon confirmation is a decision, not a failure.

### NL7 — Verdict loop (campaign closure)
- **Entry:** final campaign day (policy: deadline − 1) or manual "produce verdict".
- **Work:** assemble from evidence: baseline → gate history → trajectory → deviation clear-rate → capacity reality → IELTS byproduct coverage → honest projection band (labeled estimate with confidence by sample size).
- **Capture:** verdict record (immutable).
- **Closure:** verdict presented with the cycle decision: carry forward / rest / re-plan; next-cycle inputs extracted.
- **Visible proof:** Verdict report screen; the campaign's whole story in one page, every number traceable.

### NL8 — Baseline loop (calibration)
- **Entry:** first run with no baseline (the learner's actual state today — day 5, zero recorded work).
- **Work:** mandatory baseline gate: full-length diagnostic if Bluebook supply allows, else timed module simulation (labeled non-adaptive); section scores recorded with source.
- **Capture:** campaign.baseline_* written (the columns finally get writers); gap/day computed; posture labeled (realistic / aggressive / very aggressive — no false hope).
- **Closure:** baseline recorded → quotas and trajectory derive from it; recalibration rule fires after every gate.
- **Visible proof:** Settings shows the baseline with date + source; Mission Control gap panel until captured.

---

## 4. Architecture

### 4.1 Module map (one owner per concern)

| Module | Owns | Key files (future) |
|---|---|---|
| campaign-core | anchor (single source), targets, baseline, capacity scenario, deadline_verified | `server/domain/campaign.ts` |
| policy | contingency bands, risk-off triggers, load curve, phase policy, gate days — versioned data | `content/policy.ts` + `policy` table rows |
| scheduler | pure `decide(state, clock) → NextAction`; interrupt handlers; admission control | `server/domain/scheduler.ts` (pure, unit-tested) |
| evidence | the single append-only write path + validation | `server/domain/evidence.ts` |
| projections | skill_state, deviation queue, unified due queue, ledger, marks, trajectory — rebuilt from evidence | `server/domain/projections.ts` |
| blocks | block lifecycle, honest timing, sterile-mode contract | `server/domain/blocks.ts` + runner UI |
| gates | ceremony, score entry, band decision, contingency apply | `server/domain/gates.ts` |
| mission-ui | Mission Control + components + tokens | `src/pages/mission/`, `src/design/` |
| archive | legacy routes, read-only views, redirects, legacy API window | existing pages + `src/shared/redirects.ts` |
| data-safety | migrations, backup/restore, integrity, reset | `server/db/migrations.ts`, `server/domain/backup.ts` |
| verification | acceptance suite, CI consistency gates | `scripts/test.ts`, `.github/workflows/bun-ci.yml` |

### 4.2 Daily flow

```mermaid
flowchart TD
  A[App open / any surface] --> B{GET /api/mission}
  B --> C[scheduler.decide: pure fn of campaign + policy + evidence projections + clock]
  C --> D{Priority class}
  D -->|GATE due/overdue| E[Gate ceremony: checklist -> external test -> score entry -> band -> contingency preview]
  D -->|Deviation queue non-empty| F[Deviation review: cause + correction -> spaced re-quiz -> exit rule]
  D -->|Reviews due| G[Unified review block: topics + words + skills, timeboxed]
  D -->|Plan blocks remain| H[Computed block: why + quota + success criterion + target min]
  D -->|Capacity/sleep/andon| I[Recovery mode: protected core only, deferred list shown]
  E --> J[evidence append + projections tx]
  F --> J
  G --> J
  H --> J
  I --> J
  J --> K{Day closed?}
  K -->|no| B
  K -->|yes| L[Close-out: daily mark + risk-off check + tomorrow derives]
  L --> M[Ledger: trajectory vs goal, queue health, risk flags]
```

### 4.3 State machines

```mermaid
stateDiagram-v2
  state "Block" as B {
    [*] --> planned
    planned --> active: start (evidence: block_started)
    active --> paused: pause / interrupt
    paused --> active: resume
    active --> closed: close (evidence: block_closed + success criteria outcome)
    active --> aborted: andon / sterile exit (logged)
    closed --> [*]
    aborted --> [*]
  }
```

```mermaid
stateDiagram-v2
  state "Gate" as G {
    [*] --> due: policy day reached / baseline missing
    due --> in_progress: ceremony started (checklist)
    in_progress --> scored: score entry (source-labeled)
    in_progress --> deferred: explicit deferral + reason (logged)
    scored --> decided: band decision + contingency preview
    decided --> applied: contingency applied (logged) or none
    deferred --> due: still overdue next tick
    applied --> [*]
    decided --> [*]
  }
```

```mermaid
stateDiagram-v2
  state "Day" as D {
    [*] --> derived: morning derivation from campaign+policy+evidence
    derived --> running: first block starts
    running --> running: each block close / re-derive (logged interrupt)
    running --> partial: close-out with <100% admitted (reason)
    running --> complete: all admitted closed
    partial --> marked: daily mark recorded
    complete --> marked
    marked --> [*]
  }
```

### 4.4 System boundaries

- **In:** Bun + TypeScript + `bun:sqlite` (WAL) + Preact/htm/signals — the proven stack stays (authority grant exercised in concepts.md: leaving the ecosystem was considered and rejected on the timeline + D8 grounds; that is a decision, not an inheritance — decisions.md D-ULTRA-2).
- **Out:** no cloud, no accounts, no telemetry, no third-party runtime deps; external practice (Bluebook, CB Question Bank, Khan) is linked and logged, never scraped or copied (research.md U2).
- **Legacy window:** v2.1.1 API surface + 28 routes remain valid and tested throughout the migration; 2.1.2 additions are additive; the archive is the old surface in read-only mode.

---

## 5. Data model (summary — full DDL, migration phases, and preservation proofs in data_model.md)

Additive schema **v6**: new tables `evidence` (append-only stream), `policy` (versioned policy rows), `day_plan_snapshots` (computed plans); writers finally attached to the existing v5 tables (`skill_state`, `error_events`, `tribunal_items`, `gate_runs`, `block_runs`, `daily_logs`, `external_practice_logs`) and campaign baseline columns. `days`/`tasks`/`attempts`/`mastery`/`mock_tests` become archive/derived; no row is deleted; backup format v5 superset importing v1–v4; pre-upgrade backup + integrity gate as in v4/v5. Dead v5 columns (21 identified) are either given readers (baseline, capacity, planned_items) or left inert as archive — nothing is dropped in-place (destructive cleanup is a post-campaign, explicitly-confirmed migration).

---

## 6. Unbreakability (invariants + failure register)

### 6.1 Invariants (what can never be true) — each with its enforcement point

| # | Invariant | Enforcement point |
|---|---|---|
| I-1 | The engine never emits a route outside the closed registry | Registry = one source; CI diff of emitter output vs registry; runtime guard in scheduler |
| I-2 | No learner output is written outside the evidence stream | Single write-path module; legacy write endpoints deprecated behind a flag; test asserts evidence count grows with every action |
| I-3 | No timing value is ever client-claimed | Server timestamps block/answer events; the attempt write path has no client-time field (the `timeMs:30000` class becomes unrepresentable) |
| I-4 | A day plan never changes mid-day except by a logged re-derivation | `day_plan_snapshots` + `/api/plan/rederive` event-only path |
| I-5 | A due gate is never silently skipped | Scheduler GATE class blocks; deferral requires a logged reason |
| I-6 | No queue item closes without its exit-rule evaluation recorded | Closure = evidence event carrying the rule result |
| I-7 | No migration phase is destructive; every phase rolls back | data_model.md phases; pre-upgrade backup + integrity_check gate; F9/F13 responses |
| I-8 | No displayed number lacks its n / source / label | Projection responses carry n + source; copy rules in ui_spec.md |
| I-9 | No topic exists whose mastery/proven rule is unsatisfiable | Seed-time assertion in content-pack validation (kills the Math-hard impossibility class) |
| I-10 | The campaign anchor exists in exactly one place | `dayDate()` hardcode removed; all dates derive from `campaign.start_date`; CI script check |
| I-11 | The app never presents an unverified exam date as official | `deadline_verified` badge; copy rules; gate nothing on the date except display |
| I-12 | Steady-state boots stay write-free | Existing zero-writes gate (zero-writes-check.ts) extended to new tables |

### 6.2 Failure-mode register (seeded F1–F15 extended, never shrunk; ≥12 required — 21 delivered)

| # | Failure mode | Detector | Threshold | One pre-written response | Owner |
|---|---|---|---|---|---|
| F1 | Real baseline lower than assumed → calibration wrong | Baseline gate (NL8) | Baseline below assumed band | Recalibrate quotas; re-derive bands from actual; posture label honest | campaign-core |
| F2 | Daily capacity unrealistic | Block completion + sleep log | <80% admitted blocks, 2 consecutive days | Reduced-capacity mode (B6/C5); protected core first | scheduler |
| F3 | Exam date ≠ app date | Admission-ticket confirmation UI | Any mismatch | Re-anchor (single-source anchor); day structure unchanged | campaign-core |
| F4 | Bluebook supply < assumed | One-time supply count at baseline | Supply < gates planned | Simulated dress rehearsals (labeled non-adaptive); checkpoint priority holds | gates |
| F5 | Practice supply insufficient (hard tier) | Availability check at block build | Coverage gap for the day's hard quota | External volume counted in ledger; difficulty-mix policy (labeled); logged CB QB sessions | policy |
| F6 | Correction queue grows despite daily work | Open deviation count | >25 after day 10 (campaign-relative) | Extend session; cut volume; audit capture quality | projections |
| F7 | Burnout | Sleep <6h twice in 3 days, or −10 accuracy over two sessions | Trigger met | Pre-defined low-load day; core loops only; andon honored | scheduler |
| F8 | Missed days | Day log at next open | Any missed/partial day | Recovery protocol (NL6); never silent carry-forward | scheduler |
| F9 | Migration data loss (build side) | Backup + integrity + row counts | Any mismatch | Rollback to pre-upgrade backup; staged phases | data-safety |
| F10 | Implementation stops at a thin slice again | Acceptance criteria vs shipped | Any loop unshipped | Definition of done = loop closures + visual acceptance in the running app; no release without them | verification |
| F11 | New design is the old design in costume | Structural diff of concept vs current | >~80% structurally identical | Return to P4; regenerate (concepts.md §selection documents the diff) | planning |
| F12 | Radicalism without evidence | 10x ledger review | Any 10x claim lacking mechanism + evidence | Downgrade to 2x until evidenced | planning |
| F13 | Big-bang rebuild stalls mid-migration | Phase review | Any phase shipping no working value | Revert to last green phase; phased migration mandatory | verification |
| F14 | Visual system drifts into vanity | Seven-questions test per screen | Any screen failing | Rework to serve an engine function or remove | mission-ui |
| F15 | Concept ignores the learner's real constraints | P4 stress test | Any concept failing solo/remaining-window/local-first | Reject concept; regenerate | planning |
| F16 | Computed plan churns mid-day (queue shuffles under focus) | Snapshot comparison | Plan changes without a rederive event | Day-stable snapshots; re-derivation only via logged interrupt | scheduler |
| F17 | Timing fabrication recurs | Evidence schema check | Any client-claimed duration field | Unrepresentable: server-measured only (I-3) | evidence |
| F18 | Gate bypassed or scored without source | Gate record validation | Gate without source label or with silent skip | Block progression; defer-with-reason path only | gates |
| F19 | Andon suppressed by guilt UX | Andon audit (exists vs fired) | Learner reports shutdown without using andon; or andon unreachable in 1 tap | Andon is a first-class always-visible affordance; recovery copy is decision-framed, never failure-framed | mission-ui |
| F20 | Version/label drift across surfaces | CI single-source check | Any two surfaces disagree | Build injects one version; docs script-derived | verification |
| F21 | Route-surface drift (dead route returns) | CI registry diff | Any emitter route unregistered; any registered page without a primary action trace | Build fails; census re-run | verification |

---

## 7. Visual system (summary — full tokens/components/screens/seven-questions in ui_spec.md)

Keep the proven token system (light/dark, density, text-size, reduced-motion, focus-visible) with two evidence-based fixes: **light-theme accent darkened to ≥ #3565c0** (current #3b6fd4 measures 4.40:1 on canvas — fails WCAG 2.2 AA for normal text; #3565c0 measures 5.14:1 — computed, research.md N1), and h1 sizes move from inline `font-size:24px` to the `--text-xl` token. New components: Mission Card (next block), Block Runner (sterile cockpit mode), Deviation Capture (blameless form), Gate Ceremony, Mark/Ledger gauges, Andon button. Three most transformative screens: Mission Control, Block Runner, Ledger. Seven-questions test applied to every screen (ui_spec.md §5).

---

## 8. Knowledge system

- **Skill graph from what exists:** `topics.skills_json` + `prerequisites_json` become the ordering constraint the scheduler actually uses (today they are decoration). No new skill tables — 26 topics don't need them (challenge_sweep kills the rival's skill_nodes/skill_edges).
- **Content packs stay version-gated** (the zero-write boot mechanism is proven); new packs: policy (bands/triggers/load curve), hard-tier original items (labeled original, fixes the zero-Math-Hard defect), collocation terms (optional, deferred — the rival's phantom 761-row problem doesn't exist).
- **External supply is ledgered, never copied:** CB Question Bank / Bluebook / paper sessions logged via `external_practice_logs` with source, domain/skill, difficulty, count, accuracy (research.md U2). Graceful degradation when supply is thin (F4/F5).
- **Mastery redefined as "proven":** evidence rule satisfiable for every topic (in-app hard OR logged external hard OR equivalent), asserted at seed time (I-9). The word "mastered" may return to the UI only when the rule is fair.
- **Measurement of additions:** every content pack carries a version; every inventory count is script-recomputed in CI (the 380-vs-761 and "22 routes" classes become impossible); additions are labeled with provenance (original vs external vs learner-supplied-unverified).

---

## 9. API contracts (new surfaces; full request/response/error tables in task_plan appendix below)

| Route | Method | Purpose | Errors |
|---|---|---|---|
| `/api/mission` | GET | The next-action projection: block, why, quota, success criteria, state, fallback, day progress | 500 only (pure read) |
| `/api/blocks/start` | POST | Open a block (body: blockId) → block_started evidence + timer anchor | 409 if another block active; 404 unknown block |
| `/api/blocks/:id/answer` | POST | Record an answer (body: questionId, selectedAnswer, confidence) → evidence with server timestamp | 404 question; 400 empty answer |
| `/api/blocks/:id/close` | POST | Close block with outcome (body: status, actuals, success criteria outcomes, notes) → block_closed + projections tx | 409 if not active |
| `/api/evidence` | POST | The single write path (kind: deviation / score / external-practice / sleep / andon / note; payload per kind) | 400 validation per kind; 422 unknown kind |
| `/api/gates/:day/score` | POST | Gate score entry (body: kind, source, total/rw/math or IELTS components) → band decision + contingency preview | 400 missing components for kind; 409 gate not due |
| `/api/gates/:day/apply` | POST | Apply the chosen contingency (previewed) → gate_runs decision + plan re-derivation | 409 no pending decision |
| `/api/andon` | POST | Stop the line (body: reason optional) → recovery mode + interrupt event | none (always succeeds — andon is sacred) |
| `/api/plan/rederive` | POST | Explicit re-derivation (body: trigger) → new snapshot, old kept | 409 mid-block unless force+reason |
| `/api/ledger?day=` | GET | Daily mark + trajectory + queue health + risk flags | 404 unknown day |
| `/api/verdict` | GET/POST | Produce/read the campaign verdict | 409 before final day (unless manual) |

Legacy endpoints (bootstrap, plan, practice, revision, ielts, analytics, mock, settings, data) keep their v2.1.1 contracts for the migration window; `POST /api/mock` gains its missing UI and routes into gate evidence.

---

## 10. Migration (summary — full plan in data_model.md)

Five phases, each shipping working value with data preserved and a rollback path (F13 rule): **M0** hot slice on v2.1.1 data (baseline capture + gate score entry + honest timing + next-action v2 — repairs every blocker-grade defect with zero schema risk beyond additive v6 columns); **M1** evidence stream + writers for the v5 tables (the engine's tables come alive; projections rebuildable); **M2** computed plans + blocks + Mission Control shell (old surface stays as archive); **M3** correction loop + gates + contingency policy; **M4** ledger/trajectory/risk-off + verdict + IELTS poka-yoke + archive cleanup. Backup format v5 superset (imports v1–v4); pre-upgrade backup + integrity gate per phase; reset scoped to user records as today.

---

## 11. Roadmap summary (full task IDs, dependencies, acceptance in implementation_roadmap.md)

Slices S0–S6 mapped to migration phases M0–M4, each with objective, file areas, dependencies, data-safety notes, observable acceptance commands, risk, effort. **Definition of done: the ultimate design's loop closures (NL1–NL8 each demonstrated in the running app with visible proof) + visual acceptance passing — never documents alone.** The old B1–B8 list is superseded with reasons (implementation_roadmap.md §7): B1 is absorbed (v5 DDL already shipped; v6 builds on it); B2–B5 become S2–S4 with loop-closure acceptance instead of endpoint-existence acceptance; B6 becomes mission-ui slices; B7 is absorbed into content packs with the phantom collocation quota removed; B8 becomes the CI consistency gates.

---

## 12. The 10x ledger (every major decision labeled; ≥3 genuine 10x moves)

| Decision | Label | Class of problem eliminated |
|---|---|---|
| **Computed plan replaces seeded task calendar** (source of truth = campaign+policy+evidence; `days`/`tasks` archive) | **10x-1** | The entire stale/wrong/flat-calendar class: re-anchor drift (F-date-2), flat 450–480 min days, unreachable tasks, gates on mock-less days, quotas blind to baseline/capacity. Mechanism: pure `decide()` + day snapshots + logged re-derivation. Feasibility: rival's scheduler contract already shapes it; codebase is 6.9k LOC; projections pattern already ships (bootstrap/counters/nextAction). |
| **Evidence-first append-only stream with measured truth** | **10x-2** | The fabricated/unverifiable-state class: `timeMs:30000` fake pace, never-draining mistake queue, unscoreable gates (F-mock-entry), uncounted external practice (F5), untrustworthy trajectory. Mechanism: single write path, server-measured timing, projections with recorded exit rules, rebuildable state. Feasibility: SQLite append + transactional projections are plain; existing tests cover the write paths being wrapped. |
| **Mission Control: one surface, closed route registry** | **10x-3** | The dead-end navigation class: `/review/errors` 404, 17 dead mission pages, ignored deep-link params, "22 routes" fiction, N+1 completion fetches. Mechanism: system-routed primary surface; emitter output CI-diffed against the registry; typed params pages consume. Feasibility: registry exists in two places today — unify + gate. |
| **Unbreakability as product behavior** (interrupt handlers, andon, admission control, risk-off policy as data) | **10x-4** | The silently-failing-plan class: missed days carried silently (F8), burnout ignored (F7), capacity shortfall (F2), wrong dates (F3). Mechanism: pre-written handlers per failure mode; policy pack; scheduler as enforcement point. Feasibility: handlers are small pure functions + data; the tick already exists (nextAction). |
| Stack stays Bun/TS/SQLite/Preact | 1x | Justified by Two-Track Rule: Track B's designer, seeing the timeline (15 days) and the weaker executor (D8), re-invents this stack — leaving the ecosystem was considered and rejected on evidence (concepts.md stress test). |
| Local-first loopback security model | 1x | Re-earned: strict CSP, path guard, no runtime deps — verified sound (findings.md §7). |
| SRS v2 mechanism | 2x | Same shape, better policy: unified due queue + capacity-aware quotas; the math stays (tested). |
| Server-authoritative exam sessions | 2x | Same mechanism, honest inputs (measured timing), sterile cockpit framing. |
| Gate bands + contingency packs (from rival) | 2x | Inherited mechanism (rival_review.md §2.3-2.4), re-homed as policy data with preview+confirm. |
| Error-loop exit rule "2 clean / 2 rungs" (from rival) | 2x | Inherited, made blameless (HRO lens) and given a real capture UI. |
| Volume honesty rules (decomposed, n-carrying) | 1x→2x | Inherited discipline (rival ledger) extended to every projection. |
| Vocabulary quota 20/day fixed | replaced | Computed from scenario + phase policy (periodization lens). |
| "Mistake library" | replaced | Deviation queue with exit rules (NL3). |
| 28-route browse model as work surface | replaced | Archive; work happens in Mission Control. |

---

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Build time vs the learner's remaining 15 days | S0/M0 hot slice lands first and repairs every blocker (baseline, gate entry, timing, dead routes); the old app keeps working throughout; slices are independently shippable; if the campaign ends before later slices, S0–S2 already delivered the core value. |
| Weaker executor builds it wrong (D8) | Every task carries exact files, acceptance commands, and rollback; scheduler is a pure function with unit tests as the spec; CI gates (registry diff, count re-derivation, zero-writes) fail the build on drift. |
| Learner starts using mid-build | Every phase is the running app; data is preserved at every step; the archive never breaks; no phase requires a cold start. |
| Scope creep (the engine is deep) | Definition of done is loop closures, not feature counts; anything without a loop closure is deferred to post-campaign (explicit list in implementation_roadmap.md §9). |
| Policy content quality (bands, triggers) are assumptions | Every policy row is labeled with its evidence basis (rival's bands, master-prompt triggers, or learner-confirmed); the captain decision list (decisions.md) carries the open ones. |
| The campaign frame question (re-anchor-forward vs new arc) | Design supports both (arc = policy data); default chosen and flagged for captain (decisions.md D-ULTRA-1); neither blocks S0. |

## 14. Final recommendation

Build Rainforce 2.1.2 as sliced above, starting with the hot slice (S0/M0) so the learner's remaining 15 days run on a system that tells the truth: one next action, measured work, blocked gates, blameless corrections, and a daily mark. Ship nothing whose loop does not close in the running app. Verify with the CI consistency gates so the 2.1 defect class (plan shipped, engine absent) cannot recur. The verdict report at campaign end is the system's promise kept: no matter what the exam brings, the learner will know exactly what was true, what worked, and what's next.