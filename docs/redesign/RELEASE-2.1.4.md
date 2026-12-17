# Rainforce 2.1.4 — Release notes (S4: ledger + verdict + IELTS poka-yoke + polish)

The final slice of the Rainforce 2.1.x re-conception engine build
(`.planning/rainforce-ultimate/`, ULT-018..023). With this slice every loop of
the design closes in the running app: the daily mark, the campaign verdict,
the IELTS recording path, and the CI gates that keep the 2.1 defect class
(plan shipped, engine absent) from recurring.

## What ships

- **Ledger — the daily mark (ULT-018, NL5).** New `/ledger` screen and
  `GET /api/ledger`: the day's mark computed from the evidence stream —
  minutes planned/actual, items by difficulty, accuracy (rolling, with n),
  capacity spent, sleep/energy — with the MarkGauge component. The
  trajectory vs goal line is baseline-anchored and labeled projected (linear
  over the recorded measurements, confidence by n; a single measurement is an
  anchor, never a forecast). Risk-off triggers are policy data
  (`content/policy.ts` kind `riskoff`) evaluated against recorded evidence:
  sleep < 6h on 2 of 3 days, −10 accuracy points over two consecutive
  answer-sessions, <80% admitted-block completion on 2 consecutive days,
  >25 open deviations after day 10, and any missed day. A fired trigger
  reports the policy response (load curve) — recovery is the plan working,
  not a failure.
- **Verdict report (ULT-019, NL7).** New `/verdict` screen and
  `GET/POST /api/verdict`: the campaign's whole story in one page —
  baseline → gates → trajectory → deviation clear-rate → capacity reality →
  IELTS byproduct coverage → honest projection band → cycle decision
  (carry-forward / rest / re-plan / insufficient). Verdict assembly is a pure
  function of evidence + projections (rebuild determinism test); the stored
  record is immutable (a new verdict appends, never mutates). Before the
  final day a plain POST is a 409 gate; an early verdict requires the
  explicit `{manual:true}` and is labeled as such. Export: JSON download +
  print. Schema v7 adds the additive `verdicts` table with a versioned
  `pre-2.1.4.bak` pre-upgrade backup; the table rides along in backups and
  is cleared by the typed reset.
- **IELTS poka-yoke — the day-12 mock is recordable end-to-end (ULT-020).**
  Missions are addressed by their server-minted content id
  (`/ielts/mission/:id`, `GET /api/ielts/missions/:id`); legacy day links
  (and pre-2.1.4 seeded hrefs) still resolve to that day's missions. The
  assessment form is component-complete: a full mock requires all five
  component bands (Listening, Academic Reading, Writing, Speaking, Overall)
  before it can be saved, raw Listening/Reading counts are supported, and
  writing/speaking criteria are optional per type. Editing an assessment
  always submits every component it holds — unsent bands are never lost (the
  2.1.1 data-loss hazard is closed; regression-tested). Module pages resolve
  lessons through the module-key mapping (`academic-reading` → `reading`
  lessons; writing tasks split by title prefix) and filter actions by
  `pillarId` — the always-empty lists are fixed. The "No mission on this day"
  dead-end is gone: mission pages render title, description, minutes, actions,
  and completion, and the full-mock mission links straight into the
  component-complete form.
- **Deep links + completion fixes (ULT-021).** `/practice` honors
  `?topic` / `?subject` (and the seeded `?math=…&reading=…` mixed-practice
  link, now a real topic-list filter); the link filter is shown as a
  removable chip, never a silent trap. Lesson completion is a single request
  (`POST /api/lessons/:key/complete`) — the old client walked `/api/plan` +
  up to 19 day-details (an N+1 pattern) and `findTaskFor` never returned
  anything. The Settings save no longer fires a stray dead POST. Fixed
  along the way: `applyLessonCompletion`'s mastery UPDATE was missing its
  `.run()` — lesson completion silently never advanced mastery to `learned`
  (pre-existing bug, now regression-tested through both paths).
- **CI consistency gates (ULT-022).** `scripts/consistency-check.ts` grew
  from one gate to four, each with a self-test proving it fails on intentional
  drift: registry diff (existing), inventory count re-derivation (content
  tables re-counted from a freshly seeded fixture DB and diffed against the
  data modules + the `docs/ACCEPTANCE.md` inventory marker), version
  single-source (no doc may claim a different "current version"), and the
  WCAG 2.2 AA token contrast check (every gated text/background pair computed
  from `tokens.css` must clear 4.5:1 in both themes). The light-theme accent
  is darkened to `#3565c0` (5.14:1 on canvas; the old `#3b6fd4` measured
  4.40:1 and failed AA) and success/warning are darkened one step so badge
  text clears 4.5:1 on their soft surfaces. `scripts/zero-writes-check.ts` is
  rewritten to be deterministic (seed once, then boot) and extended to the v6
  tables + verdicts, and is wired into CI.
- **Release prep (ULT-023).** `scripts/test.sh` suite extended: v6→v7
  migration fixture (row preservation, versioned backup, idempotence),
  loop-closure acceptance for NL5/NL7 (mark from known evidence, risk-off
  triggers, verdict determinism + immutability + 409 gate), IELTS poka-yoke
  regressions (id-keyed missions, partial full-mock rejected, edit preserves
  unsent components), deep-link filters, single-call lesson completion.
  `docs/ACCEPTANCE.md` rewritten for 2.1.4 with the re-derivable inventory
  marker; this file is the release note.

## Data safety

Additive only. Schema v7 adds one table (`verdicts`); no existing table,
column, or row is altered or removed. The IELTS pack bump (v2→v3) refreshes
mission task hrefs to the id-keyed form without touching completion state.
Backups export the verdicts table; imports of v1–v4 backups are unchanged.
The pre-upgrade backup gate (`pre-2.1.4.bak`) runs before the v7 migration;
`.pre-2.0.bak` and `.pre-2.1.2.bak` are never touched.

## Known follow-ups (not in scope for this slice)

- Campaign frame: the repo still anchors day 1 to 2026-12-12
  (`data/plan.ts`), while the captain's binding frame for this campaign is
  start 2026-12-17 / exams 2027-01-05 (day-12 IELTS mock = 2026-12-28). The
  re-anchor is a captain-level data decision (it moves every seeded day
  date); it is deliberately NOT changed here.
- Light-theme `--info`/`--danger` badge pairs pass but sit close to the 4.5:1
  line; a future token pass could widen the margin.