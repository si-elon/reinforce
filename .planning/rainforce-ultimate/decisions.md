# decisions.md — decision log (P9 / §7)

Format per decision: context → options → selection → rationale → evidence link → confidence → user-confirmation flag. Confidence: high = verified evidence; med = reasoned judgment on verified facts; low = assumption. `CONFIRM` flags a decision the captain may override.

## Design decisions (this engagement)

### D-ULTRA-1 — Campaign frame for the remaining window: re-anchor-forward (default)
- **Context:** The 19-day arc (mocks day 8/15, taper day 19) was designed for a day-1 start. Day 5 began with zero recorded work (findings.md §4). The learner's identity is "the 19-day campaign"; the reality is 15 unstarted days against Dec 31.
- **Options:** (a) re-anchor-forward — keep day numbers as identity, compute remaining work from today's evidence, baseline gate fires immediately; (b) re-cut — new 15-day arc with new gate placement; (c) keep the static arc untouched.
- **Selection:** (a) re-anchor-forward, with (b) available as a policy-pack swap (the arc is data, not code).
- **Rationale:** Preserves the learner's mental model and the existing acceptance semantics; (c) is impossible (the arc's day-1 premise has elapsed); (b) discards the learner's identity for a cosmetic gain. The baseline gate (NL8) makes (a) honest: calibration starts today, not at day 1.
- **Evidence:** findings.md §2/§4; concepts.md open question; task_plan §3 NL8.
- **Confidence:** med. **CONFIRM — captain may choose (b); the design supports both without rework.**

### D-ULTRA-2 — Stack stays Bun/TypeScript/SQLite/Preact (authority grant exercised, not inherited)
- **Context:** §1.3 grants leaving the ecosystem entirely (any language/framework/storage). The rival inherited the stack by doctrine (D7).
- **Options:** (a) stay on the proven stack; (b) rewrite the engine in Rust/Go/Python; (c) replace the frontend.
- **Selection:** (a).
- **Rationale:** The stress test (concepts.md) is decisive: 15 days remain, the build is executed by a weaker agent (D8), and the bottleneck is engine behavior, not runtime. The stack is verified sound (findings.md §7: security model, migration discipline, tested suite). Track B's designer, seeing the evidence, re-invents this stack — that is the Two-Track Rule test, passed with eyes open.
- **Evidence:** concepts.md stress test; findings.md §7; challenge_sweep.md (stack rows).
- **Confidence:** high. No confirmation needed (this is the engagement's own judgment call, recorded for transparency).

### D-ULTRA-3 — Seven-questions test operationalized
- **Context:** F14 requires a seven-questions test per screen; the master prompt names it but does not enumerate the questions.
- **Selection:** The seven questions in ui_spec.md §5 (engine job / loudest action / n-source labels / 10-second action / no dead ends / a11y / loop-dependency).
- **Rationale:** Each question maps to a census defect class or a prime directive (D5/D7/honesty); a screen failing any is reworked or removed.
- **Confidence:** high (as an operationalization); it is a design decision, labeled as such.

### D-ULTRA-4 — Target version 2.1.2 (patch from 2.1.1; captain-selected)
- **Context:** Current 2.1.1 (verified). Master prompt: semver by ambition — patch for data/fix-level, minor for feature builds, major for re-conceptions. The prompt's heuristic initially selected 3.0.0 (major, re-conception).
- **Selection:** 2.1.2.
- **Rationale:** The captain's explicit version selection (2026-12-16: "it's not three point zero... two come from two point one point one, this is a patch number") supersedes the prompt's ambition heuristic: the next version is a patch increment from base 2.1.1. The re-conception's ambition is carried by the 10x ledger (task_plan §12), not by the version number. Data compatibility is preserved by additive migration either way.
- **Confidence:** high (captain decision; recorded verbatim in scope).

### D-ULTRA-5 — Selection: The Contract, synthesized
- **Context:** Three concepts generated (Kernel / Contract / Instrument); gate requires structural difference ≥2.
- **Selection:** The Contract, with the evidence log (from Kernel) and daily mark (from Instrument) as borrowed components — not variations of the winner.
- **Rationale:** Only the Contract passes all six stress-test constraints simultaneously; the synthesis takes the kernel's recovery property and the instrument's honesty where they pay, without their paradigm costs. Three structural differences delivered (task_plan §12 / concepts.md).
- **Confidence:** high.

### D-ULTRA-6 — Light-theme accent darkened to #3565c0
- **Context:** Token palette measured: `#3b6fd4` on canvas = 4.40:1, fails WCAG 2.2 AA for normal text (research.md N1, scripted).
- **Options:** keep and restrict accent to large text; darken; redesign palette.
- **Selection:** Darken to `#3565c0` (5.14:1 on canvas; white-on-accent 5.56:1). Dark theme untouched (all pairs ≥5.66:1).
- **Rationale:** Cheapest fix that makes every existing accent usage AA-compliant; no palette redesign.
- **Confidence:** high (computed). **CONFIRM — cosmetic, reversible.**

### D-ULTRA-7 — Learner-facing vocabulary: "tribunal" → deviation review; "checkpoint" → gate; "mistake library" → deviation queue
- **Context:** Census found blame-framed vocabulary contradicting blameless capture (HRO lens, paradigms.md lens 2) and two words for one concept.
- **Selection:** Rename learner-facing copy only; table names (`tribunal_items`, `gate_runs`) stay for migration stability.
- **Rationale:** Capture quality depends on blamelessness (paradigms.md I2/insight); a judicial "tribunal" suppresses the cause fields the loop needs. Table stability avoids destructive migration.
- **Confidence:** high.

### D-ULTRA-8 — Mastery rule replaced by satisfiable "proven" rule + seed-time assertion
- **Context:** F-hard: the hard≥1 clause is unreachable for all 17 Math topics (zero Math Hard items, practice.ts:56) — the mastery state is partially fictional.
- **Options:** (a) write 17+ new Hard Math items now; (b) weaken the rule; (c) satisfiable rule (in-app hard OR logged external hard OR equivalent) + seed-time assertion that every topic's rule is satisfiable (I-9).
- **Selection:** (c), with a labeled original hard-tier content pack (ULT-017) raising in-app supply.
- **Rationale:** (b) lies about rigor; (a) alone doesn't fix the representability of the failure; (c) makes the unreachable state unrepresentable and keeps the rigor honest.
- **Confidence:** high.

### D-ULTRA-9 — Vocabulary quota computed, not fixed 20/day
- **Context:** 20 new words/day × 19 = 380 is a constant volume inside an 8h day; periodization lens says volume must trade off against intensity phases and capacity.
- **Selection:** Quota derived from capacity scenario + phase policy (policy pack); the 380-word bank stays as content.
- **Rationale:** The bank is verified (380 unique); the quota was the assumption, not the content.
- **Confidence:** high.

### D-ULTRA-10 — Rival's skill_nodes/skill_edges tables killed; skill graph derived from topics
- **Context:** The rival designed two graph tables and never shipped them; 26 topics already carry skills + prerequisites.
- **Selection:** Derive the ordering graph from `topics`; no new tables.
- **Rationale:** Two tables and a seed pack for data that already exists is the over-engineering the challenge sweep exists to kill; a weaker executor maintains one source, not three.
- **Confidence:** high.

### D-ULTRA-11 — S0 (hot slice) must land before Dec 19 (day-8 checkpoint)
- **Context:** The learner physically cannot record the day-8 Bluebook checkpoint (F-mock-entry) and has no baseline (NL8 missing). Day 8 = 3 days out.
- **Selection:** Timeline-driven ordering: ULT-002/003 (and the rest of S0) precede everything else; S1–S4 follow mid-campaign.
- **Rationale:** The master prompt's binding constraint ("the real exam is near in time"); the minimum acceptable outcome is a system that hears the learner's scores.
- **Confidence:** high. **CONFIRM — dates derive from the single anchor; if the admission ticket re-anchors the deadline, S0 ordering holds relative to the gates.**

### D-ULTRA-12 — Evidence stream is insert-only from application code
- **Context:** 10x-2 requires an authoritative append-only stream; restore/reset must remain possible.
- **Selection:** App writes INSERT-only; UPDATE/DELETE on evidence occur only inside backup-restore and reset transactions, both logged (`import_restore`/reset events).
- **Rationale:** Preserves auditability while keeping the safety floor's restore paths working.
- **Confidence:** high.

### D-ULTRA-13 — IELTS full-mock entry must be component-complete; edits preserve unsent components
- **Context:** Census found the single-band form cannot record a full mock and that editing destroys component scores (ielts.ts:99-102 replace semantics).
- **Selection:** Server refuses partial full-mock writes (422/400 with the missing components listed); edit semantics merge (unsent components preserved); form is component-complete.
- **Rationale:** Poka-yoke (I4): the data-loss hazard becomes unrepresentable instead of documented.
- **Confidence:** high.

### D-ULTRA-14 — Learning-science citations labeled UNVERIFIED (access failure), no effect-size dependency
- **Context:** PubMed re-check hit a cookie wall (research.md §C); the rival's LS4–LS6 were already flagged conservative.
- **Selection:** Cite the mechanisms as inherited rationale, labeled `UNVERIFIED — access failed on 2026-12-16`; no load-bearing decision depends on an effect size.
- **Rationale:** §6 anti-fabrication hard rule; honesty is structural.
- **Confidence:** high (as a labeling decision).

### D-ULTRA-15 — Andon is never a confirm-wall, never danger-red
- **Context:** F19 (andon suppressed by guilt UX) is a new failure mode; the manufacturing lens makes stopping honored.
- **Selection:** One-tap andon, calm token, decision-framed confirmation copy; recovery is presented as the plan working.
- **Confidence:** high.

### D-ULTRA-16 — Dead v5 columns stay inert; cleanup is post-campaign and explicitly confirmed
- **Context:** 21 dead columns exist (findings.md §6); dropping them is destructive-adjacent and buys nothing during the campaign.
- **Selection:** Leave inert (archive); post-campaign cleanup migration, explicitly confirmed, on the backlog (implementation_roadmap §9).
- **Rationale:** Zero destructive paths during the build (P7 gate); the learner's remaining 15 days are not the time for schema cosmetics.
- **Confidence:** high.

### D-ULTRA-17 — README IELTS-mock-date claim corrected to day-number form
- **Context:** F-date-1: README says "December 18 external IELTS full mock"; day 12 = Dec 23 under the current anchor (stale from the old Dec-7 anchor).
- **Selection:** Docs state day numbers + anchor derivation ("day 12 of the campaign anchor"), never bare calendar dates that drift on re-anchor; the stale line is fixed in ULT-023.
- **Rationale:** The re-anchor bug class (F-date-2) recurs wherever calendar logic is hardcoded in prose or code.
- **Confidence:** high.

## Open questions carried to the captain (master prompt §3.5/§3.6 — not blocking; defaults applied)

| # | Question | Default applied | Status |
|---|---|---|---|
| Q-A1 | Real SAT baseline (total + splits)? | None assumed; NL8 baseline gate mandatory on first run; posture labels honest about the gap | **Captain-held** |
| Q-A2 | Real IELTS component bands? | None assumed; baseline capture at first IELTS assessment; self-assessed labeled provisional | **Captain-held** |
| Q-A3 | True daily capacity? | 8h default scenario A8; B6/C5 protected-core scenarios pre-written in policy pack | **Captain-held** |
| Q-A4 | SAT admission-ticket date? | Dec 31 kept as learner-reported, unverified, editable; never presented as official; deadline_verified gate exists | **Captain-held** |
| Q-A5 | Bluebook full-length test count? | Assumed 4 (master prompt); design degrades gracefully regardless (F4); day-8/15 gates hold on any supply ≥2 | **Captain-held** |
| Q-A6 | IELTS Writing/Speaking: external assessor or self-assessed? | Self-assessed assumed, labeled provisional (rival's D-003 Q6 default inherited) | **Captain-held** |
| Q-D1 | Campaign frame: re-anchor-forward vs new arc (D-ULTRA-1) | Re-anchor-forward | **CONFIRM** |
| Q-D2 | Light accent darkening (D-ULTRA-6) | #3565c0 | **CONFIRM** (cosmetic) |

No question blocks the plan; every default is labeled and every one is overridable by the captain without rework.