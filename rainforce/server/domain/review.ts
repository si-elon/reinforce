// Deviation Review + exit-rule engine (ULT-015, NL3).
//
// The correction loop: a wrong or guessed answer opens a blameless deviation
// (error_events + tribunal_items, projected from answer evidence). The learner
// records cause + correction rule (DeviationForm — cannot submit empty), then
// re-quizzes on hard/equivalent items. Exit rule: 2 clean solves across 2 rungs
// at hard/equivalent tier closes the deviation; a miss resets the streak. Closure
// is a recorded event (tribunal status flips to 'closed' as a projection of the
// re-quiz evidence stream — deterministic under wipe→rebuild).

import { recordEvidence } from "./evidence.ts";
import { addDays } from "./projections.ts";

export type DeviationRow = {
  id: string; // tribunal item id
  errorEventId: string;
  topicId: string | null;
  topicTitle: string | null;
  rung: number;
  cleanStreak: number;
  lastResult: string | null;
  status: string;
  nextRequizAt: string | null;
  createdAt: string;
  updatedAt: string;
  cause: string | null;
  correctionRule: string | null;
  whatHappened: string | null;
  chosen: string | null;
  correct: number | null;
  confidence: string | null;
  severity: number | null;
  questionId: string | null;
  questionStem: string | null;
  questionDifficulty: string | null;
};

export type RequizResult = {
  ok: true; closed: boolean; rung: number; cleanStreak: number; lastResult: string;
  nextRequizAt: string | null;
} | { error: string; status: 400 | 404 | 409 };

// List open deviations (the /review/deviations queue), newest first.
export const listOpenDeviations = (db: any): DeviationRow[] => {
  const rows = (db.prepare(`
    SELECT t.id AS id, t.error_event_id AS errorEventId, t.skill_node_id AS topicId,
      t.rung AS rung, t.clean_streak AS cleanStreak, t.last_result AS lastResult,
      t.status AS status, t.next_requiz_at AS nextRequizAt,
      t.created_at AS createdAt, t.updated_at AS updatedAt,
      e.cause AS cause, e.correction_rule AS correctionRule, e.chosen AS chosen,
      e.correct AS correct, e.confidence AS confidence, e.severity AS severity,
      e.content_ref AS questionId, tp.title AS topicTitle,
      q.stem AS questionStem, q.difficulty AS questionDifficulty
    FROM tribunal_items t
    JOIN error_events e ON e.id = t.error_event_id
    LEFT JOIN topics tp ON tp.id = t.skill_node_id
    LEFT JOIN questions q ON q.id = e.content_ref
    WHERE t.status = 'open'
    ORDER BY t.created_at DESC
  `).all() as any[]);
  return rows.map((r: any) => ({
    id: String(r.id), errorEventId: String(r.errorEventId), topicId: r.topicId ?? null,
    topicTitle: r.topicTitle ?? null, rung: Number(r.rung || 1), cleanStreak: Number(r.cleanStreak || 0),
    lastResult: r.lastResult ?? null, status: String(r.status), nextRequizAt: r.nextRequizAt ?? null,
    createdAt: String(r.createdAt), updatedAt: String(r.updatedAt),
    cause: r.cause ?? null, correctionRule: r.correctionRule ?? null,
    whatHappened: null, chosen: r.chosen ?? null, correct: r.correct == null ? null : Number(r.correct),
    confidence: r.confidence ?? null, severity: r.severity == null ? null : Number(r.severity),
    questionId: r.questionId ?? null, questionStem: r.questionStem ?? null, questionDifficulty: r.questionDifficulty ?? null,
  }));
};

// Pick a hard/equivalent-tier question for re-quiz. Prefers a hard item for the
// topic (falling back to any item — "equivalent tier" — when none exists).
export const requizQuestion = (db: any, tribunalItemId: string): { question: any | null; topicId: string | null } => {
  const trib = db.prepare("SELECT skill_node_id AS topicId, rung FROM tribunal_items WHERE id=?").get(tribunalItemId) as any;
  if (!trib) return { question: null, topicId: null };
  const topicId = String(trib.topicId);
  let question = db.prepare("SELECT * FROM questions WHERE topic_id=? AND difficulty='Hard' ORDER BY id LIMIT 1").get(topicId) as any;
  if (!question) {
    question = db.prepare("SELECT * FROM questions WHERE topic_id=? ORDER BY id LIMIT 1").get(topicId) as any;
  }
  if (!question) return { question: null, topicId };
  return { question: { ...question, choices: JSON.parse(question.choices_json || "[]") }, topicId };
};

// Submit a re-quiz answer and evaluate the exit rule. Records the answer as
// evidence (kind=answer, flagged requiz) and updates the tribunal item's
// streak/rung/status deterministically (projected from the stream).
export const submitRequiz = (db: any, tribunalItemId: string, questionId: string, selectedAnswer: string, correct: boolean, confidence: string | null, measuredMs: number | undefined, day: number | undefined): RequizResult => {
  const trib = db.prepare("SELECT * FROM tribunal_items WHERE id=?").get(tribunalItemId) as any;
  if (!trib) return { error: "Deviation not found.", status: 404 };
  if (trib.status === "closed") return { error: "This deviation is already closed.", status: 409 };

  const question = db.prepare("SELECT id, topic_id, difficulty, question_type, choices_json, answer_index FROM questions WHERE id=?").get(questionId) as any;
  if (!question) return { error: "Question not found.", status: 404 };
  let serverCorrect = false;
  if (question.question_type === "spr") {
    const accepted = JSON.parse(question.choices_json || "[]");
    const entered = Number(String(selectedAnswer).trim());
    serverCorrect = String(selectedAnswer).trim() !== "" && Number.isFinite(entered) && accepted.length > 0 && Math.abs(entered - Number(accepted[0])) < 1e-8;
  } else {
    serverCorrect = String(selectedAnswer).trim() === String(question.answer_index);
  }

  const topicId = String(trib.skill_node_id);
  const difficulty = question.difficulty || "Hard";

  // Record the re-quiz as answer evidence (server-measured time, I-3). The
  // projection (projectAnswer) applies the exit rule to the tribunal item.
  const ev = recordEvidence(db, {
    kind: "answer", day, blockId: null, questionId, topicId,
    payload: {
      requiz: true, tribunalItemId, questionId, selectedAnswer,
      correct: serverCorrect, confidence, difficulty, mode: "learning",
    },
    source: "app", measuredMs,
  });
  if ((ev as any).error) return { error: (ev as any).error, status: 400 };

  // Re-read the tribunal item as projected by the evidence above.
  const updated = db.prepare("SELECT * FROM tribunal_items WHERE id=?").get(tribunalItemId) as any;
  const closed = String(updated.status) === "closed";
  return {
    ok: true, closed,
    rung: Number(updated.rung || 1), cleanStreak: Number(updated.clean_streak || 0),
    lastResult: String(updated.last_result ?? ""),
    nextRequizAt: updated.next_requiz_at ?? null,
  };
};
