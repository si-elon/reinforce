# paradigms.md — the paradigm rotation (P2 / §2.3)

Six lenses from outside study-app orthodoxy, run against the Reality Track (loop_census.md, findings.md). Each entry: the lens → the mechanism transplanted → what it breaks open in the current design → what it contributes to Track B. The current design is the one in the repository at commit `41876a5`; "cannot express" means the shipped design has no representation for the idea at all, verified against the census.

---

## Lens 1 — Game design: the campaign as a run, mocks as bosses

**Core mechanism.** A run has explicit win/lose conditions known at start. Boss fights have pre-written counter-builds: you do not discover your response to a boss after losing to it — the build that beats it is decided before the fight. Death is a designed event with respawn rules, never a silent grind.

**Transplanted into Rainforce.**
- The 19-day arc is a **run** with a declared win condition (1590 / 790 / 800 by Dec 31) and a declared failure surface (missing the target by a band at the real exam). The run declares its lose conditions *now* and states what happens then — currently the app has no lose state at all.
- Day 8 and Day 15 Bluebook mocks are **boss fights**: each has a pre-written counter-build — an exact, data-stored response table for score outcomes ("Mock 1 total < 1500 → R&W evidence skills get +X hard items/day, Math geometry audit", etc.). The response is written before the fight, picked by the gate engine, not improvised by a tired learner at 9 pm.
- The skill tree exists but is ignored: `topics.prerequisites_json` (schema.ts:17) is seeded, displayed as badges (Sat.ts:70), and **never used for ordering**. A skill-tree lens makes the prerequisite graph a first-class scheduler input: what you may work on is a function of what you have proven.

**What it breaks open.** The census's L3 verdict (gate loop MISSING) is really a deeper gap: the system has no representation for "the score came back and the plan must change." Game design forces the contingency table to be *content*, versioned and reviewable, not code hidden in an if-chain. It also exposes the flat-calendar problem: a run has escalating tension; a calendar has none.

**Contributes to Track B.** Gate engine with pre-written contingency tables (score bands → plan deltas); lose-condition declaration; skill-tree ordering as a scheduler constraint; "boss" framing for mocks (dress rehearsal protocol, counter-build review after each).

---

## Lens 2 — Aviation / high-reliability ops: sterile cockpit, checklists, blameless reports

**Core mechanism.** Below 10,000 feet the cockpit is sterile: no non-essential activity, everything by checklist, every deviation called out. Pre-flight and post-flight checklists are mandatory. NTSB-style investigation is blameless: the question is never "who erred" but "what system conditions allowed the error" — because blame hides the causal structure and reports stop coming.

**Transplanted into Rainforce.**
- **Block as flight:** every study block gets a pre-flight (what is due, quota, success criteria, materials — the nextAction payload already computes most of this: plan.ts:89-107) and a post-flight (what actually happened: minutes, items, accuracy, deviations → block_runs/daily_logs, the tables that exist with zero writers). The ritual is the data capture; capture is not an extra chore, it *is* the closing of the flight.
- **Sterile cockpit for exam modules:** during a timed module the app goes literally sterile — no palette, no navigation affordances, no toasts, no banner noise; one question, one clock. The current runner is close (no reveals, server clock) but the surrounding shell stays fully live.
- **Blameless deviation reports:** every miss (wrong answer, missed day, capacity shortfall, wrong score entry) is a deviation report with system-cause fields — not a mark of failure. This reframes the tribunal: the 2.1 tribunal is a *ladder of re-quizzing* (close to punishment); HRO makes it a *causal-analysis* loop (cause taxonomy → correction rule → verification). The error loop only closes if capture is blameless enough that the learner actually fills it in.

**What it breaks open.** The current design cannot express "the process itself deviated" — it only records outcomes (attempts, task ticks). HRO supplies the missing layer: deviation as a first-class event with pre-written analysis fields, and the insight that **capture quality depends on blamelessness** (a shame-framed capture form is a capture form nobody completes — the census's L2/L8 dead-ends are partly this).

**Contributes to Track B.** Block lifecycle (pre-flight → work → post-flight) as the unit of execution; sterile exam mode; deviation reports with cause taxonomy feeding the error loop; checklist-driven gate ceremonies (mock day has a written checklist: setup, conditions, score capture, counter-build pick).

---

## Lens 3 — Trading desk risk: time as position sizing, drawdown stops, daily marks

**Core mechanism.** A desk marks its book to market every day. Position size is a function of edge and remaining runway. Drawdown triggers pre-committed risk-off rules (cut size, protect capital, no improvising). You never average into a losing position without a written plan.

**Transplanted into Rainforce.**
- **The remaining days are the position.** Day 5 of 19: the asset is 15 days × capacity × error-correction throughput. Every plan decision is position sizing against a shrinking, non-renewable runway. The system should compute and display the trajectory daily: given recorded evidence (mock scores, accuracy trend, error pressure, capacity consumed), is the learner on the 1590 path, and what does the remaining runway imply? This is the **daily mark** — the data layer L4 (volume ledger) and L7 (verdict) both need, and neither has any representation today.
- **Drawdown stops are pre-written:** a bad mock, two low-accuracy days, or a sleep-debt trigger is a drawdown → risk-off response fires automatically (cut new-content volume, protect correction + sleep, re-scope the target band honestly). No improvising at the desk at 11 pm. The master prompt's failure register F2/F6/F7 are exactly drawdown rules; the trading lens says: they belong in the product as committed policy, not in a document.
- **Daily marking honesty:** every displayed number carries its n (the 2.0 analytics already do this — analytics.ts:54) and every mark is dated. A mark from 3 attempts is labeled unstable. The desk never lies about the book.

**What it breaks open.** The current design treats every day as identical (static calendar; test.ts:125-126 even *asserts* 450–480 minutes every day) and has no concept of trajectory: it cannot say "you are ahead/behind." The trading lens makes **the runway the primary object** — which is what a 19-day campaign actually is. It also converts the failure register from planning doc to product behavior.

**Contributes to Track B.** Trajectory model (daily mark: evidence in → position vs target out); risk-off policy table (trigger → pre-written response); capacity scenarios as position sizes (full/reduced/halved); honest-mark display rules.

---

## Lens 4 — OS kernel: the day as a run loop, interrupts with handlers, admission control

**Core mechanism.** A kernel runs a priority scheduler in a loop. Hardware interrupts are handled by pre-written handlers — the running program does not decide what to do about them. Memory pressure triggers admission control: the system sheds or defers work instead of thrashing.

**Transplanted into Rainforce.**
- **`nextAction` is a scheduler tick** — it literally computes "what runs next" (plan.ts:75-108) — but it is stateless, reads empty tables, and has no priority model beyond a hardcoded if-chain. Make it a real run loop over a priority queue: baseline/gate (hard stops) > tribunal/deviation closure > due reviews > planned volume > optional. The queue is data; the tick is pure.
- **Life events are interrupts with pre-written handlers:** sick day, exam rescheduled, Bluebook unavailable, capacity halved, learner exhausted, score entry error. Each has a handler that *re-derives the day* — the learner never improvises the schedule during a crisis. The census's dead-ends (404 routes, read-only mock pages) are what happens when a kernel has no handler for an event it announces.
- **Admission control:** when capacity is exceeded or sleep debt is on record, the scheduler admits core loops only (correction, SRS, gate) and defers the rest — visibly, with a stated reason. The current system presents an 8-hour wish list daily and fails silently when reality is 3 hours (F2 has no product surface).

**What it breaks open.** The current design cannot express "the plan is wrong and the system recovers by itself." Fixed-calendar + static tasks means every deviation is carried by the learner's willpower. The kernel model makes **recovery a designed behavior**: missed days, crashes mid-block, wrong inputs all have handlers (this is the same demand as D5's unbreakability, from the architecture side).

**Contributes to Track B.** Scheduler with explicit priority classes; interrupt-handler table (event → handler → re-derived plan); admission control with capacity scenarios; the day as an event-sourced run loop (every state change is an event → the ledger falls out for free).

---

## Lens 5 — Elite sports periodization: macro/meso/micro cycles, overload and deload, peaking

**Core mechanism.** Training is planned in cycles: macro (the whole season), meso (weeks), micro (days). Deliberate overload phases build adaptation; deload phases let it express; a peaking protocol arrives at competition day fresh, sharp, and with confidence reps — not exhausted.

**Transplanted into Rainforce.**
- The 19-day arc *names* phases (Foundation/Correction/Consolidation/Taper) but the load profile is flat: the acceptance suite asserts 450–480 minutes **every single day** (test.ts:125-126) and the taper is one day. Real periodization shapes load: correction load peaks mid-campaign when evidence is richest; the final 3 days taper volume and protect sleep; exam eve is a peaking protocol (light recall, logistics rehearsal, early night), not "day 19 like the others."
- **Volume/intensity trade-off is explicit:** the 20-new-words/day quota (380 total) is constant volume that never yields to intensity phases. Periodization says: when correction load peaks, vocabulary volume drops; the daily ledger (L4) is what makes that trade-off computable.
- **Peaking protocol for exam morning:** the design owns the last 48 hours — what is done, what is explicitly not done, sleep rules, kit/logistics checklist. The current plan's day 19 is a generic light day; a peaking protocol is a written, dated sequence.

**What it breaks open.** The current design cannot express "today should be lighter because Thursday was heavy" — load is a constant, not a curve. It also exposes the exam-eve gap: the system's job on days 17–19 is different in kind (consolidation + confidence + recovery), and nothing in the design distinguishes them.

**Contributes to Track B.** Periodized load model (per-day load targets as data, derived from phase + recent evidence); deload triggers; peaking protocol for the final window; vocabulary/volume trade-off governed by the daily ledger.

---

## Lens 6 — Manufacturing: andon cord, poka-yoke, kanban WIP limits

**Core mechanism.** Andon: any worker may stop the line, instantly and without guilt — stopping is honored, not punished. Poka-yoke: design the process so the wrong action is impossible, not merely discouraged (the parts bin is shaped so a wrong part cannot fit). Kanban: WIP limits make pile-up visible and force triage instead of silent accumulation.

**Transplanted into Rainforce.**
- **Andon for the learner:** a first-class "stop the line" action — one tap switches the day to recovery mode (core loops only, no guilt, no backlog shaming) and is recorded as a deliberate decision, not a failure. F7's burnout response exists only in the failure register today; andon makes it a product affordance.
- **Poka-yoke against the exact bug class the census found:** invalid states must be unrepresentable. The IELTS assessment form must make a single-band save for a 5-component record impossible (the schema accepts it only because the client under-fills — make the form component-complete or the endpoint refuse partial full-mock writes). Mission routes must be type-tied to seeded missions (the `day-XX` param mismatch could not exist if the route took a mission id the server mints). Attempt timing must be server-measured or client-measured-honestly — the hardcoded `timeMs: 30000` should be unrepresentable. **Every BROKEN/PARTIAL row in the census is a poka-yoke failure**: the system permitted a dead-end, a destructive edit, or a fabricated measurement.
- **Kanban WIP limits on open work:** the error queue gets a visible limit (F6's >25-after-day-10 trigger becomes a standing cap with forced triage). The current mistake feed accumulates forever by construction — a WIP violation designed into the data model (attempts are append-only history masquerading as a queue).

**What it breaks open.** The current design's default is "permit everything, document limitations." Manufacturing inverts it: **the safe action is the easy action and the unsafe action is the hard one.** It also supplies the guilt-free stop mechanism that makes the whole unbreakability story humane — a system that cannot be stopped without shame will be abandoned before it fails.

**Contributes to Track B.** Andon/recovery-mode affordance; poka-yoke invariants list (every census defect class → a representability rule); WIP-capped queues with triage; server-side measurement of time (no client-claimed durations).

---

## Insights the current design cannot express (gate: ≥2 required; four found)

| # | Insight | Source lens | Current design's blind spot (evidence) |
|---|---|---|---|
| I1 | **The daily mark / trajectory:** the runway is a depleting position; the system must say daily whether the learner is on the 1590 path and what the remaining days imply | Trading desk | No trajectory model exists; analytics show raw accuracy, never position-vs-target; every day is identical (test.ts:125-126) |
| I2 | **A score is a trigger, not a data point:** a bad mock must fire a pre-written counter-build automatically | Game design + aviation | Gate loop MISSING; no contingency representation anywhere; score entry has no UI at all (F-mock-entry) |
| I3 | **Interrupts re-derive the plan:** life events are handled by pre-written handlers, the learner never improvises the schedule mid-campaign | OS kernel | Fixed calendar + static tasks; no handler for any deviation; recovery is willpower (F8 unmitigated) |
| I4 | **Invalid states must be unrepresentable:** the UI must make dead-ends, destructive edits, and fabricated measurements impossible, not documented | Manufacturing | The census is a catalog of poka-yoke failures: 404 route, empty mission pages, component-destroying edits, hardcoded timeMs, unreachable mastery |

## Rotation meta

- Lenses run: 6 (≥4 required). Each produced a transplanted mechanism and a named contribution.
- Anti-comfort check: two lenses (trading desk, manufacturing) recommend *removing* things the current design has (flat load profile; permit-everything UI) and one (game design) recommends using an existing structure (prerequisites_json) that the current design actively ignores — the rotation is not just decoration on the existing shape.