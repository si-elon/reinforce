// Campaign core (M0 slice, ULT-002 / NL8): baseline capture. The v5 columns
// (campaign.baseline_total/rw/math/source/at) finally get a writer and a
// reader: validated capture from the Settings form, an honest posture label
// computed from gap/day (no false hope — task_plan F1), and the day-1 gate in
// nextAction (domain/plan.ts) resolving from baseline_total.
// Additive only: no schema change, no destructive path. The reported test
// date is self-reported (invariant I-11) — the UI labels it as such; the
// server record time lives in campaign.updated_at.
import { now } from "../http/respond.ts";
import { MOCK_SOURCES } from "./resources.ts";
import { recordEvidence } from "./evidence.ts";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export type Baseline = { total: number; rw: number; math: number; source: string | null; at: string | null };

// The stored baseline, or null when no baseline has been captured yet.
export const readBaselineRow = (db: any): Baseline | null => {
  const row = db.prepare("SELECT baseline_total, baseline_rw, baseline_math, baseline_source, baseline_at FROM campaign WHERE id=1").get() as any;
  if (!row || !(Number(row.baseline_total) > 0)) return null;
  return { total: Number(row.baseline_total), rw: Number(row.baseline_rw), math: Number(row.baseline_math), source: row.baseline_source || null, at: row.baseline_at || null };
};

// Posture: how the gap between baseline and target distributes over the days
// left. Bands are S0 constants; ULT-009 (policy pack) turns them into data.
//   gap <= 0        -> realistic (consolidation: baseline already meets target)
//   gap/day <= 10   -> realistic
//   gap/day <= 25   -> aggressive
//   gap/day >  25   -> very aggressive
export const postureFor = (baseline: Baseline | null, settings: any) => {
  const target = Number(settings?.target_total || 0);
  if (!baseline || !target) return null;
  const gap = target - baseline.total;
  const deadline = new Date(`${String(settings?.deadline || "")}T00:00:00`);
  const daysLeft = Number.isNaN(deadline.getTime()) ? 1 : Math.max(1, Math.ceil((deadline.getTime() - new Date(new Date().toDateString()).getTime()) / 86400000));
  const gapPerDay = Math.round((gap / daysLeft) * 10) / 10;
  let label: string;
  let note: string | undefined;
  if (gap <= 0) { label = "realistic"; note = "Baseline already meets the target — consolidate and protect accuracy."; }
  else if (gapPerDay <= 10) label = "realistic";
  else if (gapPerDay <= 25) label = "aggressive";
  else label = "very aggressive";
  return { label, note, gap, gapPerDay, daysLeft, baselineTotal: baseline.total, targetTotal: target };
};

// Validation returns an error message, or null when the payload is sound.
// Nonsense is rejected at the door: out-of-range sections, sections that do
// not add up to the total, unknown sources, malformed/impossible/future dates.
export const validateBaseline = (body: any): string | null => {
  const total = Number(body?.total); const rw = Number(body?.rw); const math = Number(body?.math);
  if (!Number.isInteger(total) || total < 400 || total > 1600) return "Baseline total must be a whole SAT score between 400 and 1600.";
  if (!Number.isInteger(rw) || rw < 200 || rw > 800) return "Baseline R&W must be a whole section score between 200 and 800.";
  if (!Number.isInteger(math) || math < 200 || math > 800) return "Baseline Math must be a whole section score between 200 and 800.";
  if (rw + math !== total) return "Section scores must add up to the total.";
  const source = String(body?.source || "");
  if (!MOCK_SOURCES.some((s) => s.id === source)) return `Source is required and must be one of: ${MOCK_SOURCES.map((s) => s.label).join(", ")}.`;
  const date = String(body?.date || "");
  if (!DATE_RE.test(date)) return "Test date is required (YYYY-MM-DD).";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return "Test date is not a real calendar date.";
  if (date > new Date().toISOString().slice(0, 10)) return "Test date cannot be in the future.";
  return null;
};

export const recordBaseline = (db: any, body: any) => {
  const error = validateBaseline(body);
  if (error) return { error, status: 400 as const };
  const total = Number(body.total), rw = Number(body.rw), math = Number(body.math);
  const source = String(body.source), date = String(body.date);
  db.prepare("UPDATE campaign SET baseline_total=?, baseline_rw=?, baseline_math=?, baseline_source=?, baseline_at=?, updated_at=? WHERE id=1")
    .run(total, rw, math, source, date, now());
  // ULT-008: the baseline is the day-1 calibration gate (NL8). Capturing it is a
  // gate event — it grows the evidence stream and projects to gate_runs. The
  // structural gate day is 1; the real capture date is preserved in the payload.
  recordEvidence(db, {
    kind: "gate_score",
    day: 1,
    source: "app",
    payload: { gateKind: "baseline", source, total, rw, math, testDate: date },
  });
  const settings = db.prepare("SELECT * FROM settings WHERE id=1").get();
  const baseline = readBaselineRow(db);
  return { ok: true, baseline, posture: postureFor(baseline, settings), sources: MOCK_SOURCES } as const;
};

// Read model for the Settings baseline form: stored baseline (or null),
// computed posture, the campaign target it is measured against, and the
// source vocabulary for the form.
export const readBaseline = (db: any) => {
  const settings = db.prepare("SELECT * FROM settings WHERE id=1").get() as any;
  const baseline = readBaselineRow(db);
  return {
    baseline,
    posture: postureFor(baseline, settings),
    target: { total: Number(settings?.target_total || 0), rw: Number(settings?.target_rw || 0), math: Number(settings?.target_math || 0) },
    sources: MOCK_SOURCES,
    deadline: settings?.deadline || null,
  };
};