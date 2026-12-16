// Policy pack (ULT-009): the campaign's decision rules as versioned data.
// Arc, gate bands, contingency packs (C1–C7 equivalents), risk-off triggers,
// and load curves live here — changing a band or trigger is a pack bump, never
// a code edit (data_model.md §1.2, task_plan 10x-4 "unbreakability as product
// behavior"). Every row carries a `basis` label: the evidence it came from
// (rival bands, master-prompt F-register thresholds, campaign settings) or an
// explicit "assumed" flag for captain-tunable values (decisions.md open
// questions Q-A1…A6). This is policy-core v1.
//
// The pack is seeded through the version-gated content loader (server/db/
// content.ts): steady-state boots perform zero policy writes (invariant I-12);
// a version bump re-seeds idempotently (upsert on the row id, never duplicate).

export type PolicyKind = "arc" | "gate_band" | "contingency" | "riskoff" | "load_curve" | "phase_policy" | "andon_policy";

export type PolicyEntry = {
  id: string;
  kind: PolicyKind;
  payload: Record<string, any>;
};

export const POLICY_VERSION = 1;

// Gate bands are anchored to the campaign's own targets (settings: target 1590,
// acceptable 1580, stretch 1600). The intermediate thresholds are assumed and
// flagged for captain tuning — they are data, not code, precisely so they can be.
const CHECKPOINT_BANDS = [
  { band: "ahead", minTotal: 1600, contingency: "C7" },
  { band: "on_track", minTotal: 1580, contingency: "C1" },
  { band: "close", minTotal: 1490, contingency: "C2" },
  { band: "below", minTotal: 1340, contingency: "C3" },
  { band: "critical", minTotal: 0, contingency: "C4" },
];
const BAND_BASIS = "assumed band structure anchored to campaign targets (acceptable 1580 / stretch 1600); captain-tunable policy data (decisions.md Q-A1).";

export const POLICY_ENTRIES: PolicyEntry[] = [
  // ---- arc: the campaign frame (D-ULTRA-1 re-anchor-forward) ----------------
  {
    id: "arc.default",
    kind: "arc",
    payload: {
      frame: "re-anchor-forward",
      campaignLengthDays: 19,
      baselineGateDay: 1,
      gateDays: [8, 15],
      mockDays: [8, 15],
      taperDay: 19,
      basis: "D-ULTRA-1 (re-anchor-forward; the arc is data, not code, so a re-cut is a pack swap). Gate/mock days are the calendar's official Bluebook days (mock_tests.planned_day). The legacy nextAction gate set also lists day 18, which carries no official mock — the S2 scheduler reconciles gate days from this row.",
    },
  },

  // ---- gate bands: day-8 / day-15 checkpoint decisions ----------------------
  {
    id: "gate_band.day8",
    kind: "gate_band",
    payload: { day: 8, gateKind: "checkpoint", bands: CHECKPOINT_BANDS, basis: BAND_BASIS },
  },
  {
    id: "gate_band.day15",
    kind: "gate_band",
    payload: { day: 15, gateKind: "checkpoint", bands: CHECKPOINT_BANDS, basis: BAND_BASIS },
  },

  // ---- contingency packs C1–C7 (rival mechanism, re-homed as data) ----------
  {
    id: "contingency.C1",
    kind: "contingency",
    payload: {
      id: "C1", name: "On or above band — proceed",
      triggerBand: "on_track",
      actions: ["continue the computed plan as derived", "protect accuracy over volume"],
      basis: "rival contingency C1 (inherited mechanism, re-homed as data — rival_review §2.4).",
    },
  },
  {
    id: "contingency.C2",
    kind: "contingency",
    payload: {
      id: "C2", name: "Slightly below band — targeted correction",
      triggerBand: "close",
      actions: ["trim optional volume", "add targeted correction on the weakest domain", "keep the protected core"],
      basis: "rival contingency C2.",
    },
  },
  {
    id: "contingency.C3",
    kind: "contingency",
    payload: {
      id: "C3", name: "Below band — protected core + correction",
      triggerBand: "below",
      actions: ["cut optional volume", "correction-first sequencing", "protected core only until the gap narrows"],
      basis: "rival contingency C3.",
    },
  },
  {
    id: "contingency.C4",
    kind: "contingency",
    payload: {
      id: "C4", name: "Well below band — recovery + re-derive",
      triggerBand: "critical",
      actions: ["re-derive the plan from evidence", "reduce capacity (load curve B6)", "corrections and SRS before new volume"],
      basis: "rival contingency C4.",
    },
  },
  {
    id: "contingency.C5",
    kind: "contingency",
    payload: {
      id: "C5", name: "Critical shortfall — lowest load",
      triggerBand: "critical_sustained",
      actions: ["protected-core-only mode (load curve C5)", "no new volume", "andon honored"],
      basis: "rival contingency C5 (below-band response). The source PDF reused C5 for two meanings; C7 splits the ahead-of-pace case (rival_review §2.4).",
    },
  },
  {
    id: "contingency.C6",
    kind: "contingency",
    payload: {
      id: "C6", name: "External supply shortfall — simulation dress rehearsal",
      triggerBand: "supply_shortfall",
      actions: ["run a section simulation (labeled non-adaptive)", "checkpoint priority holds", "log the substitution as evidence"],
      basis: "task_plan F4 (Bluebook supply < assumed); graceful degradation.",
    },
  },
  {
    id: "contingency.C7",
    kind: "contingency",
    payload: {
      id: "C7", name: "Ahead of pace at final gate — consolidate",
      triggerBand: "ahead",
      actions: ["taper and consolidate", "no new volume", "protect rest and retrieval"],
      basis: "rival contingency C7 — the source-PDF day-18 contradiction (C5 used for both ahead-of-pace and below-band) split out here.",
    },
  },

  // ---- risk-off triggers (task_plan F-register thresholds as data) ----------
  {
    id: "riskoff.sleep",
    kind: "riskoff",
    payload: {
      detector: "sleep_energy evidence",
      threshold: "sleepHours < 6 on 2 of the last 3 days",
      response: "low_load_day", loadCurve: "C5", coreLoopsOnly: true,
      basis: "task_plan F7 (burnout): sleep <6h twice in 3 days.",
    },
  },
  {
    id: "riskoff.accuracy",
    kind: "riskoff",
    payload: {
      detector: "answer evidence rolling accuracy",
      threshold: "-10 accuracy points over two consecutive sessions",
      response: "low_load_day", coreLoopsOnly: true,
      basis: "task_plan F7 (burnout): -10 accuracy over two sessions.",
    },
  },
  {
    id: "riskoff.capacity",
    kind: "riskoff",
    payload: {
      detector: "block_runs completion",
      threshold: "<80% of admitted blocks closed on 2 consecutive days",
      response: "reduced_capacity", loadCurve: "B6",
      basis: "task_plan F2 (daily capacity unrealistic).",
    },
  },
  {
    id: "riskoff.deviations",
    kind: "riskoff",
    payload: {
      detector: "open tribunal_items count",
      threshold: ">25 open deviations after campaign day 10",
      response: "extend_session_cut_volume",
      basis: "task_plan F6 (correction queue grows despite daily work).",
    },
  },
  {
    id: "riskoff.missed_day",
    kind: "riskoff",
    payload: {
      detector: "daily_logs at next open",
      threshold: "any missed or partial day",
      response: "recovery_protocol", neverSilentCarryForward: true,
      basis: "task_plan F8 (missed days); NL6 recovery loop.",
    },
  },

  // ---- load curves A8 / B6 / C5 (capacity scenarios with a protected core) --
  {
    id: "load_curve.A8",
    kind: "load_curve",
    payload: {
      scenario: "A8", dailyMinutes: 480, label: "Full 8-hour day",
      protectedCore: ["gate", "deviation_review", "srs_due", "anchor_lesson", "hard_practice"],
      basis: "master-prompt default capacity (8h/day); campaign daily_minutes_target default 480.",
    },
  },
  {
    id: "load_curve.B6",
    kind: "load_curve",
    payload: {
      scenario: "B6", dailyMinutes: 360, label: "Reduced 6-hour day",
      protectedCore: ["gate", "deviation_review", "srs_due", "anchor_lesson"],
      dropsOptionalVolume: true,
      basis: "rival capacity scenario (B6); F2 reduced-capacity response. Protected core never cuts gates/checkpoints.",
    },
  },
  {
    id: "load_curve.C5",
    kind: "load_curve",
    payload: {
      scenario: "C5", dailyMinutes: 300, label: "Protected-core 5-hour day",
      protectedCore: ["gate", "deviation_review", "srs_due", "anchor_lesson"],
      dropsOptionalVolume: true, lowestLoad: true,
      basis: "rival capacity scenario (C5); F7 burnout low-load response.",
    },
  },
];

// Idempotent seed: upsert on the row id, so a version bump (or a re-entered
// seed) updates rows in place and never duplicates. active is force-set to 1 so
// a re-seed reactivates any row an operator had deactivated.
export type PolicySeedHelpers = { db: any; now: () => string };

export function seedPolicyCore({ db, now }: PolicySeedHelpers) {
  const ts = now();
  const upsert = db.prepare(`INSERT INTO policy_entries(id, kind, version, active, payload_json, installed_at, updated_at)
    VALUES(?,?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, version=excluded.version, active=1, payload_json=excluded.payload_json, updated_at=excluded.updated_at`);
  for (const entry of POLICY_ENTRIES) {
    upsert.run(entry.id, entry.kind, POLICY_VERSION, 1, JSON.stringify(entry.payload), ts, ts);
  }
}