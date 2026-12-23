// Verdict report (ULT-019, NL7) — the campaign's whole story in one page:
// baseline → gates → trajectory → deviation clear-rate → capacity reality →
// IELTS byproduct coverage → honest projection → cycle decision.
//
// The verdict is assembled from evidence and projections only (never a
// parallel record system), every number carries its n/source (I-8), and the
// stored row is immutable: a produced verdict is a frozen receipt, never
// updated. The projection is labeled as a projection with confidence by n;
// with too little evidence the honest outcome is "insufficient" — no
// forecast is manufactured.
import { randomBytes } from "node:crypto";
import { now } from "../http/respond.ts";
import { readBaselineRow } from "./campaign.ts";
import { currentDay } from "./plan.ts";
import { trajectory } from "./ledger.ts";
import { IELTS_MISSIONS } from "../../data/ielts.ts";
import { dateInConfiguredTimeZone } from "./dates.ts";

const all = (db: any, sql: string, ...args: any[]) => db.prepare(sql).all(...args);
const get = (db: any, sql: string, ...args: any[]) => db.prepare(sql).get(...args);
const hasTable = (db: any, t: string) => Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(t));

export type VerdictDecision = "carry-forward" | "rest" | "re-plan" | "insufficient";

// Whether producing a verdict is allowed now. Final campaign day (day 19) or
// the campaign deadline allow it; earlier, only an explicit manual verdict.
export function verdictGate(db: any, manual: boolean): { allowed: boolean; reason: string } {
  const day = currentDay(db);
  const settings = get(db, "SELECT * FROM settings WHERE id=1") as any;
  const deadline = String(settings?.deadline || "");
  const todayIso = dateInConfiguredTimeZone();
  if (manual) return { allowed: true, reason: "manual verdict" };
  if (day >= 19) return { allowed: true, reason: "final campaign day" };
  if (deadline && todayIso >= deadline) return { allowed: true, reason: "campaign deadline reached" };
  return { allowed: false, reason: `verdict closes the campaign; day ${day} of 19 is not the final day — use { manual: true } to produce an early verdict` };
}

// Assemble the verdict payload. Pure function of the database state —
// recomputing it over unchanged evidence yields an identical payload
// (rebuild determinism, NL7). created_at lives on the row, not the payload.
export function buildVerdict(db: any): any {
  const settings = get(db, "SELECT * FROM settings WHERE id=1") as any;
  const day = currentDay(db);
  const traj = trajectory(db);
  const baseline = readBaselineRow(db);

  // gates: every recorded gate run, in campaign order.
  const gates = hasTable(db, "gate_runs")
    ? all(db, "SELECT day, gate_kind, source, total_score, rw_score, math_score, passed, band, contingency, created_at FROM gate_runs ORDER BY day, created_at").map((g: any) => ({
        day: Number(g.day), kind: String(g.gate_kind || "gate"), source: g.source ? String(g.source) : null,
        total: Number.isFinite(Number(g.total_score)) ? Number(g.total_score) : null,
        rw: Number.isFinite(Number(g.rw_score)) ? Number(g.rw_score) : null,
        math: Number.isFinite(Number(g.math_score)) ? Number(g.math_score) : null,
        passed: g.passed === null ? null : Boolean(g.passed),
        band: g.band ? String(g.band) : null, contingency: g.contingency ? String(g.contingency) : null,
        recordedAt: String(g.created_at),
      }))
    : [];

  // deviation clear-rate: tribunal items opened vs closed (exit-rule closures).
  let tribunal: any = { opened: 0, closed: 0, open: 0, rate: null, note: "no tribunal rows to evaluate" };
  if (hasTable(db, "tribunal_items")) {
    const opened = Number((get(db, "SELECT COUNT(*) AS n FROM tribunal_items") as any).n || 0);
    const closed = Number((get(db, "SELECT COUNT(*) AS n FROM tribunal_items WHERE status='closed'") as any).n || 0);
    const open = Number((get(db, "SELECT COUNT(*) AS n FROM tribunal_items WHERE status='open'") as any).n || 0);
    tribunal = {
      opened, closed, open,
      rate: opened ? Math.round((closed / opened) * 1000) / 10 : null,
      note: opened ? `${closed} of ${opened} deviations closed by the exit rule (n=${opened})` : "no deviations were opened during the campaign",
    };
  }

  // capacity reality: planned (admitted) minutes from the latest snapshot per
  // day vs measured minutes from closed blocks.
  let capacity: any = { plannedMinutes: 0, actualMinutes: 0, completionRatio: null, days: 0, note: "no snapshots recorded" };
  if (hasTable(db, "day_plan_snapshots") && hasTable(db, "block_runs")) {
    let planned = 0;
    let days = 0;
    for (const snap of all(db, "SELECT day, blocks_json, admitted_json FROM day_plan_snapshots WHERE superseded=0 ORDER BY day") as any[]) {
      days++;
      const admitted = JSON.parse(snap.admitted_json || "[]");
      let blocks: any[] = [];
      try { blocks = JSON.parse(snap.blocks_json || "[]"); } catch {}
      for (const b of blocks) if (admitted.includes(b.id) && Number.isFinite(Number(b.durationMin))) planned += Number(b.durationMin);
    }
    const actual = Number((get(db, "SELECT COALESCE(SUM(actual_min),0) AS n FROM block_runs WHERE status='closed'") as any).n || 0);
    capacity = {
      plannedMinutes: planned, actualMinutes: actual,
      completionRatio: planned > 0 ? Math.round((actual / planned) * 1000) / 10 : null,
      days,
      note: planned > 0
        ? `${actual} measured minutes against ${planned} planned minutes across ${days} snapshot day(s) (n=${days})`
        : "no admitted-block minutes were planned in any snapshot",
    };
  }

  // IELTS byproduct coverage: fixed missions done + scored assessments, with
  // full-mock component completeness.
  const missionIds = (IELTS_MISSIONS as any[]).map((m) => String(m.id));
  let missionsTotal = missionIds.length, missionsDone = 0;
  if (hasTable(db, "tasks") && missionIds.length) {
    missionsDone = Number((get(db, `SELECT COUNT(*) AS n FROM tasks WHERE completed=1 AND id IN (${missionIds.map(() => "?").join(",")})`, ...missionIds) as any).n || 0);
  }
  let assessmentsTotal = 0, fullMocks = 0, partialFullMocks = 0;
  if (hasTable(db, "ielts_assessments")) {
    assessmentsTotal = Number((get(db, "SELECT COUNT(*) AS n FROM ielts_assessments") as any).n || 0);
    for (const a of all(db, "SELECT id, completion_state FROM ielts_assessments WHERE assessment_type='full-mock'") as any[]) {
      const comps = Number((get(db, "SELECT COUNT(*) AS n FROM ielts_assessment_scores WHERE assessment_id=? AND band IS NOT NULL", a.id) as any).n || 0);
      if (a.completion_state !== "planned") {
        if (comps >= 5) fullMocks++;
        else if (comps > 0) partialFullMocks++;
      }
    }
  }
  const ielts = {
    missionsTotal, missionsDone, missionsOpen: missionsTotal - missionsDone,
    assessmentsTotal, fullMocks, partialFullMocks,
    note: `${missionsDone} of ${missionsTotal} fixed IELTS missions completed (n=${missionsTotal}); ${fullMocks} complete full-mock(s) recorded${partialFullMocks ? `; ${partialFullMocks} incomplete full-mock entr(ies) exist` : ""}`,
  };

  // honest projection + cycle decision.
  const projection = traj.projection;
  const target = traj.target;
  let decision: { outcome: VerdictDecision; rationale: string };
  if (!projection || projection.confidence === "none" || projection.confidence === "very-low" || projection.projected === null) {
    decision = {
      outcome: "insufficient",
      rationale: "fewer than two scored measurements exist, so no honest projection can be made — record a gate score before deciding the next cycle",
    };
  } else if (traj.target > 0 && projection.projected >= traj.target) {
    decision = { outcome: "carry-forward", rationale: `projected ${projection.projected} meets or exceeds the ${traj.target} target — carry the system forward: consolidate, protect rest, taper` };
  } else if (traj.acceptable > 0 && projection.projected >= traj.acceptable) {
    decision = { outcome: "rest", rationale: `projected ${projection.projected} reaches the ${traj.acceptable} acceptable band — rest, then run a targeted re-plan at the next cycle` };
  } else {
    decision = { outcome: "re-plan", rationale: `projected ${projection.projected} is below the ${traj.acceptable} acceptable band — re-plan the next cycle against this evidence, not against hope` };
  }

  return {
    version: 1,
    day,
    campaign: {
      targetTotal: target, acceptableTotal: traj.acceptable,
      deadline: settings?.deadline || null,
      deadlineVerified: Boolean(settings?.deadline_verified) || null,
    },
    baseline: baseline ? { ...baseline, n: 1, source: baseline.source || null } : null,
    baselineMissing: !baseline,
    gates: { runs: gates, n: gates.length, note: gates.length ? `${gates.length} recorded gate score(s)` : "no gate scores were recorded — every number below is uncalibrated" },
    trajectory: {
      points: traj.points,
      projection: projection
        ? { projected: projection.projected, confidence: projection.confidence, n: projection.n, band: projection.band, label: projection.label }
        : null,
      onPace: traj.onPace, gap: traj.gap, requiredPerDay: traj.requiredPerDay,
    },
    clearRate: tribunal,
    capacity,
    ielts,
    decision,
    honesty: [
      "Every figure above is computed from recorded evidence; projections are labeled as projections with confidence by measurement count.",
      "Scores are self-reported or externally assessed and are never independently verified by this app.",
      !baseline ? "No baseline was recorded; the trajectory is unanchored." : `Baseline anchored at ${baseline.total} (${baseline.source || "unlabeled source"}).`,
    ],
  };
}

// Produce + store the verdict (immutable row). Returns the stored record.
export function recordVerdict(db: any): { ok: true; verdict: any } | { error: string; status: 409 } {
  const gate = verdictGate(db, false);
  if (!gate.allowed) return { error: gate.reason, status: 409 };
  return insertVerdict(db, false);
}

// Produce + store a manual verdict (explicit early closure).
export function recordManualVerdict(db: any): { ok: true; verdict: any } | { error: string; status: 400 } {
  return insertVerdict(db, true);
}

const insertVerdict = (db: any, manual: boolean) => {
  const payload = buildVerdict(db);
  const id = `v-${Date.now()}-${randomBytes(4).toString("hex")}`;
  const createdAt = now();
  db.prepare("INSERT INTO verdicts(id, day, payload_json, manual, created_at) VALUES(?,?,?,?,?)").run(id, payload.day, JSON.stringify(payload), manual ? 1 : 0, createdAt);
  return { ok: true as const, verdict: { id, day: payload.day, createdAt, manual, payload } };
};

// The latest stored verdict, or null.
export const latestVerdict = (db: any) => {
  if (!hasTable(db, "verdicts")) return null;
  const row = get(db, "SELECT * FROM verdicts ORDER BY created_at DESC, id DESC LIMIT 1") as any;
  if (!row) return null;
  return { id: String(row.id), day: Number(row.day), createdAt: String(row.created_at), manual: Boolean(row.manual), payload: JSON.parse(String(row.payload_json)) };
};

export const verdictCount = (db: any) =>
  hasTable(db, "verdicts") ? Number((get(db, "SELECT COUNT(*) AS n FROM verdicts") as any).n || 0) : 0;