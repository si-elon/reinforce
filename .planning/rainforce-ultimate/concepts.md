# concepts.md — Track B conception (P4 / §5.1)

Built from zero for this one learner, using the paradigm insights (paradigms.md I1–I4), unconstrained by the current design except the safety floor (§1.3). The discovered situation (findings.md): solo learner, self-run, no tutor; **day 5 of 19 with a pristine database — 15 days and one unverified deadline remain**; local-first single-user SQLite; small codebase; a real exam near in time. Three concepts, each different in kind — then stress test, then selection.

---

## Concept 1 — THE KERNEL (event-sourced run loop)

**What it is.** The system is an append-only event log plus a deterministic projector. Every learner action (answer, block start/end, deviation, score, stop-line) and every system decision is an event; all state — day plan, scheduler decisions, queues, trajectory, verdict — is a pure function replayed from the log. Recovery from any corruption is a replay. The day is a run loop; life events are interrupts with pre-written handlers; capacity exhaustion is admission control. (Paradigm source: OS kernel lens, I3.)

**What the learner experiences.** The same single question answered forever: "what now?" — and every answer is auditable to the events that produced it.

**Strengths.** Unbreakability by construction (invalid state = an event the projector refuses); perfect audit trail; recovery is structural, not designed case-by-case; the ledger/verdict loops fall out of the log for free.

**Costs/risks.** Heaviest paradigm in the engagement; judgment-heavy for a weaker executor (D8 violation risk); migration from mutable-row state needs a conversion pass; for a 19-day single-user campaign, replay-audit value is real but not the learner's top need; over-engineering gravity.

## Concept 2 — THE CONTRACT (mission control; the plan is computed, the learner navigates nothing)

**What it is.** The system is a contract between the learner and the campaign: *the app always knows the best next step given evidence, capacity, and remaining runway, and says it once, plainly.* One primary surface (Mission Control) routes the learner; the 28-route browse model becomes a read-only archive behind it. There is no seeded daily task calendar as source of truth: the day plan is **computed each morning** from goal + evidence + capacity scenario + phase policy, and re-derived on every interrupt (andon, missed day, gate result, capacity change). Blocks are the unit of execution; every block has a why, a quota, a success criterion, and an andon button. (Paradigm sources: kernel lens I3 + trading-desk daily mark I1 + manufacturing poka-yoke I4.)

**What the learner experiences.** Open app → one card: the next block, why it exists, how long, what done means → Start. Work. Close. The app re-derives. Nothing to navigate, nothing to remember, nothing to feel guilty about — stopping is a button, deviations are a form, and the plan absorbs both.

**Strengths.** Directly kills the dead-route/dead-end bug class (fewer surfaces, system-routed); kills the flat-calendar and re-anchor bug classes (computed plan, single anchor); serves a solo learner under time pressure (zero navigation cost); poka-yoke native (computed plans cannot reference missing routes because routes are a closed registry); fits the remaining timeline (the hard part — scheduler + projections — is well-understood engineering, not research).

**Costs/risks.** Throws away browse-ability the learner might occasionally want (mitigation: archive stays, redirects stay); computed plans need determinism-within-a-day or the queue shuffles mid-focus (mitigation: day-stable snapshots, explicit re-derivation); the learner loses the sense of "my plan" if re-derivation feels arbitrary (mitigation: every computed block shows its why; the morning plan is visible and skippable-with-reason).

## Concept 3 — THE INSTRUMENT (evidence-first cockpit)

**What it is.** The system is primarily a measurement instrument, secondarily a teacher. The learner's job is to produce evidence (timed attempts, mocks, deviation reports); the system's job is to convert evidence into a daily mark and a position decision on the remaining runway. Content is minimal and subordinate: the 67-question bank is a measuring stick, not a curriculum. Every screen is a gauge; the product IS the dashboard. (Paradigm source: trading-desk lens, I1.)

**What the learner experiences.** A cockpit: mark, trajectory, queue health, risk flags. Study happens outside; the instrument tells them what to study and whether it is working.

**Strengths.** Maximum honesty; smallest build (the measurement core is small); excellent for the correction phase where evidence already exists.

**Costs/risks.** Under-serves the learning side — this learner has a pristine database and an unverified baseline; measurement-first has little to measure in week one, and a 1590 goal needs skill instruction, not only gauges; the instrument tells you what is wrong more readily than what to do next; content-poor by design conflicts with the Foundation phase's real need.

---

## Stress test (against the discovered situation)

| Constraint | Kernel | Contract | Instrument |
|---|---|---|---|
| Solo learner, no tutor, must self-direct | Passes — but audits itself for the learner, who must trust the log | **Passes best** — one surface, one answer, zero navigation | Partial — gauges require a literate operator; no tutor to interpret them |
| 15 days remain; value must land DURING the campaign | Fails the timeline — heaviest build; slices are paradigm plumbing first | **Passes** — slice 1 (baseline+gate entry+next-action v2+honest timing) repairs the blockers within days; each later slice is learner-visible | Passes on size, fails on value shape — gauges without instruction serve a learner with nothing measured yet |
| Pristine DB, unverified baseline, day 5 | Neutral (replay starts empty) | **Passes** — baseline becomes the first computed input; the contract starts the moment evidence exists | Weak — nothing to mark yet |
| Existing learner data (near-zero) + safety floor | Migration = conversion pass (risk, low volume today but nonzero always) | **Passes** — additive v6; mutable rows keep working as archive; evidence log starts appending alongside | Passes (same additive path) |
| Local-first, single file, weaker executor builds it | Judgment-heavy; event sourcing is a subtle paradigm (D8 risk) | **Passes** — scheduler + projections are plain, testable functions; UI is fewer surfaces than today | Passes (smallest) |
| The real exam is near; design must serve the actual timeline | Build horizon exceeds the campaign | **Passes** — hot slice first, engine second, verdict last; the learner runs the remaining 15 days on the new contract | Partial — the verdict it would produce is the one thing missing until late |

## Selection: THE CONTRACT, synthesized deliberately

**Selected: Concept 2 (The Contract), with two components borrowed, not varied:**
- from Concept 1: the **append-only evidence/deviation log** as the single write path for learner output (not full event sourcing — mutable row-state remains for content and legacy records; the evidence log is the new authoritative stream the projections consume). This keeps the kernel's recovery/audit property where it pays (deviations, gates, marks) without the paradigm's cost everywhere.
- from Concept 3: the **daily mark + risk-off policy** as product behavior (trajectory computed from the evidence log; pre-written drawdown responses), not as a document.

**Why the winner won.** It is the only concept that serves all three hard facts at once: the learner's reality (solo, exhausted-by-default, 15 days left — needs zero-navigation and immediate value), the system's defect class (the census is a catalog of navigation dead-ends, stale static plans, and unrepresentable invariants — the Contract deletes those classes by construction), and the build reality (a weaker executor can implement a pure scheduler + projections + fewer surfaces; it cannot safely implement event sourcing under time pressure). The Instrument's honesty becomes the Contract's display rules; the Kernel's recovery becomes the Contract's interrupt handlers.

**Structural differences from the current system (gate: ≥2 required; three delivered):**

1. **The plan is computed, not seeded.** Today: `tasks` rows are the source of truth, static, date-hardcoded, re-anchor-fragile (F-date-2), flat-loaded (test.ts asserts 450–480 min every day). Under the Contract: the day plan is a pure derivation of (campaign anchor, goal, baseline, capacity scenario, phase policy, evidence state), snapshotted per day for stability, re-derived on interrupts. The static task table becomes an archive.
2. **One primary surface with system-routed navigation.** Today: 28 registered routes, the learner navigates, dead routes exist (`/review/errors`), deep-link params are ignored. Under the Contract: Mission Control is the only place work happens; everything else is a read-only archive behind it; the route surface is a closed registry enforced by CI diff.
3. **Evidence-first append-only stream.** Today: state is mutable rows; the mistake queue never drains; timing is fabricated (`timeMs: 30000`); closure is unrepresentable. Under the Contract: every learner output is an append-only evidence event (real measured time, verdict, deviation fields); queues are projections with explicit exit rules; closure is a recorded event, not an absence.

**Trade-offs written down (what the selection gives up):**
- Browse-ability: archive routes remain but are no longer the work surface; bookmarks/legacy redirects preserved (safety floor).
- Simplicity of the evidence log vs full event sourcing: recovery-by-replay is partial (projections can be rebuilt from evidence + content; legacy mutable state is not replayed). Accepted: full replay was never the need.
- One surface concentrates risk: if Mission Control is wrong, everything is wrong. Mitigation: the archive stays fully functional; the Contract is additive at the shell level, not a rewrite of every page in one slice.
- The learner loses "my hand-built calendar" ownership. Mitigation: the morning plan is visible, explainable (every block carries its why), and editable via logged commands (skip/defer/swap), never silently.

**Open question escalated to captain (not blocking):** the Campaign frame itself — the 19-day arc with day 8/15 mocks — was designed for a day-1 start. Day 5 has begun with zero recorded work. Does the remaining window re-anchor as "days 5–19 on the old arc" (mocks stay at day 8/15 = Dec 19/26, 3 and 10 days out) or does the Contract re-cut the remaining 15 days as a new arc (baseline today, one mid-campaign gate, one final gate, deadline Dec 31)? The design supports both (the arc is policy data, not code); the default in this plan is **re-anchor-forward: keep the old arc's day numbers as the learner's identity, but compute the remaining work from today's evidence** — flagged as D-ULTRA-1 in decisions.md.