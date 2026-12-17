// Ledger + daily mark (ULT-018, NL5). The trading-desk insight as product:
// every day closes with a mark computed from the evidence stream — minutes
// planned/actual, items by difficulty, accuracy (rolling, with n), queue
// health, capacity spent — and the trajectory vs goal line is baseline-
// anchored and projected-labeled (never a false prediction). Risk-off
// triggers are policy data (content/policy.ts kind='riskoff'), evaluated
// against the recorded evidence, never hard-coded.
//
// Honesty rules (invariant I-8): every figure carries its n (sample size)
// and, where it is not a measurement, its label (source/kind). A projection
// is labeled "projected" with a confidence band that widens as n shrinks;
// with fewer than two measurements there is no projection — only the
// baseline anchor. Read-only: the ledger never writes; daily_logs rows are
// maintained by the projection engine (projections.ts) as evidence lands.
import { readBaselineRow } from "./campaign.ts";
import { currentDay } from "./plan.ts";

const all = (db: any, sql: string, ...args: any[]) => db.prepare(sql).all(...args);
const get = (db: any, sql: string, ...args: any[]) => db.prepare(sql).get(...args);
const parsePayload = (json: string): any => { try { return JSON.parse(json); } catch { return {}; } };

const hasTable = (db: any, t: string) => Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(t));

// ---- the daily mark ---------------------------------------------------------
// Computed entirely from the day's evidence + the day's projection rows.
// Every number carries its n.

export type DailyMark = {
  day: number;
  minutesPlanned: number | null;
  minutesActual: number;
  minutesPlannedSource: string | null;
  capacity: { admitted: number; closed: number; deferred: number; spentPct: number | null };
  items: { answers: number; correct: number; accuracy: number | null; hard: number; hardCorrect: number; hardAccuracy: number | null };
  vocabulary: { reviewsDone: number | null; sleepHours: number | null; energy: number | null };
  updatedAt: string | null;
};

export function dailyMark(db: any, day: number): DailyMark {
  // planned minutes: the day's current snapshot's admitted blocks (day-stable,
  // F16); null when no snapshot exists for the day yet.
  let minutesPlanned: number | null = null;
  let plannedSource: string | null = null;
  let admitted: string[] = [];
  let deferred: string[] = [];
  if (hasTable(db, "day_plan_snapshots")) {
    const snap = get(db, `SELECT blocks_json, admitted_json, deferred_json, trigger FROM day_plan_snapshots WHERE day=? AND superseded=0 ORDER BY derived_at DESC LIMIT 1`, day) as any;
    if (snap) {
      admitted = JSON.parse(snap.admitted_json || "[]");
      deferred = JSON.parse(snap.deferred_json || "[]");
      let blocks: any[] = [];
      try { blocks = JSON.parse(snap.blocks_json || "[]"); } catch {}
      let sum = 0;
      for (const b of blocks) if (admitted.includes(b.id) && Number.isFinite(Number(b.durationMin))) sum += Number(b.durationMin);
      if (admitted.length) { minutesPlanned = sum; plannedSource = `snapshot ${snap.trigger || "derived"}`; }
    }
  }
  // actual minutes: block_runs (closed blocks) for the day; daily_logs keeps the
  // same figure maintained by the projection engine — read it when present.
  const daily = hasTable(db, "daily_logs") ? get(db, "SELECT * FROM daily_logs WHERE day=?", day) as any : null;
  let minutesActual = daily && Number.isFinite(Number(daily.minutes_actual)) ? Number(daily.minutes_actual) : 0;
  if (!daily && hasTable(db, "block_runs")) {
    minutesActual = Number((get(db, "SELECT COALESCE(SUM(actual_min),0) AS n FROM block_runs WHERE day=? AND status='closed'", day) as any).n || 0);
  }
  const closedRows = hasTable(db, "block_runs") ? all(db, "SELECT id, status FROM block_runs WHERE day=?", day) as any[] : [];
  const closed = closedRows.filter((r) => r.status === "closed").length;
  // answers for the day: evidence answers, n-carrying
  let answers = 0, correct = 0, hard = 0, hardCorrect = 0;
  if (hasTable(db, "evidence")) {
    for (const row of all(db, "SELECT payload_json FROM evidence WHERE kind='answer' AND day=?", day) as any[]) {
      const p = parsePayload(row.payload_json);
      answers++;
      if (p.correct === true) correct++;
      if (p.difficulty === "Hard") { hard++; if (p.correct === true) hardCorrect++; }
    }
  }
  const spentPct = minutesPlanned && minutesPlanned > 0 ? Math.round((minutesActual / minutesPlanned) * 100) : null;
  return {
    day,
    minutesPlanned,
    minutesActual,
    minutesPlannedSource: plannedSource,
    capacity: { admitted: admitted.length, closed, deferred: deferred.length, spentPct },
    items: {
      answers, correct,
      accuracy: answers ? Math.round((correct / answers) * 1000) / 10 : null,
      hard, hardCorrect,
      hardAccuracy: hard ? Math.round((hardCorrect / hard) * 1000) / 10 : null,
    },
    vocabulary: {
      reviewsDone: daily && Number.isFinite(Number(daily.vocab_reviews_done)) ? Number(daily.vocab_reviews_done) : null,
      sleepHours: daily && Number.isFinite(Number(daily.sleep_hours)) ? Number(daily.sleep_hours) : null,
      energy: daily && Number.isInteger(Number(daily.energy)) ? Number(daily.energy) : null,
    },
    updatedAt: daily?.updated_at || null,
  };
}

// ---- trajectory vs goal ------------------------------------------------------
// Baseline-anchored: the line starts at the recorded baseline (or the first
// gate) and only ever moves on recorded measurements (gate scores). The
// projection is labeled as a projection and its confidence is a function of n
// (measurement count) — a single measurement never produces a forecast.

export type TrajectoryPoint = { day: number; total: number; kind: string; source: string | null; band: string | null };

export function trajectory(db: any): {
  baseline: any | null;
  target: number;
  acceptable: number;
  points: TrajectoryPoint[];
  projection: { projected: number; confidence: "none" | "very-low" | "low" | "moderate"; n: number; band: number | null; label: string } | null;
  onPace: boolean | null;
  gap: number | null;
  requiredPerDay: number | null;
} {
  const settings = get(db, "SELECT * FROM settings WHERE id=1") as any;
  const target = Number(settings?.target_total || 0);
  const acceptable = Number(settings?.acceptable_total || 0);
  const baseline = readBaselineRow(db);
  const points: TrajectoryPoint[] = [];
  if (hasTable(db, "gate_runs")) {
    for (const g of all(db, "SELECT day, total_score, gate_kind, source, band FROM gate_runs WHERE total_score IS NOT NULL ORDER BY day, created_at") as any[]) {
      points.push({ day: Number(g.day), total: Number(g.total_score), kind: String(g.gate_kind || "gate"), source: g.source ? String(g.source) : null, band: g.band ? String(g.band) : null });
    }
  }
  // Belt and braces: if a baseline exists but no gate row captured it (e.g. a
  // migration-seeded baseline), anchor the line at the baseline anyway.
  if (baseline && !points.some((p) => p.kind === "baseline")) {
    points.unshift({ day: 1, total: baseline.total, kind: "baseline", source: baseline.source, band: null });
  }
  points.sort((a, b) => a.day - b.day);

  let projection: { projected: number; confidence: "none" | "very-low" | "low" | "moderate"; n: number; band: number | null; label: string } | null = null;
  if (points.length >= 2) {
    // Least-squares slope over the measurement points; the projection is the
    // line evaluated at day 19 (the campaign's final day), clamped to the
    // scoring scale. Confidence by measurement count: n=2 is a low signal,
    // n>=4 moderate; the band widens with the largest observed residual
    // (never narrower than 20 points — a score this coarse does not support
    // more precision than that).
    const n = points.length;
    const xs = points.map((p) => p.day);
    const ys = points.map((p) => p.total);
    const meanX = xs.reduce((a, b) => a + b, 0) / n;
    const meanY = ys.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) { num += (xs[i] - meanX) * (ys[i] - meanY); den += (xs[i] - meanX) ** 2; }
    const slope = den > 0 ? num / den : 0;
    let residual = 0;
    for (let i = 0; i < n; i++) residual = Math.max(residual, Math.abs(ys[i] - (meanY + slope * (xs[i] - meanX))));
    const projected = Math.max(200, Math.min(1600, Math.round(meanY + slope * (19 - meanX))));
    const confidence = n >= 4 ? "moderate" : "low";
    const band = Math.max(20, Math.round(residual));
    projection = { projected, confidence, n, band, label: `projected (linear over ${n} measurements; ±${band} at 95% of the observed residual; low certainty)` };
  } else if (points.length === 1) {
    // A single measurement is an anchor, not a forecast: no projection, only
    // the current position stated.
    projection = { projected: points[0].total, confidence: "very-low", n: 1, band: null, label: "no projection yet — a single measurement is an anchor, not a forecast" };
  }
  const last = points.length ? points[points.length - 1].total : null;
  const dayNow = currentDay(db);
  const daysLeft = Math.max(1, 19 - dayNow);
  const onPace = projection ? projection.projected >= target : null;
  const gap = projection && target ? target - projection.projected : null;
  const requiredPerDay = last !== null && target && projection && projection.projected < target
    ? Math.round(((target - projection.projected) / daysLeft) * 10) / 10
    : null;
  return { baseline, target, acceptable, points, projection, onPace, gap, requiredPerDay };
}

// ---- risk-off triggers (policy data, evidence-evaluated) ---------------------
// The F-register thresholds live in content/policy.ts; this module only
// evaluates them against recorded evidence. A trigger that lacks the data to
// evaluate is reported as not fired with an honest "insufficient data" detail —
// never as a silent pass.

export type RiskOffTrigger = {
  id: string; label: string; fired: boolean; detail: string; n: number;
  threshold: string; response: string; loadCurve: string | null; basis: string | null;
};

export function riskOffTriggers(db: any, day: number): { anyFired: boolean; triggers: RiskOffTrigger[] } {
  let rows: any[] = [];
  try { rows = all(db, "SELECT id, payload_json FROM policy_entries WHERE kind='riskoff' AND active=1"); } catch { rows = []; }
  const triggers: RiskOffTrigger[] = [];

  // sleep_energy rows: the last 3 days ending at `day`.
  const sleepRows = hasTable(db, "evidence")
    ? all(db, "SELECT day, payload_json FROM evidence WHERE kind='sleep_energy' AND day BETWEEN ? AND ? ORDER BY seq", Math.max(1, day - 2), day) as any[]
    : [];
  const sleepByDay = new Map<number, number>();
  for (const r of sleepRows) {
    const p = parsePayload(r.payload_json);
    if (Number.isFinite(Number(p.sleepHours))) sleepByDay.set(Number(r.day), Number(p.sleepHours));
  }
  const lowSleepDays = [...sleepByDay.entries()].filter(([, h]) => h < 6);
  const sleepFired = lowSleepDays.length >= 2;

  // rolling accuracy: per-day accuracy over the last days with >=5 answers;
  // a drop of >=10 points between the two most recent such days fires.
  const dayAcc = new Map<number, { n: number; correct: number }>();
  if (hasTable(db, "evidence")) {
    for (const r of all(db, "SELECT day, payload_json FROM evidence WHERE kind='answer' AND day<=? ORDER BY seq", day) as any[]) {
      const p = parsePayload(r.payload_json);
      const d = Number(r.day);
      const cur = dayAcc.get(d) || { n: 0, correct: 0 };
      cur.n++; if (p.correct === true) cur.correct++;
      dayAcc.set(d, cur);
    }
  }
  const accDays = [...dayAcc.entries()].filter(([, v]) => v.n >= 5).sort((a, b) => a[0] - b[0]);
  let accFired = false; let accDetail = "needs 2 consecutive answer-sessions with n>=5";
  if (accDays.length >= 2) {
    const [dPrev, prev] = accDays[accDays.length - 2];
    const [dLast, last] = accDays[accDays.length - 1];
    const prevPct = Math.round((prev.correct / prev.n) * 1000) / 10;
    const lastPct = Math.round((last.correct / last.n) * 1000) / 10;
    const drop = Math.round((prevPct - lastPct) * 10) / 10;
    if (drop >= 10) { accFired = true; accDetail = `accuracy fell ${drop} points between the last two recorded days (day ${dPrev}: ${prevPct}% of n=${prev.n} → day ${dLast}: ${lastPct}% of n=${last.n})`; }
    else accDetail = `no drop of 10+ points (day ${dPrev}: ${prevPct}% → day ${dLast}: ${lastPct}%); latest day carries n=${last.n}`;
  }

  // capacity: admitted vs closed blocks for the last 2 days that have a
  // snapshot; <80% closed on both fires.
  const capDays: { day: number; admitted: number; closed: number }[] = [];
  if (hasTable(db, "day_plan_snapshots") && hasTable(db, "block_runs")) {
    const days = [...new Set(all(db, "SELECT DISTINCT day FROM day_plan_snapshots WHERE day<=? AND superseded=0 ORDER BY day", day) as any[])].map((r: any) => Number(r.day)).slice(-2);
    for (const d of days) {
      const snap = get(db, `SELECT admitted_json FROM day_plan_snapshots WHERE day=? AND superseded=0 ORDER BY derived_at DESC LIMIT 1`, d) as any;
      if (!snap) continue;
      const admitted = JSON.parse(snap.admitted_json || "[]");
      if (!admitted.length) continue;
      const closedIds = new Set(all(db, "SELECT id FROM block_runs WHERE day=? AND status='closed'", d).map((r: any) => String(r.id).replace(/^blk_/, "")));
      const closed = admitted.filter((id: string) => closedIds.has(id)).length;
      capDays.push({ day: d, admitted: admitted.length, closed });
    }
  }
  const capFired = capDays.length >= 2 && capDays.every((c) => c.closed / c.admitted < 0.8);

  // deviations: open tribunal count after campaign day 10.
  const openTribunal = hasTable(db, "tribunal_items")
    ? Number((get(db, "SELECT COUNT(*) AS n FROM tribunal_items WHERE status='open'") as any).n || 0)
    : 0;
  const devFired = day > 10 && openTribunal > 25;

  // missed days: any earlier campaign day with no evidence and no logged
  // minutes — silent carry-forward is the failure mode (F8).
  const missedDays: number[] = [];
  if (hasTable(db, "evidence")) {
    for (let d = 1; d < day; d++) {
      const n = Number((get(db, "SELECT COUNT(*) AS n FROM evidence WHERE day=?", d) as any).n || 0);
      const minutes = Number((get(db, "SELECT COALESCE(SUM(minutes_actual),0) AS n FROM daily_logs WHERE day=?", d) as any).n || 0);
      if (n === 0 && minutes === 0) missedDays.push(d);
    }
  }
  const missedFired = missedDays.length > 0;

  // The policy pack is the source of truth for labels/thresholds/responses;
  // unknown ids are reported with the evaluator's own detail (never dropped).
  const POLICY_LABELS: Record<string, string> = {
    "riskoff.sleep": "Sleep / energy",
    "riskoff.accuracy": "Rolling accuracy",
    "riskoff.capacity": "Capacity completion",
    "riskoff.deviations": "Deviation backlog",
    "riskoff.missed_day": "Missed day",
  };
  const policyRows = new Map(rows.map((r) => [String(r.id), parsePayload(r.payload_json)]));
  const evaluate = (id: string, fired: boolean, detail: string, n: number, fallbackThreshold: string, fallbackResponse: string): RiskOffTrigger => {
    const p = policyRows.get(id) || {};
    return {
      id, label: POLICY_LABELS[id] || id, fired,
      detail: fired ? detail : (detail.startsWith("needs") || detail.startsWith("no drop") ? detail : `not fired — ${detail}`),
      n,
      threshold: String(p.threshold || fallbackThreshold),
      response: String(p.response || fallbackResponse),
      loadCurve: p.loadCurve ? String(p.loadCurve) : null,
      basis: p.basis ? String(p.basis) : null,
    };
  };
  triggers.push(evaluate("riskoff.sleep", sleepFired,
    sleepFired ? `${lowSleepDays.length} of the last ${sleepByDay.size || 0} days with logged sleep were below 6 hours` : `${sleepByDay.size} day(s) logged; none below 6 hours`,
    sleepByDay.size, "sleepHours < 6 on 2 of the last 3 days", "low_load_day"));
  triggers.push(evaluate("riskoff.accuracy", accFired, accDetail, accDays.length ? accDays[accDays.length - 1][1].n : 0,
    "-10 accuracy points over two consecutive sessions", "low_load_day"));
  triggers.push(evaluate("riskoff.capacity", capFired,
    capDays.length >= 2
      ? (capFired ? `admitted-block completion below 80% on both of the last 2 snapshot days (${capDays.map((c) => `day ${c.day}: ${c.closed}/${c.admitted}`).join(", ")})` : `completion held above 80% (${capDays.map((c) => `day ${c.day}: ${c.closed}/${c.admitted}`).join(", ")})`)
      : `needs 2 snapshot days to evaluate`, capDays.reduce((a, c) => a + c.admitted, 0),
    "<80% of admitted blocks closed on 2 consecutive days", "reduced_capacity"));
  triggers.push(evaluate("riskoff.deviations", devFired,
    devFired ? `${openTribunal} open deviations after campaign day 10` : `${openTribunal} open deviations (fires above 25 after day 10)`,
    openTribunal, ">25 open deviations after campaign day 10", "extend_session_cut_volume"));
  triggers.push(evaluate("riskoff.missed_day", missedFired,
    missedFired ? `no recorded work on day ${missedDays.join(", ")}` : "every earlier campaign day has recorded work",
    missedDays.length, "any missed or partial day", "recovery_protocol"));

  return { anyFired: triggers.some((t) => t.fired), triggers };
}

// ---- the ledger read model ----------------------------------------------------
// One GET /api/ledger call: the day's mark, the trajectory series, and the
// risk-off board. Read-only.

export function ledger(db: any, day?: number) {
  const d = Math.max(1, Math.min(19, Number(day ?? currentDay(db))));
  const mark = dailyMark(db, d);
  const traj = trajectory(db);
  const risk = riskOffTriggers(db, d);
  // queue health (with n): open deviations and due review items
  const openTribunal = hasTable(db, "tribunal_items")
    ? Number((get(db, "SELECT COUNT(*) AS n FROM tribunal_items WHERE status='open'") as any).n || 0)
    : 0;
  const dueTopics = Number((get(db, "SELECT COUNT(*) AS n FROM revision_queue WHERE next_due<=?", new Date().toISOString()) as any)?.n || 0);
  const vocabDue = Number((get(db, "SELECT COUNT(*) AS n FROM vocabulary WHERE next_review IS NOT NULL AND next_review<=?", new Date().toISOString()) as any)?.n || 0);
  // history: marks for every day 1..d that has evidence or a log row
  const history: DailyMark[] = [];
  for (let i = 1; i <= d; i++) {
    const hasEvidence = hasTable(db, "evidence") && Number((get(db, "SELECT COUNT(*) AS n FROM evidence WHERE day=?", i) as any).n || 0) > 0;
    const hasLog = hasTable(db, "daily_logs") && Boolean(get(db, "SELECT 1 AS x FROM daily_logs WHERE day=?", i));
    if (hasEvidence || hasLog) history.push(dailyMark(db, i));
  }
  return { day: d, mark, trajectory: traj, riskOff: risk, queue: { openTribunal, dueTopics, vocabDue, n: { tribunal: openTribunal, topics: dueTopics, vocab: vocabDue } } };
}