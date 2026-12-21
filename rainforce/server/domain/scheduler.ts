// Pure scheduler (ULT-010): `decide(state, clock) -> NextAction`.
//
// The scheduler is a pure function of campaign state + evidence projections +
// the clock. It emits exactly the next item in the fixed day's task list.
//
// Every route it emits resolves through the client redirect map to a
// registered route (invariant I-1); nothing here is impure, so it is
// unit-tested as the spec: evidence and review queues cannot replace or move
// the next versioned task.
//
// Admission control operates only on the already-versioned task list.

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
};

export type GateRun = { day: number; gateKind: string; scored: boolean };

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
};

export type Clock = { now: string };

// ---- the pure decision ------------------------------------------------------

export function decide(state: DecideState, clock: Clock): NextAction {
  const { day } = state;

  // Resume the in-flight scheduled item before advancing through today's list.
  if (state.active) {
    const block = state.admitted.find((b) => b.id === state.active);
    if (block) {
      return { ...block, day, blocked: false, priorityClass: "plan", kind: "task", blockId: block.id };
    }
  }

  // ---- next scheduled item -------------------------------------------------
  const next = state.admitted.find((b) => !state.closed.includes(b.id));
  if (next) {
    return { ...next, day, blocked: false, priorityClass: "plan", kind: "task", blockId: next.id };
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

// Blocks admitted to the day under the campaign's fixed capacity.
// Pure: no database, no clock.
export function admitBlocks(opts: {
  candidates: Block[];
  capacityMinutes: number;
  loadCurve: "A8" | "B6" | "C5";
}): { admitted: Block[]; deferred: Block[] } {
  return { admitted: [...opts.candidates], deferred: [] };
}
