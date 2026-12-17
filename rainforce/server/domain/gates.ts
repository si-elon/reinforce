// Gate ceremony + band decisions + contingency apply (ULT-016, NL4).
//
// Gate bands live in versioned policy data (content/policy.ts), never in code.
// A gate_runs row is created once — when the gate score is recorded — with its
// band decision computed from the policy bands at that moment. gate_runs is
// therefore immutable: a re-score is a new record, never a mutation (I-18).
//
// This module is read-only so it can be imported by projections.ts without a
// dependency cycle (blocks.ts imports projections.ts). Contingency apply
// (which re-derives the day plan) is wired in routes.ts via blocks.ts directly.

// Read the policy gate_band row for a day/gate-kind and return its band table.
export const gateBandsFor = (db: any, day: number, gateKind: string): { bands: any[]; gateKind: string } => {
  const rows = db.prepare("SELECT payload_json FROM policy_entries WHERE kind='gate_band' AND active=1").all() as any[];
  for (const r of rows) {
    try {
      const p = JSON.parse(r.payload_json);
      if (Number(p.day) === day && String(p.gateKind) === gateKind && Array.isArray(p.bands)) {
        return { bands: p.bands, gateKind: String(p.gateKind) };
      }
    } catch { /* keep scanning */ }
  }
  return { bands: [], gateKind: String(gateKind) };
};

// Decide the band for a total score against a policy band table. Bands are
// checked in order; the first band whose minTotal <= score wins. "ahead" is
// the top band; a score below every band's minTotal lands in the lowest band.
export const decideBand = (totalScore: number | null, bands: any[]): {
  band: string; passed: boolean; minTotal: number; contingency: string | null; aboveAcceptable: boolean;
} => {
  const score = Number(totalScore || 0);
  // Bands are ordered highest-first; the first band whose minTotal <= score wins.
  let best = bands[bands.length - 1] ?? { band: "critical", minTotal: 0, contingency: null };
  for (const b of bands) {
    if (score >= Number(b.minTotal ?? 0)) { best = b; break; }
  }
  const band = String(best.band || "critical");
  const contingency = (best.contingency ?? null) as string | null;
  const passed = band === "ahead" || band === "on_track";
  return { band, passed, minTotal: Number(best.minTotal ?? 0), contingency, aboveAcceptable: passed };
};

// Read-only gate ceremony for a day: latest gate run, its band decision, and
// the contingency preview. Nothing here mutates state. Contingency apply (which
// re-derives the day plan) is wired in routes.ts via blocks.ts to avoid a
// dependency cycle (blocks.ts imports projections.ts which imports this file).
export const gateCeremony = (db: any, day: number): {
  day: number; gateRun: any | null; band: string | null; passed: boolean | null;
  contingency: string | null; actions: string[]; source: string | null;
} => {
  const run = db.prepare("SELECT * FROM gate_runs WHERE day=? ORDER BY created_at DESC LIMIT 1").get(day) as any;
  if (!run) return { day, gateRun: null, band: null, passed: null, contingency: null, actions: [], source: null };
  const bands = gateBandsFor(db, day, run.gate_kind ?? "checkpoint");
  const decision = decideBand(run.total_score, bands.bands);
  let actions: string[] = [];
  try {
    const crows = db.prepare("SELECT payload_json FROM policy_entries WHERE kind='contingency' AND active=1").all() as any[];
    for (const r of crows) {
      try {
        const p = JSON.parse(r.payload_json);
        if (String(p.id) === decision.contingency && Array.isArray(p.actions)) actions = p.actions as string[];
      } catch { /* keep */ }
    }
  } catch { /* keep actions empty */ }
  return {
    day,
    gateRun: run,
    band: decision.band,
    passed: decision.passed,
    contingency: decision.contingency,
    actions,
    source: run.source ?? null,
  };
};
