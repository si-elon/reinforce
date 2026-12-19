// The single evidence write path (ULT-007, invariant I-2). Every learner
// output is an append-only `evidence` row: this module is the only writer from
// application code. Per-kind payload validation is the poka-yoke point — a
// malformed event (a full-mock gate score missing its five components, an
// empty deviation cause) is rejected here, not papered over in a UI hint.
//
// Server-only truth (invariant I-3): `recorded_at` and `seq` are minted by the
// server; `timeMs` on an answer is supplied only by the server-measured attempt
// path, never by a client body. The payload denylist makes client-claimed
// timing and ordering unrepresentable at the evidence door.
//
// Projections (the seven v5 engine tables) are applied in the same transaction
// as the insert (data_model.md §1.1), and can be wiped and rebuilt from the
// stream alone (domain/projections.ts, NL2).
import { randomBytes } from "node:crypto";
import { now } from "../http/respond.ts";
import { applyEvidenceProjection, type EvidenceRow } from "./projections.ts";

export const EVIDENCE_KINDS = [
  "answer", "block_started", "block_paused", "block_resumed", "block_closed", "block_aborted",
  "deviation", "gate_score", "external_practice", "sleep_energy", "andon", "note",
  "settings_change", "rederive", "import_restore",
] as const;
export type EvidenceKind = (typeof EVIDENCE_KINDS)[number];

// Recording-source vocabulary (data_model.md §1.1). The column records where
// the event came from; instrument-specific sources for gate scores live in the
// payload and are validated per kind.
export const EVIDENCE_SOURCES = ["app", "bluebook", "cb_qb", "paper", "khan", "external", "manual", "import"] as const;

// Gate-score instrument sources. SAT gates share the mock-source vocabulary
// (domain/resources.ts MOCK_SOURCES); IELTS gates use the provenance labels
// from the rival's byproduct model (official | external_assessed | self_assessed | mock).
const GATE_SOURCES_SAT = ["bluebook", "paper", "qb", "simulation"];
const GATE_SOURCES_IELTS = ["official", "external_assessed", "self_assessed", "mock"];
const IELTS_FULL_MOCK_COMPONENTS = ["listening", "academic-reading", "writing", "speaking", "overall"];

// Fields a client must never supply on any kind: timing and ordering are
// server-minted (I-3), identity is server-minted, and timestamps are the
// server's. Rejecting them here is defense in depth over the per-kind schemas.
const DENY_FIELDS = new Set([
  "timeMs", "time_ms", "recordedAt", "recorded_at", "timestamp", "seq", "id",
  "createdAt", "created_at", "updatedAt", "updated_at",
]);

export type EvidenceInput = {
  kind: string;
  payload?: any;
  day?: number | null;
  blockId?: string | null;
  questionId?: string | null;
  topicId?: string | null;
  skillRefs?: string[];
  source?: string;
  /** Server-measured attempt window (ms). Only the attempt path supplies this;
   *  the HTTP route never reads a client time field. */
  measuredMs?: number;
};

export type EvidenceResult =
  | { ok: true; evidence: { id: string; kind: string; day: number | null; blockId: string | null; questionId: string | null; topicId: string | null; skillRefs: string[]; payload: any; source: string; recordedAt: string; seq: number } }
  | { error: string; status: 400 | 422 };

// ---- payload validation helpers -------------------------------------------
const isStr = (v: any) => typeof v === "string" && v.trim().length > 0;
const isInt = (v: any) => Number.isInteger(v);
const isNum = (v: any) => typeof v === "number" && Number.isFinite(v);
const isBool = (v: any) => typeof v === "boolean";
const isArr = (v: any) => Array.isArray(v);
const oneOf = (v: any, list: readonly string[]) => list.includes(String(v));

const strField = (payload: any, key: string, label: string, required: boolean, max = 2000): string | null => {
  const v = payload[key];
  if (v === undefined || v === null || v === "") return required ? `${label} is required.` : null;
  if (!isStr(v)) return `${label} must be a non-empty string.`;
  if (String(v).length > max) return `${label} must be at most ${max} characters.`;
  return null;
};

// Per-kind payload validation. Returns an error message, or null when sound.
// Unknown fields are rejected (the schema is the contract); cross-field rules
// (sections add up, full-mock completeness) live here too.
export function validateEvidencePayload(kind: EvidenceKind, payload: any): string | null {
  if (payload === undefined || payload === null) payload = {};
  if (typeof payload !== "object" || Array.isArray(payload)) return "payload must be a JSON object.";
  const keys = Object.keys(payload);
  const deny = keys.find((k) => DENY_FIELDS.has(k));
  if (deny) return `The field "${deny}" is server-controlled and cannot be supplied by a client.`;

  switch (kind) {
    case "answer": {
      // Re-quiz answers (ULT-015) carry `requiz` and `tribunalItemId` so the
      // projection can route them to the exit-rule engine. They are still
      // ordinary answer evidence — server-measured timing, question enrichment.
      const known = ["questionId", "selectedAnswer", "correct", "mode", "confidence", "topicId", "difficulty", "requiz", "tribunalItemId"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for answer: ${unknown.join(", ")}.`;
      if (!isStr(payload.questionId)) return "answer requires a questionId.";
      if (!isStr(payload.selectedAnswer)) return "answer requires a selectedAnswer.";
      // correct is not accepted as a client-controlled grade. It may be
      // present in legacy payloads, but the server recomputes it.
      if (payload.correct !== undefined && !isBool(payload.correct)) return "answer correct must be a boolean.";
      if (!oneOf(payload.mode, ["learning", "exam"])) return "answer mode must be 'learning' or 'exam'.";
      if (payload.confidence !== undefined && payload.confidence !== null && !oneOf(payload.confidence, ["sure", "unsure", "guess"])) return "answer confidence must be 'sure', 'unsure', or 'guess'.";
      if (payload.topicId !== undefined && payload.topicId !== null && !isStr(payload.topicId)) return "answer topicId must be a string.";
      if (payload.difficulty !== undefined && payload.difficulty !== null && !oneOf(payload.difficulty, ["Easy", "Medium", "Hard"])) return "answer difficulty must be Easy, Medium, or Hard.";
      return null;
    }
    case "block_started": {
      const known = ["blockId", "blockKind", "title", "plannedMin", "plannedItems", "why"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for block_started: ${unknown.join(", ")}.`;
      if (!isStr(payload.blockId)) return "block_started requires a blockId.";
      if (payload.blockKind !== undefined && payload.blockKind !== null && !isStr(payload.blockKind)) return "block_started blockKind must be a string.";
      if (payload.title !== undefined && payload.title !== null) { const e = strField(payload, "title", "block_started title", false, 300); if (e) return e; }
      if (payload.plannedMin !== undefined && payload.plannedMin !== null && (!isInt(payload.plannedMin) || payload.plannedMin < 0 || payload.plannedMin > 1440)) return "block_started plannedMin must be 0..1440.";
      if (payload.plannedItems !== undefined && payload.plannedItems !== null && (!isInt(payload.plannedItems) || payload.plannedItems < 0)) return "block_started plannedItems must be a non-negative integer.";
      if (payload.why !== undefined && payload.why !== null) { const e = strField(payload, "why", "block_started why", false, 500); if (e) return e; }
      return null;
    }
    case "block_paused":
    case "block_resumed": {
      const known = ["blockId", "notes"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for ${kind}: ${unknown.join(", ")}.`;
      if (!isStr(payload.blockId)) return `${kind} requires a blockId.`;
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", `${kind} notes`, false, 500); if (e) return e; }
      return null;
    }
    case "block_closed": {
      const known = ["blockId", "status", "actualMin", "actualItems", "successCriteria", "notes"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for block_closed: ${unknown.join(", ")}.`;
      if (!isStr(payload.blockId)) return "block_closed requires a blockId.";
      if (!oneOf(payload.status, ["completed", "partial", "aborted"])) return "block_closed status must be 'completed', 'partial', or 'aborted'.";
      if (payload.actualMin !== undefined && payload.actualMin !== null && (!isNum(payload.actualMin) || payload.actualMin < 0 || payload.actualMin > 1440)) return "block_closed actualMin must be 0..1440.";
      if (payload.actualItems !== undefined && payload.actualItems !== null && (!isInt(payload.actualItems) || payload.actualItems < 0)) return "block_closed actualItems must be a non-negative integer.";
      if (payload.successCriteria !== undefined && payload.successCriteria !== null && (!isArr(payload.successCriteria) || payload.successCriteria.some((s: any) => !isStr(s)))) return "block_closed successCriteria must be an array of strings.";
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", "block_closed notes", false, 500); if (e) return e; }
      return null;
    }
    case "block_aborted": {
      const known = ["blockId", "reason", "notes"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for block_aborted: ${unknown.join(", ")}.`;
      if (!isStr(payload.blockId)) return "block_aborted requires a blockId.";
      if (payload.reason !== undefined && payload.reason !== null) { const e = strField(payload, "reason", "block_aborted reason", false, 500); if (e) return e; }
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", "block_aborted notes", false, 500); if (e) return e; }
      return null;
    }
    case "deviation": {
      const known = ["whatHappened", "cause", "correctionRule", "chosen", "correct", "confidence", "severity", "topicId", "questionId", "blockId"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for deviation: ${unknown.join(", ")}.`;
      // Blameless capture is poka-yoke'd: the form cannot submit empty (NL3).
      if (!isStr(payload.whatHappened)) return "deviation requires whatHappened (what actually happened).";
      if (!isStr(payload.cause)) return "deviation requires a cause — the blameless capture is incomplete without it.";
      if (!isStr(payload.correctionRule)) return "deviation requires a one-sentence correctionRule — the form cannot submit empty.";
      if (payload.chosen !== undefined && payload.chosen !== null && !isStr(payload.chosen)) return "deviation chosen must be a string.";
      if (payload.correct !== undefined && payload.correct !== null && !isBool(payload.correct)) return "deviation correct must be a boolean.";
      if (payload.confidence !== undefined && payload.confidence !== null && !oneOf(payload.confidence, ["sure", "unsure", "guess"])) return "deviation confidence must be 'sure', 'unsure', or 'guess'.";
      if (payload.severity !== undefined && payload.severity !== null && (!isInt(payload.severity) || payload.severity < 1 || payload.severity > 5)) return "deviation severity must be an integer 1..5.";
      if (payload.topicId !== undefined && payload.topicId !== null && !isStr(payload.topicId)) return "deviation topicId must be a string.";
      if (payload.questionId !== undefined && payload.questionId !== null && !isStr(payload.questionId)) return "deviation questionId must be a string.";
      if (payload.blockId !== undefined && payload.blockId !== null && !isStr(payload.blockId)) return "deviation blockId must be a string.";
      return null;
    }
    case "gate_score": {
      const known = ["gateKind", "source", "total", "rw", "math", "components", "notes", "mockId", "testDate"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for gate_score: ${unknown.join(", ")}.`;
      if (!oneOf(payload.gateKind, ["baseline", "checkpoint", "simulation", "ielts_full_mock"])) return "gate_score gateKind must be 'baseline', 'checkpoint', 'simulation', or 'ielts_full_mock'.";
      if (!isStr(payload.source)) return "gate_score requires a source (the instrument the score came from).";
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", "gate_score notes", false, 2000); if (e) return e; }
      // Optional provenance the write paths attach: which mock slot, and the
      // learner-reported test date (kept separate from the server recorded_at).
      if (payload.mockId !== undefined && payload.mockId !== null && !isInt(payload.mockId)) return "gate_score mockId must be an integer.";
      if (payload.testDate !== undefined && payload.testDate !== null && !isStr(payload.testDate)) return "gate_score testDate must be a string.";
      if (payload.gateKind === "ielts_full_mock") {
        // The data_model poka-yoke: a full-mock gate score without its five
        // components is rejected here, not in a UI hint.
        if (!oneOf(payload.source, GATE_SOURCES_IELTS)) return `ielts_full_mock source must be one of: ${GATE_SOURCES_IELTS.join(", ")}.`;
        if (!isArr(payload.components)) return "ielts_full_mock requires a components array.";
        const have = new Set((payload.components as any[]).filter((c) => c && typeof c === "object").map((c) => c.component));
        const missing = IELTS_FULL_MOCK_COMPONENTS.filter((c) => !have.has(c));
        if (missing.length) return `ielts_full_mock requires all five components; missing: ${missing.join(", ")}.`;
        for (const c of payload.components as any[]) {
          if (!isNum(c.band) || c.band < 0 || c.band > 9 || c.band * 2 !== Math.round(c.band * 2)) return "IELTS component bands must be 0..9 in 0.5 steps.";
        }
        return null;
      }
      if (!oneOf(payload.source, GATE_SOURCES_SAT)) return `gate_score source must be one of: ${GATE_SOURCES_SAT.join(", ")}.`;
      const total = Number(payload.total), rw = Number(payload.rw), math = Number(payload.math);
      if (!isInt(total) || total < 400 || total > 1600) return "gate_score total must be a whole SAT score between 400 and 1600.";
      if (!isInt(rw) || rw < 200 || rw > 800) return "gate_score rw must be a whole section score between 200 and 800.";
      if (!isInt(math) || math < 200 || math > 800) return "gate_score math must be a whole section score between 200 and 800.";
      if (rw + math !== total) return "Section scores must add up to the total.";
      return null;
    }
    case "external_practice": {
      const known = ["source", "kind", "domain", "skill", "difficulty", "itemCount", "correctCount", "minutes", "notes"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for external_practice: ${unknown.join(", ")}.`;
      if (!isStr(payload.source)) return "external_practice requires a source (e.g. cb_qb, bluebook, khan, paper, external).";
      if (!isStr(payload.kind)) return "external_practice requires a kind (e.g. question_bank, full_test, section, drill).";
      if (payload.domain !== undefined && payload.domain !== null && !isStr(payload.domain)) return "external_practice domain must be a string.";
      if (payload.skill !== undefined && payload.skill !== null && !isStr(payload.skill)) return "external_practice skill must be a string.";
      if (payload.difficulty !== undefined && payload.difficulty !== null && !oneOf(payload.difficulty, ["Easy", "Medium", "Hard"])) return "external_practice difficulty must be Easy, Medium, or Hard.";
      if (!isInt(payload.itemCount) || payload.itemCount < 1) return "external_practice requires a positive integer itemCount.";
      if (payload.correctCount !== undefined && payload.correctCount !== null && (!isInt(payload.correctCount) || payload.correctCount < 0 || payload.correctCount > Number(payload.itemCount))) return "external_practice correctCount must be between 0 and itemCount.";
      if (payload.minutes !== undefined && payload.minutes !== null && (!isInt(payload.minutes) || payload.minutes < 0 || payload.minutes > 1440)) return "external_practice minutes must be 0..1440.";
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", "external_practice notes", false, 2000); if (e) return e; }
      return null;
    }
    case "sleep_energy": {
      const known = ["sleepHours", "energy", "notes"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for sleep_energy: ${unknown.join(", ")}.`;
      if (!isNum(payload.sleepHours) || payload.sleepHours < 0 || payload.sleepHours > 24) return "sleep_energy requires sleepHours between 0 and 24.";
      if (payload.energy !== undefined && payload.energy !== null && (!isInt(payload.energy) || payload.energy < 1 || payload.energy > 5)) return "sleep_energy energy must be an integer 1..5.";
      if (payload.notes !== undefined && payload.notes !== null) { const e = strField(payload, "notes", "sleep_energy notes", false, 500); if (e) return e; }
      return null;
    }
    case "andon": {
      const known = ["reason"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for andon: ${unknown.join(", ")}.`;
      if (payload.reason !== undefined && payload.reason !== null) { const e = strField(payload, "reason", "andon reason", false, 500); if (e) return e; }
      return null; // andon always succeeds — stopping the line is sacred (D-ULTRA-15)
    }
    case "note": {
      const known = ["text"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for note: ${unknown.join(", ")}.`;
      if (!isStr(payload.text)) return "note requires text.";
      if (String(payload.text).length > 2000) return "note text must be at most 2000 characters.";
      return null;
    }
    case "settings_change": {
      const known = ["field", "oldValue", "newValue"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for settings_change: ${unknown.join(", ")}.`;
      if (!isStr(payload.field)) return "settings_change requires a field name.";
      return null;
    }
    case "rederive": {
      const known = ["trigger", "reason"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for rederive: ${unknown.join(", ")}.`;
      if (!isStr(payload.trigger)) return "rederive requires a trigger.";
      if (payload.reason !== undefined && payload.reason !== null) { const e = strField(payload, "reason", "rederive reason", false, 500); if (e) return e; }
      return null;
    }
    case "import_restore": {
      const known = ["description"];
      const unknown = keys.filter((k) => !known.includes(k));
      if (unknown.length) return `Unknown payload field(s) for import_restore: ${unknown.join(", ")}.`;
      if (!isStr(payload.description)) return "import_restore requires a description.";
      return null;
    }
    default:
      return `Unknown evidence kind: ${kind}.`;
  }
}

// ---- the write path --------------------------------------------------------

export const newEvidenceId = () => `ev_${Math.floor(Date.now() / 1000)}_${randomBytes(4).toString("hex")}`;
export const nextEvidenceSeq = (db: any) => Number((db.prepare("SELECT COALESCE(MAX(seq), 0) AS s FROM evidence").get() as any).s || 0) + 1;

// Raw insert of a fully-formed evidence row. No validation, no projection, no
// transaction of its own — the caller owns atomicity. Used by recordEvidence
// and by the v6 migration backfill (which projects inside its own transaction).
export function insertEvidenceRow(db: any, row: EvidenceRow) {
  db.prepare(`INSERT INTO evidence(id, kind, day, block_id, question_id, topic_id, skill_refs_json, payload_json, source, recorded_at, seq)
    VALUES(?,?,?,?,?,?,?,?,?,?,?)`)
    .run(row.id, row.kind, row.day, row.block_id, row.question_id, row.topic_id, row.skill_refs_json, row.payload_json, row.source, row.recorded_at, row.seq);
}

// The single insert-only evidence write path. Validates kind + payload,
// enriches server-side truth (question existence, topic, server-measured time),
// mints id/seq/recorded_at, inserts the row, and applies projections — all in
// one transaction. Returns the stored evidence or a 400/422 error.
export function recordEvidence(db: any, input: EvidenceInput): EvidenceResult {
  const kind = String(input.kind ?? "");
  if (!EVIDENCE_KINDS.includes(kind as EvidenceKind)) {
    return { error: `Unknown evidence kind "${kind}". Valid kinds: ${EVIDENCE_KINDS.join(", ")}.`, status: 422 };
  }
  const payloadError = validateEvidencePayload(kind as EvidenceKind, input.payload ?? {});
  if (payloadError) return { error: payloadError, status: 400 };
  const payload = input.payload ?? {};

  // Identity + topic enrichment (server-side truth where the server knows it).
  let questionId = input.questionId != null ? String(input.questionId) : (isStr(payload.questionId) ? String(payload.questionId) : null);
  let topicId = input.topicId != null ? String(input.topicId) : (isStr(payload.topicId) ? String(payload.topicId) : null);
  if (kind === "answer") {
    if (!questionId) return { error: "answer evidence requires a questionId.", status: 400 };
    const q = db.prepare("SELECT id, topic_id, answer_index, choices_json, question_type, difficulty FROM questions WHERE id=?").get(questionId) as any;
    if (!q) return { error: "Question not found.", status: 400 };
    questionId = q.id;
    if (!topicId) topicId = q.topic_id;
    const selected = isStr(payload.selectedAnswer) ? String(payload.selectedAnswer).trim() : "";
    let serverCorrect = false;
    if (q.question_type === "spr") {
      const accepted = JSON.parse(q.choices_json || "[]");
      const entered = Number(selected);
      serverCorrect = selected !== "" && Number.isFinite(entered) && accepted.length > 0 && Math.abs(entered - Number(accepted[0])) < 1e-8;
    } else {
      serverCorrect = selected === String(q.answer_index);
    }
    payload.correct = serverCorrect;
    if (!payload.difficulty && q.difficulty) payload.difficulty = q.difficulty;
  }

  let day: number | null = null;
  if (input.day !== undefined && input.day !== null) {
    const d = Number(input.day);
    if (!isInt(d) || d < 1 || d > 45) return { error: "day must be an integer between 1 and 45.", status: 400 };
    day = d;
  }

  const source = input.source != null ? String(input.source) : "app";
  if (!EVIDENCE_SOURCES.includes(source as any)) return { error: `source must be one of: ${EVIDENCE_SOURCES.join(", ")}.`, status: 400 };

  let skillRefs: string[] = [];
  if (input.skillRefs !== undefined && input.skillRefs !== null) {
    if (!isArr(input.skillRefs) || input.skillRefs.some((s) => !isStr(s))) return { error: "skillRefs must be an array of non-empty strings.", status: 400 };
    skillRefs = input.skillRefs.map(String);
  }

  const blockId = input.blockId != null ? String(input.blockId) : (isStr(payload.blockId) ? String(payload.blockId) : null);

  // Stored payload: the validated client payload plus server-only additions.
  // Answer timing is server-measured only (I-3); the client body's time field
  // was already rejected by the denylist.
  const storedPayload: any = { ...payload };
  if (kind === "answer" && input.measuredMs !== undefined) {
    storedPayload.timeMs = Math.max(0, Math.min(3600000, Math.round(Number(input.measuredMs) || 0)));
  }

  const row: EvidenceRow = {
    id: newEvidenceId(),
    kind,
    day,
    block_id: blockId,
    question_id: questionId,
    topic_id: topicId,
    skill_refs_json: JSON.stringify(skillRefs),
    payload_json: JSON.stringify(storedPayload),
    source,
    recorded_at: now(),
    seq: nextEvidenceSeq(db),
  };

  db.transaction(() => {
    insertEvidenceRow(db, row);
    applyEvidenceProjection(db, row);
  })();

  return {
    ok: true,
    evidence: {
      id: row.id, kind: row.kind, day: row.day, blockId: row.block_id, questionId: row.question_id,
      topicId: row.topic_id, skillRefs, payload: storedPayload, source: row.source, recordedAt: row.recorded_at, seq: row.seq,
    },
  };
}