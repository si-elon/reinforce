// Pure scheduler (ULT-010): `decide(state, clock) -> NextAction`.
//
// The scheduler is a pure function of campaign state + evidence projections +
// the clock. It emits exactly one next action, chosen in strict priority order:
//   gate > deviation > review > plan > recovery.
//
// Every route it emits resolves through the client redirect map to a
// registered route (invariant I-1); nothing here is impure, so it is
// unit-tested as the spec (six scenarios: baseline-missing, gate-due,
// deviations-pending, review-due, normal, recovery).
//
// Admission control (admitBlocks) selects which candidate blocks fit the
// day's capacity under the active load curve, protected core first. The
// interrupt handlers (andon, missed day, capacity shortfall, sleep trigger)
// are pure handlers returning the { trigger, reason } used for a logged
// re-derivation (see domain/blocks.ts).

export type PriorityClass = "gate" | "deviation" | "review" | "plan" | "recovery";

export type NextActionKind =
  | "baseline_diagnostic"
  | "checkpoint"
  | "deviation_review"
  | "review"
  | "task"
  | "recovery"
  | "complete";

export type NextAction = {
  day: number;
  kind: NextActionKind;
  blockId: string;
  title: string;
  why: string;
  durationMin: number;
  quota: { items?: number; minutes?: number };
  successCriteria: string[];
  route: string;
  inputs: Record<string, any>;
  blocked: boolean;
  priorityClass: PriorityClass;
  fallback?: { title: string; route: string; why: string };
};

export type Block = {
  id: string;
  kind: "gate" | "deviation_review" | "review" | "task" | "practice" | "revision" | "vocabulary" | "mock";
  title: string;
  why: string;
  durationMin: number;
  plannedItems?: number;
  plannedMinutes?: number;
  successCriteria: string[];
  route: string;
  inputs: Record<string, any>;
  blocked?: boolean;
  fallback?: { title: string; route: string; why: string };
  /** Protected core: always admitted, never deferred (load-curve protected core). */
  protected: boolean;
};

export type GateRun = { day: number; gateKind: string; scored: boolean };

export type Recovery = { active: boolean; reason?: string } | null;

export type DecideState = {
  day: number;
  now: string;
  baseline: { total: number; rw: number; math: number; source: string; at: string } | null;
  gateDays: number[];
  gateRuns: GateRun[];
  openTribunal: number;
  dueTopics: number;
  vocabDue: number;
  admitted: Block[];
  closed: string[];
  active: string | null;
  capacityMinutes: number;
  loadCurve: "A8" | "B6" | "C5";
  recovery: Recovery;
};

export type Clock = { now: string };

export type Interrupt = { trigger: string; reason: string };

// ---- the pure decision ------------------------------------------------------

export function decide(state: DecideState, clock: Clock): NextAction {
  const { day } = state;

  // ---- 1. GATE — gates are never silently skipped (invariant I-5) ---------
  const baselineMissing = state.baseline === null;
  const day1Gate = baselineMissing;
  const scoredToday = (d: number) => state.gateRuns.some((g) => g.day === d && g.scored);
  const overdueGate = state.gateDays
    .filter((gateDay) => gateDay <= day)
    .some((gateDay) => !scoredToday(gateDay));
  const gateDue = overdueGate;

  if (day1Gate) {
    return {
      day, kind: "baseline_diagnostic", blockId: `gate-day-${day}`,
      title: "Run baseline diagnostic",
      why: "Baseline is missing; quotas and trajectory cannot be honest without it.",
      durationMin: 134, quota: { items: 98 },
      successCriteria: ["Complete timed full diagnostic", "Record total/RW/Math and source", "Log misses into error loop"],
      route: "/data", inputs: { day, baseline: true }, blocked: true, priorityClass: "gate",
      fallback: { title: "Section simulation (non-adaptive)", route: "/practice/exam", why: "Use only if a Bluebook full test is unavailable; label it non-adaptive." },
    };
  }
  if (gateDue) {
    return {
      day, kind: "checkpoint", blockId: `gate-day-${day}`,
      title: `Run Day ${day} checkpoint gate`,
      why: "Protected checkpoint is due; scheduler blocks normal progression until recorded.",
      durationMin: 134, quota: { items: 98 },
      successCriteria: ["Complete timed checkpoint", "Record score and source", "Log misses into error loop"],
      route: "/analytics/mocks", inputs: { day }, blocked: true, priorityClass: "gate",
      fallback: { title: "Section simulation (non-adaptive)", route: "/practice/exam", why: "Use only if a Bluebook full test is unavailable." },
    };
  }

  // ---- 2. DEVIATION — open corrections must clear before new volume -------
  if (state.openTribunal > 0) {
    return {
      day, kind: "deviation_review", blockId: `tribunal-day-${day}`,
      title: "Clear deviation queue",
      why: `${state.openTribunal} open deviation(s) need cause, correction rule, and re-quiz before new volume.`,
      durationMin: 30, quota: { items: Math.min(10, state.openTribunal) },
      successCriteria: ["Record cause + correction rule", "Re-quiz missed items", "Close only after the exit rule"],
      route: "/review/deviations", inputs: { openTribunal: state.openTribunal }, blocked: false, priorityClass: "deviation",
    };
  }

  // ---- 3. REVIEW — due SRS topics and vocabulary first --------------------
  if (state.dueTopics + state.vocabDue > 0) {
    return {
      day, kind: "review", blockId: `review-day-${day}`,
      title: "Clear due reviews (SRS)",
      why: `${state.dueTopics} topic review(s) and ${state.vocabDue} vocab item(s) are due.`,
      durationMin: 30, quota: { items: state.dueTopics + state.vocabDue },
      successCriteria: ["Complete due reviews first", "Log misses as error events"],
      route: state.vocabDue > 0 ? "/revision/vocabulary?due=true" : "/revision",
      inputs: { dueTopics: state.dueTopics, vocabDue: state.vocabDue }, blocked: false, priorityClass: "review",
    };
  }

  // ---- resume an in-flight block before starting new work ------------------
  if (state.active) {
    const block = state.admitted.find((b) => b.id === state.active);
    if (block) {
      return { ...block, day, blocked: false, priorityClass: "plan", kind: "task", blockId: block.id };
    }
  }

  // ---- 4. PLAN — next admitted, unclosed block -----------------------------
  const next = state.admitted.find((b) => !state.closed.includes(b.id));
  if (next) {
    return { ...next, day, blocked: false, priorityClass: "plan", kind: "task", blockId: next.id };
  }

  // ---- 5. RECOVERY — nothing left to do today ------------------------------
  if (state.recovery?.active) {
    return {
      day, kind: "recovery", blockId: `recovery-day-${day}`,
      title: "Recovery mode — protected core only",
      why: state.recovery.reason || "The day is running in recovery; protected core takes priority, everything else is deferred.",
      durationMin: 0, quota: {},
      successCriteria: ["Rest; protected core (gate, correction, due review) takes priority"],
      route: "/mission", inputs: {}, blocked: false, priorityClass: "recovery",
    };
  }

  return {
    day, kind: "complete", blockId: `day-${day}-complete`,
    title: `Day ${day} complete`,
    why: "All admitted blocks for the day are closed.",
    durationMin: 0, quota: {},
    successCriteria: ["Rest; review only if needed."],
    route: "/plan", inputs: {}, blocked: false, priorityClass: "plan",
  };
}

// ---- admission control ------------------------------------------------------

// Blocks admitted to the day under the active load curve. Protected-core
// blocks (gate, deviation review, due review, anchor lessons) are always
// admitted; volume blocks are greedily admitted until capacity is exhausted.
// Pure: no database, no clock.
export function admitBlocks(opts: {
  candidates: Block[];
  capacityMinutes: number;
  loadCurve: "A8" | "B6" | "C5";
}): { admitted: Block[]; deferred: Block[] } {
  const { candidates, capacityMinutes } = opts;
  const protectedKinds = new Set(["gate", "deviation_review", "review"]);
  const protectedBlocks = candidates.filter((b) => protectedKinds.has(b.kind) || b.protected);
  const volumeBlocks = candidates.filter((b) => !protectedKinds.has(b.kind) && !b.protected);

  const admitted: Block[] = [...protectedBlocks];
  let used = protectedBlocks.reduce((sum, b) => sum + (b.durationMin || 0), 0);
  for (const b of volumeBlocks) {
    const minutes = b.durationMin || 0;
    if (used + minutes <= capacityMinutes) {
      admitted.push(b);
      used += minutes;
    }
  }
  const admittedIds = new Set(admitted.map((b) => b.id));
  const deferred = candidates.filter((b) => !admittedIds.has(b.id));
  return { admitted, deferred };
}

// ---- interrupt handlers (pure) ----------------------------------------------

// Andon: stopping the line is always honored. The reason is free-form.
export const andonHandler = (reason?: string): Interrupt => ({
  trigger: "andon",
  reason: reason || "Learner stopped the line.",
});

// Missed day detected at next open: no silent carry-forward.
export const missedDayHandler = (): Interrupt => ({
  trigger: "missed_day",
  reason: "No work was logged for the day; recovering without silent carry-forward.",
});

// Capacity shortfall: admitted-block completion below threshold.
export const capacityShortfallHandler = (): Interrupt => ({
  trigger: "capacity",
  reason: "Admitted-block completion fell below threshold for two consecutive days; reduced-capacity mode.",
});

// Sleep trigger: burnout pre-warning.
export const sleepTriggerHandler = (): Interrupt => ({
  trigger: "sleep",
  reason: "Sleep below threshold on two of the last three days; low-load day.",
});

// Map an interrupt to a recovery load curve.
export function recoveryLoadCurve(trigger: string): "A8" | "B6" | "C5" {
  if (trigger === "sleep" || trigger === "capacity") return "C5";
  if (trigger === "missed_day") return "B6";
  return "B6"; // andon / manual: reduced load, protected core
}

// Build a recovery state object for DecideState.
export function recoveryState(trigger: string, reason: string): Recovery {
  return { active: true, reason, loadCurve: recoveryLoadCurve(trigger) };
}
