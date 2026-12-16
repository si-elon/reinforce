# implementation_roadmap.md — task sequencing for Rainforce 2.1.2 (P8)

Principle: every task is a thin, shippable slice with exact file areas, an observable acceptance command or UI check, data-safety notes, and a rollback path. **Definition of done (§11 below): the ultimate design's loop closures NL1–NL8 demonstrated in the running app with visible proof + visual acceptance passing — never documents alone (F10).** Effort: S ≤ half day, M ≈ 1 day, L > 1 day for a weaker executor (D8) — honest estimates.

## 1. Task table

### Slice S0 — Hot slice (migration phase M0): repairs every blocker-grade defect; usable by the learner immediately

| ID | Objective | File areas | Deps | Data safety | Acceptance (observable) | Risk | Effort |
|---|---|---|---|---|---|---|---|
| ULT-001 | Version single-source + route-registry foundation: build injects package version into bundle (no fallback strings); IA_ROUTES and entry.ts unified into one registry export; CI script diffs scheduler-emitter routes vs registry | rainforce/scripts/build.ts; src/entry.ts; src/shared/redirects.ts; scripts/consistency-check.ts (new); .github/workflows/bun-ci.yml | — | none (code/CI only) | `bun run scripts/consistency-check.ts` passes; intentional drift (add unregistered route to emitter fixture) fails it; `/api/bootstrap`, Settings About, AppShell all show the same version | low | S |
| ULT-002 | Baseline capture (NL8): Settings baseline form (total/RW/Math + source + date); server validates + writes campaign.baseline_*; posture label (realistic/aggressive/very aggressive) computed from gap/day | src/pages/data/Data.ts; server/domain/campaign.ts (new); server/routes.ts; scripts/test.ts | ULT-001 (version source) | additive columns (already in v5); no destructive path | UI flow records baseline; `campaign.baseline_total>0`; nextAction day-1 gate resolves; test asserts write + validation rejects nonsense | low | M |
| ULT-003 | Gate score entry front door (fixes F-mock-entry): MocksPage score form → POST /api/mock with source labels (Bluebook/paper/QB/simulation); section-simulation fallback labeled non-adaptive | src/pages/analytics/Analytics.ts; server/domain/resources.ts; scripts/test.ts | — | mock_tests rows updated (existing semantics) | UI flow records a mock score; /api/analytics/mocks reflects it; Overview checkpoint radar updates; test asserts | low | M |
| ULT-004 | Honest timing: server-measured attempt windows (question-shown → submitted); client `timeMs` field removed from the write path (ignored, then rejected); pace analytics become real | server/domain/practice.ts; server/domain/sessions.ts; src/pages/practice/Practice.ts; scripts/test.ts | — | attempts rows keep shape; timing values become truthful | test asserts client-sent timeMs is not stored; pace endpoint reflects measured spans; existing session tests stay green | low | M |
| ULT-005 | Dead-route emitter fix: nextAction emits only registry routes (tribunal branch points at /revision/mistakes with an interim note until ULT-015 lands /review/deviations) | server/domain/plan.ts | ULT-001 | none | consistency-check passes on live emitter output; no 404 route can be emitted | low | S |

### Slice S1 — Evidence stream + policy (M1): the engine's tables come alive

| ID | Objective | File areas | Deps | Data safety | Acceptance | Risk | Effort |
|---|---|---|---|---|---|---|---|
| ULT-006 | v6 migration: evidence / policy_entries / day_plan_snapshots DDL; pre-2.1.2 backup (WAL checkpoint + integrity, name `rainforce.sqlite.pre-2.1.2.bak`); fixtures | server/db/migrations.ts; scripts/test.ts | ULT-002/003/004 (M0 stable first) | additive only; backup gate per data_model.md §2 | migration fixture (v5→v6) preserves every row; idempotent restart; integrity ok; .pre-2.0.bak untouched | med | M |
| ULT-007 | Evidence write path: single module, per-kind payload validation, server timestamps only, monotonic seq | server/domain/evidence.ts (new); server/routes.ts; scripts/test.ts | ULT-006 | insert-only app path (data_model.md §1.1) | tests: valid kinds write; invalid payloads rejected (422/400); no client timestamp enters; evidence count grows per action | med | M |
| ULT-008 | v5 writers + projections: skill_state, error_events (deviation capture on wrong/guess), tribunal_items, gate_runs, block_runs, daily_logs, external_practice_logs written through evidence; projection rebuild from evidence | server/domain/projections.ts (new); evidence.ts; scripts/test.ts | ULT-007 | backfill of M0 rows in one logged transaction; old rows kept | rebuild determinism test (wipe projections → rebuild from evidence → identical); every action grows evidence AND projection | high | L |
| ULT-009 | Policy pack: arc, gate bands, contingency packs (C1–C7 equivalents), risk-off triggers, load curves A8/B6/C5 as policy-core v1 | content/policy.ts (new); content/packs.ts; scripts/test.ts | ULT-006 | version-gated seeding; zero-write boot preserved | policy rows queryable; zero-writes check still passes; pack version bump re-seeds idempotently | low | M |

### Slice S2 — Computed plans + blocks + Mission Control (M2): the Contract's core

| ID | Objective | File areas | Deps | Data safety | Acceptance | Risk | Effort |
|---|---|---|---|---|---|---|---|
| ULT-010 | Pure `decide(state, clock) → NextAction`: priority classes gate > deviation > review > plan > recovery; admission control; interrupt handlers | server/domain/scheduler.ts (new); unit tests | ULT-008/009 | none (pure fn) | unit tests: baseline-missing day, gate-due day, deviations-pending day, review-due day, normal day, recovery day — each asserts the exact emitted action + why | high | L |
| ULT-011 | Morning derivation + day snapshots + logged re-derivation endpoint | scheduler.ts; server/domain/blocks.ts; server/routes.ts | ULT-010 | snapshots additive; superseded kept | snapshot stability test (reload mid-day shows same queue — F16); rederive creates logged event + new snapshot | med | M |
| ULT-012 | Block lifecycle: start/answer/close endpoints writing evidence + block_runs; success-criteria outcomes | server/domain/blocks.ts; routes.ts | ULT-011 | block_runs written (v5 table, finally) | lifecycle test: start→answer→close rows; aborted path logged; evidence rows per event | med | M |
| ULT-013 | Mission Control surface: MissionCard + day progress + mark strip + due glance + andon button + recovery banner | src/pages/mission/ (new); src/ui/index.ts; src/design/components.css | ULT-012 | none | visual acceptance: one-card flow in running app; andon one tap → recovery banner; seven-questions test passes (ui_spec §5) | med | L |
| ULT-014 | Archive freeze: /plan becomes read-only derived view; legacy task hrefs stop being seeded in dead format; legacy suite stays green | src/pages/plan/Plan.ts; content/packs.ts (href fields); scripts/test.ts | ULT-013 | days/tasks freeze (still seeded for archive; version-gated) | full existing test.sh green; legacy redirects still resolve | low | M |

### Slice S3 — Correction loop + gates (M3)

| ID | Objective | File areas | Deps | Data safety | Acceptance | Risk | Effort |
|---|---|---|---|---|---|---|---|
| ULT-015 | Deviation Review surface + exit-rule engine: /review/deviations queue; DeviationForm (blameless, cannot submit empty); re-quiz ladder; closure = recorded event (2 clean / 2 rungs) | src/pages/review/ (new); server/domain/projections.ts; routes.ts | ULT-008/010 | tribunal_items/error_events written (v5 tables) | closure test: wrong → deviation → capture → 2 clean on 2 rungs → closed event; a miss resets streak; queue visibly drains (UI check) | high | L |
| ULT-016 | Gate ceremony + band decisions + contingency apply: GateCeremony (checklist, component-complete entry, source labels); decision from policy bands; contingency preview + apply + re-derivation | src/pages/mission/GateCeremony (new); server/domain/gates.ts; policy pack | ULT-011/015 | gate_runs immutable (new record, never mutate) | decision immutability test; contingency applied → snapshot re-derived + logged; band thresholds read from policy (not code) | med | L |
| ULT-017 | Hard-tier content + fair proven rule: original Math hard items pack (labeled original); mastery→proven rule satisfiable for every topic; seed-time assertion (I-9) | content/hard-tier pack (new); server/domain/practice.ts; content/packs.ts | ULT-006 | additive pack; rule change is code + assertion | I-9 assertion test (every topic's rule satisfiable given its content + external supply); Math topic reaches proven in a test run | med | M |

### Slice S4 — Ledger + verdict + IELTS poka-yoke + polish (M4)

| ID | Objective | File areas | Deps | Data safety | Acceptance | Risk | Effort |
|---|---|---|---|---|---|---|---|
| ULT-018 | Daily mark + trajectory + risk-off: mark computation from evidence; trajectory vs goal (baseline-anchored, projected-labeled); risk-off triggers from policy; /ledger + MarkGauge | server/domain/projections.ts; src/pages/ledger/ (new); ui | ULT-008/009 | daily_logs written (v5 table) | mark test (known evidence → known mark); risk-off trigger test (sleep/accuracy triggers → recovery mode); every figure carries n | med | L |
| ULT-019 | Verdict report: assemble baseline→gates→trajectory→clear-rate→capacity→IELTS coverage→honest projection→cycle decision; /verdict screen + export | server/domain/verdict.ts (new); src/pages/ | ULT-018 | verdict record immutable | rebuild determinism test; every number traceable to an evidence/gate row (UI check) | low | M |
| ULT-020 | IELTS poka-yoke: mission routes by server-minted id; component-complete assessment form (full-mock requires 5 components); edit preserves unsent components; module-page lesson/action filter fixes | src/pages/ielts/Ielts.ts; server/domain/ielts.ts; content/packs.ts (mission ids) | — | server refuses partial full-mock writes; no stored-shape change | per-bug tests: mission page renders its mission; full-mock entry accepts all 5; partial edit keeps components; module pages show lessons+actions | med | M |
| ULT-021 | Deep-link + completion fixes: /practice honors ?topic/?subject; lesson completion N+1 → single endpoint; Settings stray dead POST removed; docs version single-source | src/pages/practice/Practice.ts; src/pages/sat/Sat.ts; src/pages/data/Data.ts; README.md | — | none | deep link with ?topic lands filtered; lesson completion is 1 request; no 405 in network log on settings save | low | S |
| ULT-022 | CI consistency gates: registry diff, inventory count re-derivation, zero-writes extension to v6 tables, version single-source, token contrast check (WCAG) | scripts/consistency-check.ts; .github/workflows/bun-ci.yml | ULT-001 | none | each gate fails on intentional drift fixture; all pass on clean tree | low | M |
| ULT-023 | Release prep: test.sh extended (v6 fixtures, loop-closure acceptance, poka-yoke regressions); docs/ACCEPTANCE.md rewritten for 2.1.2; release notes | scripts/test.ts; scripts/test.sh; rainforce/docs/; docs/redesign/ | all | — | `./scripts/test.sh` green; acceptance doc matches shipped behavior (script-checked claims) | low | M |

## 2. Critical path

ULT-001 → ULT-006 → ULT-007 → ULT-008 → ULT-010 → ULT-011 → ULT-012 → ULT-013 → ULT-015 → ULT-016 → ULT-018 → ULT-019 → ULT-023.

The critical path is the evidence→scheduler→surface chain. Everything off it parallelizes.

## 3. Parallel work

- **S0 items** (ULT-002/003/004/005) are mutually independent once ULT-001 lands — four parallel one-day slices.
- **ULT-009** (policy pack) parallel with ULT-007/008 (needs only ULT-006).
- **ULT-017** (hard-tier content + fair rule) parallel from ULT-006.
- **ULT-020/021** (client poka-yoke fixes) independent of the engine — can run any time; ULT-020 should land before the learner relies on IELTS recording (day-12 mock is Dec 23).
- **ULT-022** grows alongside ULT-001 (gates are added as surfaces appear).

## 4. Timeline reality (the 15-day constraint)

Today is campaign day 5; deadline Dec 31 (unverified); the learner's next fixed points: Bluebook checkpoint day 8 = **Dec 19 (3 days out)** and the IELTS full mock day 12 = **Dec 23 (7 days out)**. Therefore: **S0 must land before Dec 19** — baseline capture and gate score entry are the two things the learner physically needs next (they cannot record the day-8 checkpoint without ULT-003, and every downstream calibration needs ULT-002). S1–S2 land mid-campaign (days 9–14); S3 before day 15 checkpoint; S4 in the consolidation/taper window. If the build slips, S0 alone converts the campaign from "app that can't hear my scores" to "app that calibrates on them" — the minimum acceptable outcome. This ordering is the answer to the master prompt's "the real exam is near in time."

## 5. Rollback per slice

Every slice: code revert is sufficient (additive schema only; new tables inert for old code). M0 rows (baseline/gate scores) are readable by 2.1.1 code (columns exist since v5). Evidence backfill (ULT-008) is one logged transaction — reverting after it leaves evidence rows harmless. No slice requires a cold start, a reset, or a data rewrite.

## 6. Definition of done (the gate that ends the build)

1. **NL1–NL8 each demonstrated in the running app** with its visible proof (task_plan §3): run loop closes a day; evidence grows per action and rebuilds; a deviation captures → closes on 2-clean/2-rungs; a gate blocks → is scored → fires a logged contingency; a daily mark records; an andon switches to recovery; a verdict assembles from evidence; a baseline calibrates quotas.
2. **Visual acceptance:** seven-questions test passes on every screen (ui_spec §5); token contrast check passes (WCAG 2.2 AA); keyboard-first flow (palette + Mission keys) works end to end.
3. **Consistency gates green:** registry diff, count re-derivation, zero-writes, version single-source (ULT-022).
4. **Existing suite green:** `./scripts/test.sh` passes throughout (the archive is the regression floor).
5. **No loop ships as schema-only:** any table without a writer-and-reader pair in the running app fails the gate (F10/F13 — the 2.1 defect class, now unshippable).

## 7. The old B1–B8 list: superseded with reasons

| Old slice | Fate | Reason |
|---|---|---|
| B1 schema + backup v5 | **Absorbed (already shipped)** | v5 DDL exists; v6 builds on it (ULT-006); backup v5 supersedes v4 with v1–v4 import preserved (data_model.md §3) |
| B2 scheduler + block runs | **Superseded → ULT-010/011/012** | Acceptance changed from endpoint-existence to loop-closure (a scheduler with no closing loop is B1 again) |
| B3 error loop + tribunal | **Superseded → ULT-008/015** | Blameless capture + recorded exit-rule closures replace endpoint-shaped acceptance |
| B4 gates/contingencies + baseline | **Superseded → ULT-002/016, re-ordered** | Baseline moves to S0 (the learner needs it now, not mid-build); bands become policy data |
| B5 volume ledger + IELTS projection | **Superseded → ULT-018 + ULT-009** | Ledger is evidence-derived (not a parallel counter system); external supply via evidence logs |
| B6 UI focus surfaces | **Superseded → ULT-013/015/018** | Mission Control first; tribunal/ledger as loop surfaces, not panels |
| B7 content packs (collocations + skill graph) | **Superseded/killed** | Collocation quota was built on the phantom 761-row miscount (findings.md §8 — reality is 380); skill graph derives from topics (no new tables); replaced by the hard-tier pack (ULT-017) which fixes a real defect |
| B8 tests + release | **Superseded → ULT-022/023** | CI consistency gates + loop-closure acceptance replace "run test.sh quietly before push" |

## 8. Loop-closure and invariant mappings (§9.3 consistency)

Every loop of the design (task_plan §3) appears here with its acceptance tasks; every invariant (task_plan §6.1) has its enforcing tasks. This table is the cross-check: a loop or invariant without a row here fails the gate.

| Loop | Enabling tasks | Acceptance that closes it |
|---|---|---|
| NL1 Run loop | ULT-010, ULT-011, ULT-012, ULT-013 | Mission Control routes a full day start→close with evidence per block; day progress bar + close-out card visible |
| NL2 Evidence loop | ULT-007, ULT-008, ULT-022 | Every action grows evidence; projection rebuild determinism test; Inspect shows evidence count + checksum |
| NL3 Correction loop | ULT-008, ULT-015 | Deviation capture → re-quiz → closure event recorded on 2-clean/2-rungs; queue visibly drains |
| NL4 Gate loop | ULT-003, ULT-005, ULT-009, ULT-016 | Gate blocks → ceremony → component-complete score entry (source-labeled) → band decision → contingency preview/apply logged; mock score recordable through the UI (F-mock-entry dead) |
| NL5 Mark loop | ULT-018 | Daily mark computed from evidence; Ledger shows trajectory vs goal with n; risk-off trigger test fires recovery |
| NL6 Recovery loop | ULT-010, ULT-013, ULT-018 | Andon one-tap → recovery banner + re-derived plan logged; missed-day handler test; deferred list visible |
| NL7 Verdict loop | ULT-019 | Verdict assembles from evidence; rebuild determinism; every number traceable; cycle decision presented |
| NL8 Baseline loop | ULT-002 (+ ULT-016 gate machinery) | Baseline recorded with source; posture label computed; quotas/trajectory calibrate from it; recalibration after gates |

| Invariant | Enforcing tasks |
|---|---|
| I-1 engine routes ⊆ registry | ULT-001, ULT-005, ULT-022 |
| I-2 single write path | ULT-007, ULT-008, ULT-022 |
| I-3 no client-claimed timing | ULT-004, ULT-007 |
| I-4 day-stable plans | ULT-011, ULT-012 |
| I-5 gates never silently skipped | ULT-010, ULT-016 |
| I-6 closure = recorded rule evaluation | ULT-015, ULT-008 |
| I-7 no destructive migration | ULT-006, ULT-023 (fixtures + backup gates) |
| I-8 every number carries n/source | ULT-018, ULT-019, ULT-022 (copy checks) |
| I-9 satisfiable proven rule | ULT-017 |
| I-10 single anchor source | ULT-002, ULT-021, ULT-022 (script check removes dayDate hardcode reliance) |
| I-11 unverified dates never official | ULT-002, ULT-003 (source labels), ULT-023 (docs) |
| I-12 zero-write steady boot | ULT-006, ULT-009, ULT-022 (extended zero-writes gate) |

The 10x moves (task_plan §12) map to slices as: 10x-1 (computed plan) → S2 (ULT-010/011/014); 10x-2 (evidence-first) → S1 (ULT-006/007/008) + ULT-004; 10x-3 (Mission Control) → S2 (ULT-013/014) + ULT-001/005/022; 10x-4 (unbreakability as behavior) → S3/S4 (ULT-015/016/018) + ULT-009 (policy-as-data).

## 9. Explicitly out of scope (post-campaign backlog — listed so scope creep has a home)

- Dead-column cleanup migration (the 21 inert v5 columns) — explicitly-confirmed, post-campaign.
- Full event-sourced replay of legacy mutable state (concepts.md Concept 1 remainder) — the evidence stream covers what matters.
- Collocation/IELTS-tag vocabulary packs — optional, deferred (no phantom quota to satisfy).
- Multi-user or cloud anything — safety floor forbids; not a backlog item, a boundary.
- Rust/Go/Python rewrite — considered and rejected on evidence (concepts.md stress test); not re-litigated.