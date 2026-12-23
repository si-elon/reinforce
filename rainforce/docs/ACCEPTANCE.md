# Acceptance test record — Rainforce 2.1.6.7

Run `./scripts/test.sh` in this directory. The script builds the client bundle,
exercises the previous-installation → Rainforce database migration on an
isolated WAL database, and runs the Bun-native acceptance suite
(`scripts/test.ts`). Every content count below is re-derived by the CI
consistency gate (`bun run scripts/consistency-check.ts`) — the numbers in the
marker are checked against the data modules and a freshly seeded fixture
database, so docs cannot drift from content silently.

Cloudflare Worker behavior is covered separately by `npm run test:worker`,
which runs the Worker bundle in Miniflare with SQLite Durable Object and R2
bindings.

<!-- inventory: topics=26 questions=111 vocabulary=380 ielts-missions=17 policy-entries=18 -->

## The acceptance suite (`scripts/test.ts`)

The suite starts an isolated local server with a temporary SQLite database and
removes it afterward. It checks, in order:

1. Browser JavaScript syntax (the built bundle compiles for the browser target).
2. API health and content counts: 26 topics, 111 original questions (including
   the 17-item Math hard-tier pack that makes the proven rule satisfiable for
   every topic), 380 vocabulary items.
3. Nineteen days; Math and Reading & Writing anchor tasks on every day;
   exactly 20 new vocabulary words per day.
4. Day 8 and Day 15 SAT mock checkpoints; Day 12 external IELTS full mock;
   Day 19 light taper; no IELTS work on protected SAT checkpoint days.
5. Question answer data: four choices and a valid answer index for every
   multiple-choice item; numeric-response questions accept numbers and simple
   fractions.
6. Only the next fixed task can start; closing its Mission Control block writes
   task completion to SQLite, while direct task edits are rejected.
7. Multiple-choice and numeric-response attempts, revision ratings, and grouped
   accuracy evidence persist.
8. Vocabulary review ratings persist.
9. Settings and SAT mock score entries persist.
10. Eight IELTS pillars, all 64 unique action references, module lesson data,
    and approved free/paid resource labels are supplied.
11. Generated targeted drills, the recovery endpoint, carryover UI, and
    weakness-ranked analytics are absent; re-derivation and checkpoint
    contingency application are rejected.
12. Additive v1 → v2 → v3 migration preserves SAT task completion and retires
    old drill rows without transferring their completion state.
13. IELTS assessment CRUD validates manual 0–9 half-band scores, raw
    Listening/Reading counts, optional writing/speaking criteria, and a
    separate full-mock overall band.
14. Resource URLs, book/edition, test number, section/part, and
    planned/completed/reviewed states persist; planned records can later
    receive scores. Essay/audio/transcript payloads are rejected.
15. Restart the local service and confirm previous task, settings, attempts,
    mock result, and IELTS assessment history survive.
16. Version 2 JSON backup exports and restores SAT and IELTS records,
    component scores, criteria, and references; legacy version 1 SAT backups
    remain importable without deleting current IELTS records.
17. Direct deep-route loading returns the SPA shell.
18. Explicit reset clears progress and IELTS assessment history while
    preserving the curriculum.

## Engine gates added by the 2.1.x re-conception build

- **Version single-source (S0/ULT-001):** package.json is the only version;
  the build injects it into the bundle; the bootstrap, Settings About, and the
  shell footer always agree.
- **Route registry (S0/ULT-001, I-1):** one registry export; CI diffs
  scheduler-emitter routes against it; an unregistered emitted route fails the
  build.
- **Baseline capture (S0/ULT-002, NL8):** the Settings baseline form writes
  `campaign.baseline_*` (server-validated); the posture label is computed from
  gap/day. Baseline evidence does not block or calibrate the immutable daily
  tasks.
- **Source-labeled gate scores (S0/ULT-003, F-mock-entry):** mock/checkpoint
  scores record with their source (Bluebook/paper/QB/simulation); section
  simulation is labeled non-adaptive.
- **Honest timing (S0/ULT-004, I-3):** attempt windows are server-measured
  (question shown → submitted); client-declared `timeMs` is rejected.
- **Evidence stream (S1/ULT-006/007, I-2/I-3):** one insert-only write path;
  per-kind payload validation; server-only timestamps; monotonic seq; the v5→v6
  migration fixture preserves every row and takes a versioned
  `pre-2.1.2.bak` backup.
- **Projections (S1/ULT-008, NL2):** the seven v5 engine tables are derived
  from evidence and wipe→rebuild deterministically; every action grows both
  evidence and projection.
- **Policy pack (S1/ULT-009, I-12):** arc, gate bands, C1–C7 contingencies,
  risk-off triggers, and load curves remain versioned context; none can alter
  the fixed campaign. Re-seeding is idempotent; steady-state boots stay
  write-free.
- **Scheduler (S2/ULT-010..013, NL1):** pure `decide(state, clock)` returns
  the next fixed task only. Due reviews, deviations, baseline, checkpoints,
  and recovery signals cannot preempt it; all versioned tasks remain admitted
  in order. Stale legacy snapshots are filtered. Only one block can be active;
  block close records completion and evidence.
- **Correction loop (S3/ULT-015, NL3):** blameless deviation capture; the
  exit rule (2 clean across 2 rungs) closes; a miss resets the streak; the
  queue visibly drains.
- **Checkpoints (S3/ULT-016, NL4, I-5):** band context reads versioned policy
  data; `gate_runs` is immutable (a re-score is a new record). Scores are
  progress evidence only; applying a contingency or re-deriving a plan returns
  409 and never changes the calendar.
- **Fair proven rule (S3/ULT-017, I-9):** every topic carries a Hard item;
  the seed-time assertion fails the build otherwise; a Math topic reaches
  `proven` in a test run.
- **Daily mark + trajectory + progress signals (S4/ULT-018, NL5):** the mark
  is computed from evidence with n on every figure; the trajectory is
  baseline-anchored and labeled projected (confidence by n); risk signals are
  informational and do not alter the schedule.
- **Verdict (S4/ULT-019, NL7):** the verdict assembles from
  baseline → gates → trajectory → clear-rate → capacity → IELTS coverage →
  honest projection → cycle decision; assembly is deterministic (rebuild
  test); the record is immutable; pre-final-day production is a 409 gate,
  manual production is explicit.
- **IELTS poka-yoke (S4/ULT-020):** missions are addressed by server-minted
  id (legacy day links still resolve); the assessment form is
  component-complete — a full mock requires all five component bands; editing
  preserves unsent components; module pages resolve lessons (module-key
  mapping) and actions (`pillarId`); the day-12 mock is recordable
  end-to-end.
- **Deep links + single-call completion (S4/ULT-021):** `/practice` honors
  `?topic`/`?subject` (and the seeded `?math=…&reading=…` mixed link); lesson
  completion is one request; the Settings save issues no stray dead POST.
- **CI consistency gates (S4/ULT-022):** registry diff, inventory count
  re-derivation (this file's marker), version single-source, and the WCAG
  2.2 AA token contrast check — each gate has a self-test proving it fails on
  intentional drift.
- **Zero-write steady-state boot (I-12, extended to v6/v7 tables):** the
  second boot leaves `data_version` unchanged and the evidence /
  policy_entries / day_plan_snapshots / verdicts row counts unchanged
  (`scripts/zero-writes-check.ts`, wired into CI).
- **v6 → v7 migration fixture (S4/ULT-023):** the additive verdicts table
  migration preserves every row, takes a `pre-2.1.4.bak` backup, never
  touches `.pre-2.0.bak`, and is idempotent.

## Loop closures demonstrated (task_plan §3 / roadmap §6)

| Loop | Where it closes in the suite |
|---|---|
| NL1 Run loop | S2: Mission Control routes a day; block lifecycle writes evidence + block_runs; day progress visible |
| NL2 Evidence loop | S1: evidence grows per action; projection rebuild determinism test; Inspect reports counts |
| NL3 Correction loop | S3: capture → re-quiz → closure event; miss resets; queue drains |
| NL4 Checkpoint loop | S0+S3: source-labeled score entry; band context from policy; fixed schedule remains unchanged |
| NL5 Mark loop | S4: daily mark from evidence; trajectory vs goal with n; informational progress signals |
| NL6 Missed-day loop | S2+S4: missed day is visibly marked; the next scheduled day proceeds without carry-forward |
| NL7 Verdict loop | S4: verdict assembles from evidence; rebuild determinism; every number traceable; cycle decision presented |
| NL8 Baseline loop | S0: baseline recorded with source; posture computed for context; fixed quotas and sequence remain unchanged |

## Manual tests still required on the learner's desktop

The application build and automated acceptance suite run with Bun, including
Bun's SQLite driver. The suite does not require a Node.js server or Node.js
SQLite compatibility path. The destination Omarchy desktop is not accessible
from this build environment, so the user-level systemd service and browser
must still be smoke-tested on that machine. After installation, verify login
startup, browser bookmark launch, dark/light appearance, narrow-window
behavior, keyboard navigation, screen-reader labels, and browser-specific
service-worker behavior. These cannot be marked as tested here.