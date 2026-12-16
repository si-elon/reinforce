// SAT mock records + curated resources.
import { now } from "../http/respond.ts";
import { recordEvidence } from "./evidence.ts";

// Source labels for recorded test scores (ULT-003; invariants I-8/I-11: every
// score carries its source, and non-adaptive practice is labeled as such).
// Shared with baseline capture (domain/campaign.ts): a baseline diagnostic and
// a checkpoint come from the same supply of instruments.
export const MOCK_SOURCES = [
  { id: "bluebook", label: "Bluebook (official, adaptive)" },
  { id: "paper", label: "Paper practice test" },
  { id: "qb", label: "College Board Question Bank" },
  { id: "simulation", label: "Section simulation (non-adaptive)" },
] as const;

export const recordMock = (db: any, body: any) => {
  const id = Number(body.id); if (![1,2].includes(id)) return { error: "Mock test ID must be 1 or 2.", status: 400 as const } as const;
  const rw=Number(body.rwScore), math=Number(body.mathScore);
  if (!Number.isInteger(rw)||!Number.isInteger(math)||rw<200||rw>800||math<200||math>800) return { error: "Enter official section scores from 200 to 800.", status: 400 as const } as const;
  // Source-labeled entry (the F-mock-entry front door). Omitted source keeps
  // the historical default; an explicit value must be one of the known labels.
  const source = String(body.source ?? "bluebook");
  if (!MOCK_SOURCES.some((s) => s.id === source)) return { error: `Source must be one of: ${MOCK_SOURCES.map((s) => s.label).join(", ")}.`, status: 400 as const } as const;
  const kind = source === "simulation" ? "simulation" : "checkpoint";
  const domains=body.domainResults&&typeof body.domainResults==="object"?JSON.stringify(body.domainResults):"{}";
  const notes=String(body.notes||"").slice(0,2000);
  db.prepare("UPDATE mock_tests SET rw_score=?,math_score=?,total_score=?,domain_results_json=?,notes=?,source=?,kind=?,submitted_at=? WHERE id=?").run(rw,math,rw+math,domains,notes,source,kind,now(),id);
  // ULT-008: a recorded checkpoint is a gate event. It grows the evidence stream
  // (immutable: a re-score is a new record, never a mutation) and projects to
  // gate_runs. The instrument source lives in the payload; the recording source
  // is the app write path.
  const mockRow = db.prepare("SELECT planned_day FROM mock_tests WHERE id=?").get(id) as any;
  recordEvidence(db, {
    kind: "gate_score",
    day: Number(mockRow?.planned_day) || undefined,
    source: "app",
    payload: { gateKind: kind, source, total: rw + math, rw, math, mockId: id, notes: notes || null },
  });
  return { ok: true, mock: db.prepare("SELECT * FROM mock_tests WHERE id=?").get(id) } as const;
};

export const listResources = (db: any) => db.prepare("SELECT * FROM resources ORDER BY kind,name").all();
export const desmosLessons = (db: any) => db.prepare("SELECT * FROM desmos_lessons ORDER BY sort_order").all();
export const desmosLesson = (db: any, id: string) => db.prepare("SELECT * FROM desmos_lessons WHERE id=?").get(id) as any;
