// Projection engine (ULT-008, NL2). The seven v5 engine tables — skill_state,
// error_events, tribunal_items, gate_runs, block_runs, daily_logs,
// external_practice_logs — are derived state, not a parallel write system.
// Every writer goes through the evidence path; projections are applied in the
// same transaction as the insert and can be wiped and rebuilt from the stream
// alone (rebuild determinism: the same evidence always yields the same tables).
//
// Determinism rules (what makes wipe → rebuild → identical hold):
//   - derived ids are pure functions of the evidence id (err_/trib_/gate_/blk_/ext_ + id);
//   - every timestamp is the evidence row's recorded_at (never now());
//   - aggregates are recomputed from the full evidence set, never incremented;
//   - per-event application is idempotent (INSERT OR REPLACE / COALESCE upsert),
//     so incremental capture and stream replay produce the same rows.
//
// S1 scope note: gate band decisions (passed/band/contingency) and tribunal
// closure events land with S3 (ULT-015/016); decision columns stay null here and
// the full payload is preserved on gate_runs so the decision is recomputable.
import type { EvidenceRow } from "./evidence.ts";
import { gateBandsFor, decideBand } from "./gates.ts";

const parsePayload = (json: string): any => {
  try { return JSON.parse(json); } catch { return {}; }
};
const addDays = (iso: string, days: number) => new Date(new Date(iso).getTime() + days * 86400000).toISOString();

const PROJECTION_TABLES = ["skill_state", "error_events", "tribunal_items", "gate_runs", "block_runs", "daily_logs", "external_practice_logs"];

// Apply one evidence row to the projections. Idempotent and side-effect-free
// beyond the projection tables; the caller owns the transaction.
export function applyEvidenceProjection(db: any, row: EvidenceRow): void {
  switch (row.kind) {
    case "answer": projectAnswer(db, row); break;
    case "deviation": projectDeviation(db, row); break;
    case "gate_score": projectGateScore(db, row); break;
    case "block_started":
    case "block_paused":
    case "block_resumed":
    case "block_closed":
    case "block_aborted": projectBlock(db, row); break;
    case "external_practice": projectExternalPractice(db, row); break;
    default:
      // note / andon / settings_change / rederive / import_restore / sleep_energy
      // have no kind-specific v5 table in S1 (sleep_energy feeds the daily mark
      // below). They still grow the evidence count (NL2).
      break;
  }
  // The daily mark is recomputed for EVERY day-tagged event, not just the kinds
  // whose columns it changes. This is what makes rebuild deterministic: the
  // incremental path and a full stream replay both end with the day's row
  // computed from the complete evidence set (including updated_at), so a
  // wipe -> rebuild -> compare is identical regardless of event ordering.
  if (row.day !== null) recomputeDailyLog(db, row.day);
}

// ---- answer → deviation capture (NL3) + skill_state ------------------------
function projectAnswer(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  const isWrong = payload.correct === false;
  const isGuess = payload.confidence === "guess";

  // A re-quiz answer (payload.requiz === true) feeds the exit-rule engine:
  // 2 clean solves across 2 rungs at hard/equivalent tier closes the deviation;
  // a miss resets the streak. Deviation capture on wrong/guess is skipped for
  // re-quiz answers so a single tribunal item is updated, not duplicated.
  if (payload.requiz === true) {
    projectRequiz(db, row);
  } else if (isWrong || isGuess) {
    projectDeviationCapture(db, row);
  }
  recomputeSkillState(db, row.topic_id);
}

// A wrong or guessed answer opens a blameless deviation record (roadmap
// ULT-008): the correction loop's tribunal item starts at rung 1, streak 0.
function projectDeviationCapture(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  const errorType = payload.confidence === "guess" && payload.correct === false ? "wrong_and_guess"
    : payload.correct === false ? "wrong_answer" : "guess";
  db.prepare(`INSERT OR REPLACE INTO error_events(id, created_at, day, block_id, skill_node_id, content_ref, source, error_type, cause, correction_rule, chosen, correct, confidence, severity, status)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,'open')`)
    .run(`err_${row.id}`, row.recorded_at, row.day, row.block_id, row.topic_id, row.question_id, row.source, errorType,
      typeof payload.cause === "string" ? payload.cause : null,
      typeof payload.correctionRule === "string" ? payload.correctionRule : null,
      typeof payload.selectedAnswer === "string" ? payload.selectedAnswer : null,
      payload.correct === false ? 0 : 1,
      typeof payload.confidence === "string" ? payload.confidence : null, 1);
  db.prepare(`INSERT OR REPLACE INTO tribunal_items(id, error_event_id, skill_node_id, rung, clean_streak, next_requiz_at, last_result, status, created_at, updated_at)
    VALUES(?,?,?,1,0,?,NULL,'open',?,?)`)
    .run(`trib_${row.id}`, `err_${row.id}`, row.topic_id, addDays(row.recorded_at, 2), row.recorded_at, row.recorded_at);
}

// Exit-rule engine for a re-quiz answer (ULT-015). Deterministic: the same
// answer stream always yields the same tribunal state (wipe→rebuild identical).
//   clean   → clean_streak++; first clean advances to rung 2; a second clean on
//             rung 2 closes the deviation (2 clean / 2 rungs).
//   miss    → clean_streak = 0 (the streak resets); the item stays open.
function projectRequiz(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  const tribunalId = typeof payload.tribunalItemId === "string" ? payload.tribunalItemId : null;
  if (!tribunalId) return;
  const trib = db.prepare("SELECT * FROM tribunal_items WHERE id=?").get(tribunalId) as any;
  if (!trib || String(trib.status) === "closed") return;

  const correct = payload.correct === true;
  const streak = Number(trib.clean_streak || 0);
  const rung = Number(trib.rung || 1);
  let newStreak = 0, newRung = rung, status = "open", lastResult = null, nextRequiz = null;

  if (correct) {
    newStreak = streak + 1;
    lastResult = "clean";
    if (newStreak === 1) {
      // First clean: advance to the next rung; the learner must return for the
      // second clean on a later rung (SRS spacing enforces the gap).
      newRung = Math.max(rung, 2);
      nextRequiz = addDays(row.recorded_at, 2);
    } else if (newRung >= 2) {
      // Second clean on rung 2+: 2 clean across 2 rungs → closed.
      status = "closed";
      nextRequiz = null;
    } else {
      nextRequiz = addDays(row.recorded_at, 2);
    }
  } else {
    // A miss resets the streak; the item stays open on its current rung.
    newStreak = 0;
    lastResult = "miss";
    nextRequiz = addDays(row.recorded_at, 2);
  }

  db.prepare(`UPDATE tribunal_items SET clean_streak=?, rung=?, last_result=?, status=?, updated_at=?, next_requiz_at=?
    WHERE id=?`)
    .run(newStreak, newRung, lastResult, status, row.recorded_at, nextRequiz, tribunalId);
}

function projectDeviation(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  db.prepare(`INSERT OR REPLACE INTO error_events(id, created_at, day, block_id, skill_node_id, content_ref, source, error_type, cause, correction_rule, chosen, correct, confidence, severity, status)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,'open')`)
    .run(`err_${row.id}`, row.recorded_at, row.day, row.block_id, row.topic_id, row.question_id, row.source, "deviation",
      typeof payload.cause === "string" ? payload.cause : null,
      typeof payload.correctionRule === "string" ? payload.correctionRule : null,
      typeof payload.chosen === "string" ? payload.chosen : null,
      payload.correct === false ? 0 : payload.correct === true ? 1 : null,
      typeof payload.confidence === "string" ? payload.confidence : null,
      Number.isInteger(payload.severity) ? payload.severity : 1);
  db.prepare(`INSERT OR REPLACE INTO tribunal_items(id, error_event_id, skill_node_id, rung, clean_streak, next_requiz_at, last_result, status, created_at, updated_at)
    VALUES(?,?,?,1,0,?,NULL,'open',?,?)`)
    .run(`trib_${row.id}`, `err_${row.id}`, row.topic_id, addDays(row.recorded_at, 2), row.recorded_at, row.recorded_at);
  recomputeSkillState(db, row.topic_id);
}

// skill_state is recomputed from the topic's full answer set (never
// incremented), so incremental capture and stream replay agree exactly.
function recomputeSkillState(db: any, topicId: string | null) {
  if (!topicId) return;
  const answers = db.prepare("SELECT payload_json, recorded_at FROM evidence WHERE kind='answer' AND topic_id=? ORDER BY seq").all(topicId) as any[];
  let n = 0, correct = 0, hardN = 0, hardCorrect = 0;
  let lastSeen: string | null = null;
  for (const a of answers) {
    const p = parsePayload(a.payload_json);
    n++;
    if (p.correct === true) correct++;
    if (p.difficulty === "Hard") { hardN++; if (p.correct === true) hardCorrect++; }
    if (!lastSeen || a.recorded_at > lastSeen) lastSeen = a.recorded_at;
  }
  const openErrors = Number((db.prepare("SELECT COUNT(*) AS n FROM error_events WHERE skill_node_id=? AND status='open'").get(topicId) as any).n || 0);
  db.prepare(`INSERT INTO skill_state(skill_node_id, mastery_state, reps, accuracy_rolling, hard_accuracy, last_seen, next_due, error_pressure, evidence_count, updated_at)
    VALUES(?,'new',?,?,?,?,?,?,?,?)
    ON CONFLICT(skill_node_id) DO UPDATE SET
      reps=excluded.reps, accuracy_rolling=excluded.accuracy_rolling, hard_accuracy=excluded.hard_accuracy,
      last_seen=excluded.last_seen, next_due=excluded.next_due, error_pressure=excluded.error_pressure,
      evidence_count=excluded.evidence_count, updated_at=excluded.updated_at`)
    .run(topicId, n, n ? correct / n : null, hardN ? hardCorrect / hardN : null, lastSeen,
      lastSeen ? addDays(lastSeen, 2) : null, openErrors, n, lastSeen);
}

// ---- gate_score → gate_runs (immutable record per gate event) --------------
function projectGateScore(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  // ULT-016: the band decision is computed from policy bands at score time and
  // stored on the gate_runs row at creation. gate_runs is immutable — a re-score
  // is a new record, never a mutation (I-18). Bands are read from policy data,
  // never hard-coded here.
  const gateKind = payload.gateKind ?? "checkpoint";
  const bands = gateBandsFor(db, row.day ?? 1, gateKind).bands;
  const decision = decideBand(Number.isInteger(payload.total) ? payload.total : null, bands);
  db.prepare(`INSERT OR REPLACE INTO gate_runs(id, day, gate_kind, source, total_score, rw_score, math_score, passed, band, contingency, notes, payload_json, created_at)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run(`gate_${row.id}`, row.day, gateKind, payload.source ?? null,
      Number.isInteger(payload.total) ? payload.total : null,
      Number.isInteger(payload.rw) ? payload.rw : null,
      Number.isInteger(payload.math) ? payload.math : null,
      decision.passed ? 1 : 0,
      decision.band,
      decision.contingency,
      typeof payload.notes === "string" ? payload.notes : null,
      row.payload_json, row.recorded_at);
}

// ---- block lifecycle → block_runs ------------------------------------------
// Read-modify-write merge: each lifecycle event folds into the block's row, so
// the row is a pure function of the event sequence (incremental capture and
// stream replay converge). block_runs has NOT NULL columns (day, block_kind,
// status, success_json) that only some events carry, so a COALESCE upsert is
// the wrong shape — an absent field must preserve the existing value, not
// overwrite it with a default. A block event missing its day or kind cannot be
// projected (the schema requires them); the evidence row still stands.
function projectBlock(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  const blockId = (typeof payload.blockId === "string" && payload.blockId) || row.block_id;
  if (!blockId) return;
  const id = `blk_${blockId}`;
  const status = row.kind === "block_started" ? "active"
    : row.kind === "block_paused" ? "paused"
    : row.kind === "block_resumed" ? "active"
    : row.kind === "block_closed" ? "closed" : "aborted";
  const isClose = row.kind === "block_closed";
  const isAbort = row.kind === "block_aborted";
  const isStart = row.kind === "block_started";
  const existing = db.prepare("SELECT * FROM block_runs WHERE id=?").get(id) as any;
  const pick = <T>(fromEvent: T | null, fallback: T | null | undefined): T | null => (fromEvent !== null && fromEvent !== undefined ? fromEvent : (fallback ?? null));
  const day = pick(row.day, existing?.day);
  const blockKind = pick(isStart && typeof payload.blockKind === "string" ? payload.blockKind : null, existing?.block_kind);
  if (day === null || blockKind === null) return; // schema requires both; evidence still recorded
  const merged = {
    id,
    day,
    block_kind: blockKind,
    planned_min: pick(isStart && Number.isInteger(payload.plannedMin) ? payload.plannedMin : null, existing?.planned_min),
    actual_min: pick(isClose && Number.isFinite(payload.actualMin) ? payload.actualMin : null, existing?.actual_min),
    planned_items: pick(isStart && Number.isInteger(payload.plannedItems) ? payload.plannedItems : null, existing?.planned_items),
    actual_items: pick(isClose && Number.isInteger(payload.actualItems) ? payload.actualItems : null, existing?.actual_items),
    status,
    why: pick(isStart && typeof payload.why === "string" ? payload.why : null, existing?.why),
    success_json: isClose ? JSON.stringify(Array.isArray(payload.successCriteria) ? payload.successCriteria : []) : (existing?.success_json ?? "{}"),
    started_at: pick(isStart ? row.recorded_at : null, existing?.started_at),
    ended_at: pick((isClose || isAbort) ? row.recorded_at : null, existing?.ended_at),
  };
  db.prepare(`INSERT INTO block_runs(id, day, block_kind, planned_min, actual_min, planned_items, actual_items, status, why, success_json, started_at, ended_at)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET
      day=excluded.day, block_kind=excluded.block_kind, planned_min=excluded.planned_min,
      actual_min=excluded.actual_min, planned_items=excluded.planned_items, actual_items=excluded.actual_items,
      status=excluded.status, why=excluded.why, success_json=excluded.success_json,
      started_at=excluded.started_at, ended_at=excluded.ended_at`)
    .run(merged.id, merged.day, merged.block_kind, merged.planned_min, merged.actual_min, merged.planned_items,
      merged.actual_items, merged.status, merged.why, merged.success_json, merged.started_at, merged.ended_at);
}

// ---- external_practice → external_practice_logs ----------------------------
function projectExternalPractice(db: any, row: EvidenceRow) {
  const payload = parsePayload(row.payload_json);
  db.prepare(`INSERT OR REPLACE INTO external_practice_logs(id, day, source, kind, domain, skill, difficulty, item_count, correct_count, minutes, notes, created_at)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run(`ext_${row.id}`, row.day, payload.source ?? null, payload.kind ?? null,
      typeof payload.domain === "string" ? payload.domain : null,
      typeof payload.skill === "string" ? payload.skill : null,
      typeof payload.difficulty === "string" ? payload.difficulty : null,
      Number.isInteger(payload.itemCount) ? payload.itemCount : null,
      Number.isInteger(payload.correctCount) ? payload.correctCount : null,
      Number.isInteger(payload.minutes) ? payload.minutes : null,
      typeof payload.notes === "string" ? payload.notes : null,
      row.recorded_at);
}

// ---- daily mark → daily_logs (recomputed per day from evidence) ------------
// S1 fills the columns the evidence supports: minutes_actual (closed blocks),
// hard_items (Hard answers), sleep_hours/energy. The full daily mark (trajectory,
// capacity, n-carrying figures) is the ledger's job (ULT-018, S4). Recomputed
// for every day-tagged event (see applyEvidenceProjection) so the row always
// reflects the complete evidence set for the day.
function recomputeDailyLog(db: any, day: number) {
  const rows = db.prepare("SELECT kind, payload_json, recorded_at FROM evidence WHERE day=? ORDER BY seq").all(day) as any[];
  let minutesActual = 0, hardItems = 0;
  let sleepHours: number | null = null, energy: number | null = null;
  let updatedAt: string | null = null;
  for (const r of rows) {
    const p = parsePayload(r.payload_json);
    if (r.kind === "block_closed" && Number.isFinite(p.actualMin)) minutesActual += Number(p.actualMin);
    if (r.kind === "answer" && p.difficulty === "Hard") hardItems++;
    if (r.kind === "sleep_energy") {
      if (Number.isFinite(p.sleepHours)) sleepHours = Number(p.sleepHours);
      if (Number.isInteger(p.energy)) energy = Number(p.energy);
    }
    if (!updatedAt || r.recorded_at > updatedAt) updatedAt = r.recorded_at;
  }
  // List only the columns this projection fills (in arg order); the remaining
  // daily_logs columns (capacity, planned minutes, grammar/vocab/IELTS splits,
  // notes) are left at their defaults until the ledger (ULT-018) owns them.
  db.prepare(`INSERT INTO daily_logs(day, minutes_actual, hard_items, sleep_hours, energy, updated_at)
    VALUES(?,?,?,?,?,?)
    ON CONFLICT(day) DO UPDATE SET
      minutes_actual=excluded.minutes_actual, hard_items=excluded.hard_items,
      sleep_hours=excluded.sleep_hours, energy=excluded.energy, updated_at=excluded.updated_at`)
    .run(day, minutesActual, hardItems, sleepHours, energy, updatedAt);
}

// ---- rebuild from the stream (NL2 closure) ---------------------------------
// Wipe the seven projection tables and replay the evidence stream in seq order.
// Deterministic: the same stream always yields identical tables (the rebuild
// determinism test proves it). Old projection rows are derived state, so wiping
// them is not a destructive path over learner output — the evidence stream is
// the source of truth and is never touched here.
export function rebuildProjections(db: any): { rebuilt: number; counts: Record<string, number> } {
  db.transaction(() => {
    for (const table of PROJECTION_TABLES) db.exec(`DELETE FROM ${table}`);
    const rows = db.prepare("SELECT * FROM evidence ORDER BY seq").all() as EvidenceRow[];
    for (const row of rows) applyEvidenceProjection(db, row);
  })();
  const counts: Record<string, number> = {};
  for (const table of PROJECTION_TABLES) counts[table] = Number((db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get() as any).n || 0);
  return { rebuilt: Number((db.prepare("SELECT COUNT(*) AS n FROM evidence").get() as any).n || 0), counts };
}