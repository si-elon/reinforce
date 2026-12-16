# ui_spec.md — visual system for Rainforce 2.1.2 (P6 / §7.6, D7)

Principle: beauty is a requirement; vanity is banned. Every screen serves an engine function (task_plan §6 F14 seven-questions test). The proven token system stays; two evidence-based fixes land first; the work surface becomes one.

## 1. Tokens (src/design/tokens.css — keep, with fixes)

**Keep:** the two-theme token set, `[data-theme]` switching, density + text-size variants, `prefers-reduced-motion` block, `--focus-ring`, spacing/type scales. Verified present and coherent (findings.md §7).

**Fix 1 — light accent contrast (WCAG 2.2 AA).** Computed (research.md N1, `/tmp/opencode/rf-contrast.ts`): `--accent: #3b6fd4` on `--canvas: #f4f6fa` = **4.40:1 — fails AA for normal text** (passes 3:1 for large text/UI components only). Replace with `--accent: #3565c0` → **5.14:1** on canvas, white-on-accent 5.56:1 (AA). Dark theme passes everywhere (min 5.66:1) — untouched. All accent-as-text usages (links, kickers on canvas, badge text) inherit the fix; accent-as-fill (buttons) already passed 3:1 and keeps passing.

**Fix 2 — type scale discipline.** The 27 inline `font-size:24px` h1s across 8 page files become `var(--text-xl)`; no new inline font sizes; `--text-*` tokens are the only sizes (the token file already declares them — the pages just bypassed them).

**Add:** `--sterile-bg` (the block-runner backdrop — same canvas, reduced chrome), `--andon` (a distinct, calm token for the stop-line action — never danger-red; stopping is honored, not alarming), motion durations reuse `--t-fast/med/slow`.

## 2. Components (src/ui + src/design/components.css — keep the set, add five)

**Keep (re-earned):** Card, StatCard, Badge, Progress, Button variants, Drawer, Dialog, Toast, Skeleton, EmptyState, Table, Pagination, SearchInput, Select, Input, Tabs, ChartLine/Bar/Donut, CommandPalette, icons — all consistent across pages today (visual-consistency sweep, loop_census.md).

**Add:**

| Component | Job | Contract |
|---|---|---|
| **MissionCard** | The one next action | title, why (evidence line), kind badge, duration, quota, success-criteria checklist, Start/Resume primary, Defer-with-reason secondary, fallback CTA when a dependency is missing (e.g. no Bluebook → labeled section simulation). States: ready/active/paused/blocked(gate)/recovery/complete. |
| **BlockRunner** | Work inside a block, sterile | One question or one task at a time; progress x/N; quota meter; honest timer (server-anchored); confidence prompt on submit (learning mode); sterile mode in exam: no palette, no nav affordances, no toasts except timer-end/critical; andon always reachable (1 tap). |
| **DeviationForm** | Blameless capture | Cause-type chips (conceptual/procedural/misread/pacing/guessing/external), one-sentence "what I'll do differently" (required), correction-rule field; copy frames system cause, never blame ("what made this happen?" not "why did you fail?"); submit schedules the re-quiz. Cannot submit empty (poka-yoke). |
| **GateCeremony** | Checkpoint in, decision out | Pre-flight checklist (device, timer, quiet, source); score entry component-complete per kind (full-mock requires all five IELTS components — the form cannot under-fill); decision banner: band + contingency preview listing the exact block changes; Apply logs. |
| **MarkGauge** | The daily mark | Minutes planned/actual, items by difficulty with n, rolling accuracy with n, queue health, risk flags; every figure carries its n/source (invariant I-8). |

**Andon button:** always-visible, one tap, calm token, confirmation is a decision statement ("Line stopped. Recovery mode: gates, corrections, and due reviews stay. Everything else is deferred — that's the plan working, not you failing."). Never a confirm-dialog wall; never red.

## 3. Screens (per-screen specs)

### 3.1 Mission Control (`/` — the primary surface)
- **Layout:** day header (day N of arc, phase, date from single anchor, deadline badge with verified/unverified state) → MissionCard (the one next action) → day progress (admitted blocks closed/total, deferred list visible) → compact mark strip (today's mark so far) → due-queue glance (deviations / reviews counts, each tappable to its archive view).
- **Behavior:** Start opens BlockRunner; Defer logs a reason and re-derives; gate-due state replaces the card with the gate ceremony entry (blocked=true styling — the system says why it is blocking).
- **States:** no baseline (first run) → the card IS the baseline gate (NL8) with an honest "everything downstream calibrates from this" line; recovery mode → banner + protected-core card; day complete → close-out card (mark + verdict link on final day).
- **A11y:** one landmark main; the card is the first focusable element; keyboard: Enter starts, D defers, S stops (andon) — all discoverable via the palette.

### 3.2 Block Runner (`/practice/session/:id` reused; sterile variant)
- Question/task focus; progress + quota; honest timer; verdict reveal per question (learning) or nothing until submit (exam); confidence chips; per-question flag/return; End-session always available and logged (aborted ≠ failed).
- Sterile mode (exam/gate blocks): chrome off — no sidebar, no palette trigger, no toasts; only the clock, the item, and the andon. Reduced-motion honored; no animation during blocks.

### 3.3 Deviation Review (`/review/deviations` — the real tribunal)
- Queue: open deviations with age, cause chips, recurrence count; each opens the capture form (if incomplete) or the re-quiz ladder state (rung, clean streak, next due).
- Closure view: cleared items with their evidence trail (the 2-clean/2-rung record) — the queue visibly drains; clear-rate and recurrence stats at top (MarkGauge family).

### 3.4 Gate Ceremony (dialog over Mission Control)
- Checklist → score entry (source selector: Bluebook/paper/QB-session/simulation, each labeled; component-complete per kind) → decision banner (band vs target, contingency preview with exact changes) → Apply (logs) or Defer (reason required). Immutable record link.

### 3.5 Ledger (`/ledger`)
- Daily marks as a series; trajectory vs goal line (baseline-anchored, labeled projected with confidence by n); queue health over time; risk-off history (which triggers fired, what happened); external-supply ledger (what was logged outside the app). Every figure carries n/source.

### 3.6 Verdict (final-day report)
- The campaign's story: baseline → gates → trajectory → clear-rate → capacity reality → IELTS byproduct coverage → honest projection band → cycle decision. One page, every number traceable, printed/exportable.

### 3.7 Archive screens (keep as-is, read-only)
- Plan/day detail, SAT workspace, IELTS workspace, Analytics, History, Resources, Data, Settings, Inspect. Fixed in place: deep-link params honored (`?topic=`), IELTS mission routes by id, IELTS forms component-complete, Settings loses the stray dead POST, versions single-source. They stay fully browsable — the archive is a feature (safety floor: bookmarks work).

## 4. Copy rules (honesty as visible design — inherited from rival, extended)

- "recorded" for actual scores; "projected/estimated" for model outputs, always with n and confidence.
- Source labels everywhere: Bluebook / CB Question Bank (external) / original app item / self-assessed IELTS (provisional).
- Never "on track for 1590" without baseline + evidence age; never a date presented as official without `deadline_verified`.
- Recovery copy is decision-framed, never failure-framed (andon, missed days, partial days).
- No dark patterns: no streak shame, no guilt counters, no red for stopping.

## 5. Seven-questions test (design decision D-ULTRA-3: operationalized per screen; F14's gate)

Per screen: (1) What is its one engine job? (2) What is the loudest next action? (3) Does every number carry n/source/label? (4) Can the learner act within 10 seconds of understanding? (5) Does every link/param/deep-link lead somewhere real? (6) Keyboard + screen-reader complete, WCAG 2.2 AA? (7) If removed, would any loop break? — a screen failing any question is reworked or removed.

| Screen | Q1 job | Q2 loudest action | Q3 n/source | Q4 <10s to act | Q5 no dead ends | Q6 a11y | Q7 loop breaks if removed | Pass |
|---|---|---|---|---|---|---|---|---|
| Mission Control | route the learner | Start/Resume block | yes (mark strip) | yes — one card, one CTA | yes (all routes registry-checked) | yes (first-focus card, keys) | NL1/NL4/NL6 | YES |
| Block Runner | execute + measure | answer/submit | yes (timer/progress) | yes | yes (End logged) | yes (sterile mode keeps essentials focusable) | NL1/NL2 | YES |
| Deviation Review | close corrections | re-quiz / capture | yes (clear-rate, n) | yes | yes | yes | NL3 | YES |
| Gate Ceremony | record truth + decide | enter score | yes (source labels) | yes | yes | yes (component-complete form) | NL4/NL8 | YES |
| Ledger | mark the book | read today's mark | yes (all figures) | yes | yes | yes | NL5/NL7 | YES |
| Verdict | close the campaign | read + decide cycle | yes | yes | yes | yes | NL7 | YES |
| Archive (plan/sat/ielts/analytics/data/settings) | reference + legacy work | per-screen | yes (fixed: denominators honest) | yes | yes (params honored; mission routes by id) | yes (existing a11y kept) | no loop depends solely on it — it is archive, which is why it stays read-only | YES (as archive) |

## 6. Ranked changes (by learner-outcome impact)

1. **Mission Control + MissionCard** — removes navigation cost entirely; the single loudest action. (Also fixes the dead-route class at the surface level.)
2. **Gate ceremony + score entry front door** — the blocker: today the learner literally cannot record a checkpoint (F-mock-entry) or a baseline (NL8 missing).
3. **BlockRunner sterile mode + honest timing** — measured work, protected focus; kills the fabricated-pace class.
4. **Deviation Review + capture** — the correction loop the 1590 target depends on (L2 was MISSING).
5. **Ledger + daily mark** — trajectory honesty; the trading-desk insight as product.
6. **Andon + recovery banners** — the humane stop; burnout/missed-day responses become product behavior (F7/F8).
7. **Accent contrast + type-token fixes** — WCAG 2.2 AA correctness (evidence-based, cheap).
8. **IELTS poka-yoke forms + mission routes** — closes the data-loss hazard and the 17 dead pages.
9. **Verdict report** — the campaign's promise kept at the end.
10. **Version single-source + registry CI gates** — invisible to the learner; keeps everything above from drifting (F20/F21).