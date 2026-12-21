// Block lifecycle + day snapshots (ULT-011 / ULT-012).
//
// A day-stable snapshot of the fixed task list is written to day_plan_snapshots.
// Reloads and evidence such as missed reviews or checkpoints never change it.
//
// Block start/answer/close write through the single evidence path
// (server/domain/evidence.ts); the seven v5 projections, including block_runs,
// are derived in the same transaction (NL2).

import { now } from "../http/respond.ts";
import { currentDay, campaignStart } from "./plan.ts";
import { readBaselineRow } from "./campaign.ts";
import { recordEvidence, EVIDENCE_SOURCES } from "./evidence.ts";
import { applyEvidenceProjection } from "./projections.ts";
import { decide, DecideState, Block, admitBlocks } from "./scheduler.ts";

// Default capacity (8h) and the load-curve minute budgets (policy-core v1).
const DEFAULT_CAPACITY_MINUTES = 480;
const LOAD_CURVE_MINUTES: Record<string, number> = { A8: 480, B6: 360, C5: 300 };

// Snapshot id is deterministic per day + derivation sequence.
const snapshotId = (day: number, seq: number) => `snap-day-${day}-${seq}`;

const hasTable = (db: any, t: string) => Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(t));
const get = (db: any, sql: string, ...args: any[]) => db.prepare(sql).get(...args);
const all = (db: any, sql: string, ...args: any[]) => db.prepare(sql).all(...args);
const run = (db: any, sql: string, ...args: any[]) => db.prepare(sql).run(...args);

// ---- day snapshot -----------------------------------------------------------

export type DaySnapshot = {
  id: string;
  day: number;
  derivedAt: string;
  trigger: string;
  blocks: Block[];
  admitted: string[];
  deferred: string[];
  superseded: number;
};

const loadPolicy = (db: any): { gateDays: number[]; loadCurve: "A8" | "B6" | "C5"; capacityMinutes: number } => {
  const arc = get(db, "SELECT payload_json FROM policy_entries WHERE id='arc.default' AND kind='arc'") as any;
  let gateDays = [8, 15];
  let loadCurve: "A8" | "B6" | "C5" = "A8";
  let capacityMinutes = DEFAULT_CAPACITY_MINUTES;
  if (arc) {
    try {
      const payload = JSON.parse(arc.payload_json);
      if (Array.isArray(payload.gateDays)) gateDays = payload.gateDays as number[];
    } catch { /* keep defaults */ }
  }
  const campaign = get(db, "SELECT capacity_scenario, daily_minutes_target FROM campaign WHERE id=1") as any;
  if (campaign) {
    const scenario = String(campaign.capacity_scenario || "A8");
    if (scenario === "A8" || scenario === "B6" || scenario === "C5") loadCurve = scenario;
    const minutes = Number(campaign.daily_minutes_target);
    if (Number.isFinite(minutes) && minutes > 0) capacityMinutes = minutes;
    else capacityMinutes = LOAD_CURVE_MINUTES[loadCurve] ?? DEFAULT_CAPACITY_MINUTES;
  }
  return { gateDays, loadCurve, capacityMinutes };
};

// Today's tasks, converted to candidate blocks (not yet capacity-bound).
const taskCandidates = (db: any, day: number): Block[] => {
  const tasks = all(db, `SELECT id, kind, title, description, topic_id, href, estimate_min, planned_min, planned_items, completed,
    block_kind, quota_json, success_criteria, why, priority, optional
    FROM tasks WHERE day_num=? AND active=1 ORDER BY sort_order`, day) as any[];
  const blocks: Block[] = [];
  for (const t of tasks) {
    const kind = (t.kind === "mock" ? "mock"
      : t.kind === "lesson" ? "task"
      : t.kind === "practice" ? "practice"
      : t.kind === "revision" ? "review"
      : t.kind === "vocabulary" ? "review"
      : t.kind === "desmos" ? "practice"
      : t.kind === "taper" ? "task"
      : t.kind === "orientation" ? "task"
      : "task") as Block["kind"];
    let successCriteria: string[] = [];
    try { if (t.success_criteria) successCriteria = JSON.parse(t.success_criteria).filter((s: any) => typeof s === "string"); } catch { successCriteria = [t.description || "Complete the task and record evidence."]; }
    if (successCriteria.length === 0) successCriteria = [t.description || "Complete the task and record evidence."];
    let plannedItems: number | undefined;
    try { if (t.quota_json) { const q = JSON.parse(t.quota_json); if (q.items != null) plannedItems = Number(q.items); } } catch {}
    if (plannedItems === undefined && t.planned_items != null) plannedItems = Number(t.planned_items);
    blocks.push({
      id: String(t.id), kind, title: String(t.title),
      why: String(t.why || t.description || ""), durationMin: Number(t.estimate_min || t.planned_min || 25),
      plannedItems, plannedMinutes: t.planned_min != null ? Number(t.planned_min) : undefined,
      successCriteria, route: String(t.href || "/plan"), inputs: { taskId: String(t.id), day },
      blocked: false,
    });
  }
  return blocks;
};

// Only the versioned task rows participate in the immutable daily sequence.
const buildCandidates = (db: any, day: number): Block[] => taskCandidates(db, day);

const fixedSnapshot = (db: any, day: number, snapshot: DaySnapshot | null, active: string | null): DaySnapshot | null => {
  if (!snapshot) return null;
  const taskBlocks = taskCandidates(db, day);
  const taskIds = new Set(taskBlocks.map((block) => block.id));
  const activeLegacyBlock = active && !taskIds.has(active)
    ? snapshot.blocks.find((block) => block.id === active) || null
    : null;
  return {
    ...snapshot,
    blocks: activeLegacyBlock ? [...taskBlocks, activeLegacyBlock] : taskBlocks,
    admitted: activeLegacyBlock ? [...taskIds, activeLegacyBlock.id] : [...taskIds],
    deferred: [],
  };
};

// Compose the live decision state for a day from the database + snapshot.
export const composeState = (db: any, day: number, clock: { now: string }, snapshot: DaySnapshot | null): DecideState => {
  const baseline = readBaselineRow(db);
  const { gateDays, loadCurve, capacityMinutes } = loadPolicy(db);
  const gateRuns = all(db, `SELECT day, gate_kind AS gateKind, total_score AS total FROM gate_runs ORDER BY created_at DESC`) as any[];
  const scored = new Map<number, boolean>();
  for (const g of gateRuns) scored.set(Number(g.day), Boolean(g.total));
  const gateRunObjs: { day: number; gateKind: string; scored: boolean }[] = [];
  const seen = new Set<number>();
  for (const g of gateRuns) {
    const d = Number(g.day);
    if (seen.has(d)) continue; seen.add(d);
    gateRunObjs.push({ day: d, gateKind: String(g.gateKind), scored: Boolean(scored.get(d)) });
  }
  const openTribunal = hasTable(db, "tribunal_items")
    ? Number(get(db, "SELECT COUNT(*) AS n FROM tribunal_items WHERE status='open'")?.n || 0)
    : 0;
  const dueTopics = Number(get(db, "SELECT COUNT(*) AS n FROM revision_queue WHERE next_due<=?", clock.now)?.n || 0);
  const vocabDue = Number(get(db, "SELECT COUNT(*) AS n FROM vocabulary WHERE next_review IS NOT NULL AND next_review<=?", clock.now)?.n || 0);

  const active = activeBlockId(db, day);
  const safeSnapshot = fixedSnapshot(db, day, snapshot, active);
  const admitted: Block[] = (safeSnapshot ? safeSnapshot.blocks : []).filter((b) => safeSnapshot?.admitted.includes(b.id));
  const taskIds = new Set((all(db, "SELECT id FROM tasks WHERE day_num=? AND active=1", day) as any[]).map((row) => String(row.id)));
  const closed = [...new Set([
    ...closedBlockIds(db, day).filter((id) => taskIds.has(id)),
    ...(all(db, "SELECT id FROM tasks WHERE day_num=? AND active=1 AND completed=1", day) as any[]).map((row) => String(row.id)),
  ])];

  return {
    day, now: clock.now, baseline, gateDays, gateRuns: gateRunObjs, openTribunal, dueTopics, vocabDue,
    admitted, closed, active, capacityMinutes, loadCurve,
  };
};

const activeBlockId = (db: any, day: number): string | null => {
  const row = get(db, `SELECT id FROM block_runs WHERE day=? AND status='active' ORDER BY started_at DESC LIMIT 1`, day) as any;
  if (!row) return null;
  return stripBlk(String(row.id));
};

const closedBlockIds = (db: any, day: number): string[] => {
  const rows = all(db, `SELECT id FROM block_runs WHERE day=? AND status='closed' ORDER BY ended_at`, day) as any[];
  return rows.map((r: any) => stripBlk(String(r.id)));
};

const stripBlk = (id: string): string => id.startsWith("blk_") ? id.slice(4) : id;
const blk = (id: string): string => id.startsWith("blk_") ? id : `blk_${id}`;

// ---- morning derivation -----------------------------------------------------

// Derive the fixed task list once and snapshot it. Reloading never changes it.
export function deriveDayPlan(db: any, day: number, clock: { now: string }, trigger = "morning"): DaySnapshot {
  const { loadCurve, capacityMinutes } = loadPolicy(db);
  const candidates = buildCandidates(db, day);
  const { admitted, deferred } = admitBlocks({ candidates, capacityMinutes, loadCurve });

  // Supersede any earlier snapshot for this day, then write the new one.
  run(db, `UPDATE day_plan_snapshots SET superseded=1 WHERE day=? AND superseded=0`, day);
  const existing = get(db, `SELECT COUNT(*) AS n FROM day_plan_snapshots WHERE day=?`, day) as any;
  const seq = Number(existing?.n || 0) + 1;
  const id = snapshotId(day, seq);
  const ts = clock.now;
  run(db, `INSERT INTO day_plan_snapshots(id, day, derived_at, trigger, blocks_json, admitted_json, deferred_json, superseded)
    VALUES(?,?,?,?,?,?,?,0)`,
    id, day, ts, trigger, JSON.stringify(candidates), JSON.stringify(admitted.map((b) => b.id)), JSON.stringify(deferred.map((b) => b.id)));

  return { id, day, derivedAt: ts, trigger, blocks: candidates, admitted: admitted.map((b) => b.id), deferred: deferred.map((b) => b.id), superseded: 0 };
};

export const getSnapshot = (db: any, day: number): DaySnapshot | null => {
  const row = get(db, `SELECT * FROM day_plan_snapshots WHERE day=? AND superseded=0 ORDER BY derived_at DESC LIMIT 1`, day) as any;
  if (!row) return null;
  let blocks: Block[] = [], admitted: string[] = [], deferred: string[] = [];
  try { blocks = JSON.parse(row.blocks_json || "[]"); } catch {}
  try { admitted = JSON.parse(row.admitted_json || "[]"); } catch {}
  try { deferred = JSON.parse(row.deferred_json || "[]"); } catch {}
  return { id: String(row.id), day: Number(row.day), derivedAt: String(row.derived_at), trigger: String(row.trigger),
    blocks, admitted, deferred, superseded: Number(row.superseded) };
};

// ---- block lifecycle --------------------------------------------------------

export type StartBlockResult = { ok: true; block: { id: string; day: number; status: string; startedAt: string } } | { error: string; status: 409 | 404 };

export function startBlock(db: any, blockId: string, clockNow: string): StartBlockResult {
  // Admission control: one active block at a time.
  const day = currentDay(db);
  const active = activeBlockId(db, day);
  if (active) return { error: `Block ${active} is already active; close it before starting another.`, status: 409 };

  const snapshot = getSnapshot(db, day) ?? deriveDayPlan(db, day, { now: clockNow });
  const state = composeState(db, day, { now: clockNow }, snapshot);
  const next = decide(state, { now: clockNow });
  if (next.kind === "complete" || next.blockId !== blockId) {
    return { error: "Only the next scheduled block can be started.", status: 409 };
  }

  const block = knownBlock(db, day, blockId);
  if (!block) return { error: `Unknown block ${blockId}.`, status: 404 };

  const payload = { blockId, blockKind: block.kind, title: block.title, plannedMin: block.durationMin, plannedItems: block.plannedItems, why: block.why };
  const ev = recordEvidence(db, { kind: "block_started", day, blockId, payload, source: "app" });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };
  return { ok: true, block: { id: blockId, day, status: "active", startedAt: ev.evidence.recordedAt } };
};

export type AnswerBlockResult = { ok: true; evidence: any } | { error: string; status: 400 | 404 | 409 };

export function answerBlock(db: any, blockId: string, body: any, clockNow: string): AnswerBlockResult {
  const day = currentDay(db);
  const active = activeBlockId(db, day);
  if (active !== blockId) return { error: `Block ${blockId} is not the active block.`, status: 409 };
  const questionId = body?.questionId;
  if (typeof questionId !== "string" || !questionId) return { error: "answer requires a questionId.", status: 400 };
  const q = get(db, "SELECT id, topic_id, answer_index, choices_json, question_type, difficulty FROM questions WHERE id=?", questionId) as any;
  if (!q) return { error: "Question not found.", status: 404 };
  let serverCorrect = false;
  if (q.question_type === "spr") {
    const accepted = JSON.parse(q.choices_json || "[]");
    const entered = Number(String(body.selectedAnswer ?? "").trim());
    serverCorrect = String(body.selectedAnswer ?? "").trim() !== "" && Number.isFinite(entered) && accepted.length > 0 && Math.abs(entered - Number(accepted[0])) < 1e-8;
  } else {
    serverCorrect = String(body.selectedAnswer ?? "").trim() === String(q.answer_index);
  }
  const payload: any = { questionId, selectedAnswer: String(body.selectedAnswer ?? ""), correct: serverCorrect, mode: body.mode || "learning", topicId: q.topic_id };
  if (body.confidence && ["sure", "unsure", "guess"].includes(body.confidence)) payload.confidence = body.confidence;
  if (q.difficulty && ["Easy", "Medium", "Hard"].includes(q.difficulty)) payload.difficulty = q.difficulty;

  const ev = recordEvidence(db, { kind: "answer", day, blockId, questionId, topicId: q.topic_id, payload, source: "app" });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };
  return { ok: true, evidence: ev.evidence };
};

export type CloseBlockResult = { ok: true; block: { id: string; day: number; status: string; actualMin?: number; successCriteria: string[] } } | { error: string; status: 409 | 400 };

export function closeBlock(db: any, blockId: string, body: any, clockNow: string): CloseBlockResult {
  const day = currentDay(db);
  const active = activeBlockId(db, day);
  if (active !== blockId) return { error: `Block ${blockId} is not the active block.`, status: 409 };
  const status = body?.status;
  if (!["completed", "partial", "aborted"].includes(status)) return { error: "status must be 'completed', 'partial', or 'aborted'.", status: 400 };
  const successCriteria = Array.isArray(body?.successCriteria) ? body.successCriteria.filter((s: any) => typeof s === "string") : [];
  const payload: any = { blockId, status, successCriteria };
  const started = db.prepare("SELECT recorded_at FROM evidence WHERE kind='block_started' AND block_id=? ORDER BY seq DESC LIMIT 1").get(blockId) as any;
  const startedMs = started ? new Date(String(started.recorded_at)).getTime() : new Date(clockNow).getTime();
  const measuredNow = new Date(clockNow).getTime();
  const serverActualMin = Math.max(0, Math.round((measuredNow - startedMs) / 60000));
  payload.actualMin = serverActualMin;
  if (body.actualItems != null) payload.actualItems = Number(body.actualItems);
  if (body.notes != null) payload.notes = String(body.notes);

  const ev = recordEvidence(db, { kind: "block_closed", day, blockId, payload, source: "app" });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };
  if (status === "completed") {
    run(db, "UPDATE tasks SET completed=1,completed_at=? WHERE id=? AND day_num=? AND active=1", clockNow, blockId, day);
  }
  return { ok: true, block: { id: blockId, day, status, actualMin: payload.actualMin, successCriteria } };
};

export type AbortBlockResult = { ok: true; block: { id: string; day: number; status: string } } | { error: string; status: 409 };

export function abortBlock(db: any, blockId: string, reason: string, clockNow: string): AbortBlockResult {
  const day = currentDay(db);
  const active = activeBlockId(db, day);
  if (active !== blockId) return { error: `Block ${blockId} is not the active block.`, status: 409 };
  const ev = recordEvidence(db, { kind: "block_aborted", day, blockId, payload: { blockId, reason }, source: "app" });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };
  return { ok: true, block: { id: blockId, day, status: "aborted" } };
};

// A startable block must be one of today's versioned campaign tasks.
const knownBlock = (db: any, day: number, blockId: string): Block | null => {
  return taskCandidates(db, day).find((block) => block.id === blockId) || null;
};

// ---- mission action (the /api/mission projection) ---------------------------

export type MissionResult = {
  nextAction: any; // NextAction
  campaignStart: string;
  activeBlockId: string | null;
  dayProgress: { admitted: number; closed: number; deferred: number; minutesSpent: number; capacityMinutes: number };
  snapshot: DaySnapshot;
  inRecovery: boolean;
} | { error: string; status: 500 };

export function missionAction(db: any, day: number | undefined, clock: { now: string }): MissionResult {
  const d = day ?? currentDay(db);
  const storedSnapshot = getSnapshot(db, d) ?? deriveDayPlan(db, d, clock);
  const snapshot = fixedSnapshot(db, d, storedSnapshot, activeBlockId(db, d)) || storedSnapshot;
  const state = composeState(db, d, clock, snapshot);
  const nextAction = decide(state, clock);

  const closed = state.closed.length;
  const minutesSpent = minutesSpentToday(db, d);
  return {
    nextAction,
    campaignStart: String((get(db, "SELECT start_date FROM campaign WHERE id=1") as any)?.start_date || "2026-12-19"),
    activeBlockId: activeBlockId(db, d),
    dayProgress: { admitted: state.admitted.length, closed, deferred: snapshot.deferred.length, minutesSpent, capacityMinutes: state.capacityMinutes },
    snapshot,
    inRecovery: false,
  };
};

const minutesSpentToday = (db: any, day: number): number => {
  const row = get(db, `SELECT COALESCE(SUM(actual_min),0) AS m FROM block_runs WHERE day=? AND status='closed'`, day) as any;
  return Number(row?.m || 0);
};

// ---- andon ------------------------------------------------------------------

export type AndonResult = { ok: true; evidence: any } | { error: string; status: 400 };

export function recordAndon(db: any, day: number | undefined, reason: string | undefined, clock: { now: string }): AndonResult {
  const d = day ?? currentDay(db);
  const ev = recordEvidence(db, { kind: "andon", day: d, payload: { reason }, source: "app" });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };
  return { ok: true, evidence: ev.evidence };
};
