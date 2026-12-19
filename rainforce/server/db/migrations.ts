// Versioned migration registry. v2 and v3 are ported verbatim from the 1.2.2
// boot block. v4 (2.0) is additive: content packs, campaign config, server-side
// practice sessions, vocabulary SRS v2 columns, lesson resume tracking, the
// revision config extension point, supporting indexes, and FTS5 search with a
// graceful LIKE fallback. Before v4 runs on an existing database, a one-time
// pre-upgrade backup is taken (WAL checkpoint + copy + integrity check).
import { copyFile, stat } from "node:fs/promises";
import { now } from "./schema.ts";
import { insertEvidenceRow, nextEvidenceSeq } from "../domain/evidence.ts";
import { applyEvidenceProjection } from "../domain/projections.ts";

const hasTable = (db:any, table:string) => Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(table));
const hasColumn = (db:any, table:string, column:string) => (db.prepare(`PRAGMA table_info(${table})`).all() as any[]).some((c) => c.name === column);

function applyV2(db: any) {
  // Version 2 is additive: preserve SAT records, retire only the obsolete
  // generated drill rows, and add isolated IELTS assessment storage.
  const taskColumns = db.prepare("PRAGMA table_info(tasks)").all();
  if (!taskColumns.some((column:any) => column.name === "active")) {
    db.exec("ALTER TABLE tasks ADD COLUMN active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1))");
  }
  db.exec(`
    CREATE TABLE IF NOT EXISTS ielts_assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      assessment_date TEXT NOT NULL,
      assessment_type TEXT NOT NULL CHECK(assessment_type IN ('listening','academic-reading','writing-task-1','writing-task-2','speaking','full-mock')),
      title TEXT, provider TEXT, source_ref TEXT, evaluator TEXT, feedback TEXT,
      duration_min INTEGER CHECK(duration_min IS NULL OR duration_min BETWEEN 1 AND 600),
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_ielts_assessments_date ON ielts_assessments(assessment_date DESC,id DESC);
    CREATE TABLE IF NOT EXISTS ielts_assessment_scores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      assessment_id INTEGER NOT NULL REFERENCES ielts_assessments(id) ON DELETE CASCADE,
      component TEXT NOT NULL CHECK(component IN ('listening','academic-reading','writing-task-1','writing-task-2','speaking','writing','overall')),
      band REAL CHECK(band IS NULL OR (band >= 0 AND band <= 9 AND band * 2 = CAST(band * 2 AS INTEGER))),
      raw_correct INTEGER CHECK(raw_correct IS NULL OR raw_correct >= 0),
      raw_total INTEGER CHECK(raw_total IS NULL OR raw_total >= 1),
      duration_min INTEGER CHECK(duration_min IS NULL OR duration_min BETWEEN 1 AND 600),
      feedback TEXT,
      UNIQUE(assessment_id,component),
      CHECK((raw_correct IS NULL) = (raw_total IS NULL)),
      CHECK(raw_correct IS NULL OR raw_correct <= raw_total)
    );
    CREATE TABLE IF NOT EXISTS ielts_criterion_scores (
      score_id INTEGER NOT NULL REFERENCES ielts_assessment_scores(id) ON DELETE CASCADE,
      criterion_key TEXT NOT NULL CHECK(criterion_key IN ('task-achievement','task-response','coherence-cohesion','lexical-resource','grammatical-range-accuracy','fluency-coherence','pronunciation')),
      band REAL NOT NULL CHECK(band >= 0 AND band <= 9 AND band * 2 = CAST(band * 2 AS INTEGER)),
      PRIMARY KEY(score_id,criterion_key)
    );
  `);
  // Keep old generated-drill completion as history, but remove those rows from
  // the active calendar and free their order slots for fixed IELTS missions.
  db.prepare("UPDATE tasks SET active=0,sort_order=999 WHERE kind='practice-extension'").run();
  // Day 1 has elapsed in this campaign. Preserve later user day selections.
  db.prepare("UPDATE app_state SET selected_day=2,updated_at=? WHERE id=1 AND selected_day=1").run(now());
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(2,?)").run(now());
}

function applyV3(db: any) {
  // Version 3 completes the resource-tracking contract. Existing result rows
  // receive a default completed state; all columns are additive and safe on
  // v1/v2 databases.
  const columns = db.prepare("PRAGMA table_info(ielts_assessments)").all();
  const additions:any[] = [
    ["resource_url", "TEXT"],
    ["book_edition", "TEXT"],
    ["test_number", "TEXT"],
    ["section_part", "TEXT"],
    ["completion_state", "TEXT NOT NULL DEFAULT 'completed' CHECK(completion_state IN ('planned','completed','reviewed'))"]
  ];
  for (const [name, declaration] of additions) {
    if (!columns.some((column:any) => column.name === name)) db.exec(`ALTER TABLE ielts_assessments ADD COLUMN ${name} ${declaration}`);
  }
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(3,?)").run(now());
}

function applyV4(db: any, dbPath: string) {
  // Version 4 (Rainforce 2.0): all additive. See docs/redesign/data-architecture.md §2.
  db.exec(`
    CREATE TABLE IF NOT EXISTS content_packs (
      pack_id TEXT PRIMARY KEY,
      version INTEGER NOT NULL,
      kind TEXT NOT NULL,
      installed_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS campaign (
      id INTEGER PRIMARY KEY CHECK(id=1),
      start_date TEXT NOT NULL DEFAULT '2026-12-12',
      exam_date TEXT NOT NULL DEFAULT '2027-01-06',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS practice_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mode TEXT NOT NULL CHECK(mode IN ('learning','exam')),
      filters_json TEXT NOT NULL DEFAULT '{}',
      question_ids_json TEXT NOT NULL,
      current_index INTEGER NOT NULL DEFAULT 0,
      exam_state_json TEXT,
      started_at TEXT NOT NULL,
      finished_at TEXT,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS session_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id INTEGER NOT NULL REFERENCES practice_sessions(id),
      attempt_id INTEGER NOT NULL,
      question_id TEXT NOT NULL,
      answered_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_attempts_question ON attempts(question_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_created ON attempts(created_at);
    CREATE INDEX IF NOT EXISTS idx_ielts_scores_assessment ON ielts_assessment_scores(assessment_id);
    CREATE INDEX IF NOT EXISTS idx_practice_sessions_open ON practice_sessions(finished_at, started_at);
  `);
  if (!hasColumn(db, "vocabulary", "ease")) db.exec("ALTER TABLE vocabulary ADD COLUMN ease REAL NOT NULL DEFAULT 2.5");
  if (!hasColumn(db, "vocabulary", "reps")) db.exec("ALTER TABLE vocabulary ADD COLUMN reps INTEGER NOT NULL DEFAULT 0");
  if (!hasColumn(db, "vocabulary", "lapse")) db.exec("ALTER TABLE vocabulary ADD COLUMN lapse INTEGER NOT NULL DEFAULT 0");
  if (!hasColumn(db, "vocabulary_reviews", "ease_after")) db.exec("ALTER TABLE vocabulary_reviews ADD COLUMN ease_after REAL");
  if (!hasColumn(db, "mastery", "lessons_read")) db.exec("ALTER TABLE mastery ADD COLUMN lessons_read TEXT");
  if (!hasColumn(db, "settings", "revision_config_json")) db.exec("ALTER TABLE settings ADD COLUMN revision_config_json TEXT NOT NULL DEFAULT '{}'");
  db.prepare("INSERT OR IGNORE INTO campaign(id,start_date,exam_date,created_at,updated_at) VALUES(1,'2026-12-19','2027-01-06',?,?)").run(now(), now());
  // Existing vocabulary rows adopt SRS v2 defaults; existing next_review dates
  // remain authoritative (documented migration rule).
  db.exec("UPDATE vocabulary SET ease=2.5, reps=0, lapse=0 WHERE ease IS NULL OR reps IS NULL OR lapse IS NULL");
  setupVocabularyFts(db);
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(4,?)").run(now());
}

// FTS5 for vocabulary search, with a recorded capability probe and graceful
// LIKE fallback when the module is unavailable.
export function setupVocabularyFts(db: any): boolean {
  if (hasTable(db, "vocabulary_fts")) return true;
  try {
    db.exec(`
      CREATE VIRTUAL TABLE vocabulary_fts USING fts5(word, definition, example, content='vocabulary', content_rowid='id');
      INSERT INTO vocabulary_fts(rowid, word, definition, example) SELECT id, word, definition, example FROM vocabulary;
      CREATE TRIGGER vocabulary_ai AFTER INSERT ON vocabulary BEGIN
        INSERT INTO vocabulary_fts(rowid, word, definition, example) VALUES (new.id, new.word, new.definition, new.example);
      END;
      CREATE TRIGGER vocabulary_ad AFTER DELETE ON vocabulary BEGIN
        INSERT INTO vocabulary_fts(vocabulary_fts, rowid, word, definition, example) VALUES ('delete', old.id, old.word, old.definition, old.example);
      END;
      CREATE TRIGGER vocabulary_au AFTER UPDATE ON vocabulary BEGIN
        INSERT INTO vocabulary_fts(vocabulary_fts, rowid, word, definition, example) VALUES ('delete', old.id, old.word, old.definition, old.example);
        INSERT INTO vocabulary_fts(rowid, word, definition, example) VALUES (new.id, new.word, new.definition, new.example);
      END;
    `);
    return true;
  } catch {
    return false; // LIKE fallback; availability is reported by /api/data/inspect
  }
}

export function ftsAvailable(db: any): boolean {
  return hasTable(db, "vocabulary_fts");
}

// Pre-upgrade safety copy (the v4 mechanism, reused per data_model.md §3):
// WAL checkpoint -> copy -> integrity_check -> refuse-on-failure. Each schema
// phase takes its own versioned backup; an existing safety copy is never
// overwritten or deleted, so `.pre-2.0.bak` is untouched by later upgrades.
async function preUpgradeBackup(db: any, dbPath: string, suffix: string) {
  const backupPath = `${dbPath}.${suffix}`;
  try {
    await stat(backupPath);
    return backupPath; // never overwrite or delete an existing safety copy
  } catch { /* not present — create it */ }
  const checkpoint = db.prepare("PRAGMA wal_checkpoint(TRUNCATE)").get() as any;
  if (Number(checkpoint?.busy ?? 0) !== 0) throw new Error("SQLite WAL checkpoint is busy; refusing to upgrade without a safe backup.");
  await copyFile(dbPath, backupPath);
  const probe = db.prepare("PRAGMA integrity_check").get() as any;
  if (Object.values(probe ?? {})[0] !== "ok") throw new Error("Backup integrity check failed; upgrade aborted. The original database is untouched.");
  return backupPath;
}

function ensureColumn(db:any, table:string, column:string, ddl:string) {
  if (!hasColumn(db, table, column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
}

function applyV5(db: any) {
  // Version 5 (Rainforce 2.1): additive only. Adds scheduler/gate/error-loop
  // primitives, baseline/capacity fields, and byproduct/tribunal records.
  ensureColumn(db, "campaign", "baseline_total", "baseline_total INTEGER");
  ensureColumn(db, "campaign", "baseline_rw", "baseline_rw INTEGER");
  ensureColumn(db, "campaign", "baseline_math", "baseline_math INTEGER");
  ensureColumn(db, "campaign", "baseline_source", "baseline_source TEXT");
  ensureColumn(db, "campaign", "baseline_at", "baseline_at TEXT");
  ensureColumn(db, "campaign", "exam_date", "exam_date TEXT NOT NULL DEFAULT '2027-01-06'");
  ensureColumn(db, "campaign", "capacity_scenario", "capacity_scenario TEXT NOT NULL DEFAULT 'A8'");
  ensureColumn(db, "campaign", "daily_minutes_target", "daily_minutes_target INTEGER NOT NULL DEFAULT 480");
  ensureColumn(db, "campaign", "deadline_verified", "deadline_verified INTEGER NOT NULL DEFAULT 0");
  ensureColumn(db, "tasks", "block_kind", "block_kind TEXT");
  ensureColumn(db, "tasks", "planned_min", "planned_min INTEGER");
  ensureColumn(db, "tasks", "planned_items", "planned_items INTEGER");
  ensureColumn(db, "tasks", "quota_json", "quota_json TEXT NOT NULL DEFAULT '{}'");
  ensureColumn(db, "tasks", "success_criteria", "success_criteria TEXT");
  ensureColumn(db, "tasks", "why", "why TEXT");
  ensureColumn(db, "vocabulary", "kind", "kind TEXT NOT NULL DEFAULT 'word'");
  ensureColumn(db, "vocabulary", "tags_json", "tags_json TEXT NOT NULL DEFAULT '[]'");
  ensureColumn(db, "vocabulary", "source_pack", "source_pack TEXT");
  ensureColumn(db, "questions", "source", "source TEXT NOT NULL DEFAULT 'original'");
  ensureColumn(db, "questions", "skill_node_id", "skill_node_id TEXT");
  ensureColumn(db, "mock_tests", "kind", "kind TEXT NOT NULL DEFAULT 'checkpoint'");
  ensureColumn(db, "mock_tests", "source", "source TEXT NOT NULL DEFAULT 'bluebook'");
  ensureColumn(db, "mock_tests", "rw_score_recorded", "rw_score_recorded INTEGER");
  ensureColumn(db, "mock_tests", "math_score_recorded", "math_score_recorded INTEGER");
  db.exec(`
    CREATE TABLE IF NOT EXISTS skill_state (
      skill_node_id TEXT PRIMARY KEY, mastery_state TEXT NOT NULL DEFAULT 'new',
      reps INTEGER NOT NULL DEFAULT 0, accuracy_rolling REAL, hard_accuracy REAL,
      last_seen TEXT, next_due TEXT, error_pressure REAL NOT NULL DEFAULT 0, evidence_count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS error_events (
      id TEXT PRIMARY KEY, created_at TEXT NOT NULL, day INTEGER, block_id TEXT,
      skill_node_id TEXT, content_ref TEXT, source TEXT, error_type TEXT NOT NULL,
      cause TEXT, correction_rule TEXT, chosen TEXT, correct TEXT, confidence TEXT,
      severity INTEGER DEFAULT 1, status TEXT NOT NULL DEFAULT 'open'
    );
    CREATE TABLE IF NOT EXISTS tribunal_items (
      id TEXT PRIMARY KEY, error_event_id TEXT NOT NULL, skill_node_id TEXT,
      rung INTEGER NOT NULL DEFAULT 1, clean_streak INTEGER NOT NULL DEFAULT 0,
      next_requiz_at TEXT, last_result TEXT, status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL, updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS gate_runs (
      id TEXT PRIMARY KEY, day INTEGER NOT NULL, gate_kind TEXT NOT NULL,
      source TEXT, total_score INTEGER, rw_score INTEGER, math_score INTEGER,
      passed INTEGER, band TEXT, contingency TEXT, notes TEXT, payload_json TEXT NOT NULL DEFAULT '{}', created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS block_runs (
      id TEXT PRIMARY KEY, day INTEGER NOT NULL, block_kind TEXT NOT NULL, planned_min INTEGER,
      actual_min INTEGER, planned_items INTEGER, actual_items INTEGER, status TEXT NOT NULL,
      why TEXT, success_json TEXT NOT NULL DEFAULT '{}', started_at TEXT, ended_at TEXT
    );
    CREATE TABLE IF NOT EXISTS daily_logs (
      day INTEGER PRIMARY KEY, capacity_scenario TEXT, minutes_planned INTEGER, minutes_actual INTEGER,
      hard_items INTEGER, grammar_items INTEGER, vocab_new INTEGER, vocab_reviews_done INTEGER,
      ielts_minutes INTEGER, sleep_hours REAL, energy INTEGER, notes TEXT, updated_at TEXT
    );
    CREATE TABLE IF NOT EXISTS external_practice_logs (
      id TEXT PRIMARY KEY, day INTEGER, source TEXT NOT NULL, kind TEXT NOT NULL,
      domain TEXT, skill TEXT, difficulty TEXT, item_count INTEGER, correct_count INTEGER,
      minutes INTEGER, notes TEXT, created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_error_events_status ON error_events(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_tribunal_status ON tribunal_items(status, next_requiz_at);
    CREATE INDEX IF NOT EXISTS idx_gate_runs_day ON gate_runs(day, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_block_runs_day ON block_runs(day, started_at DESC);
  `);
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(5,?)").run(now());
}

// M0-era backfill (data_model.md §2 M1): baseline/gate rows recorded before the
// evidence stream existed are converted to gate_score evidence in this one
// logged transaction. Old rows are kept — additive, never deleted. Deterministic
// ids make the conversion idempotent even if a phase were ever re-entered.
function backfillM0Evidence(db: any) {
  const fallbackTs = now();
  let inserted = 0;
  if (hasTable(db, "mock_tests")) {
    const mocks = db.prepare("SELECT id, planned_day, kind, source, rw_score, math_score, total_score, notes, submitted_at FROM mock_tests WHERE total_score IS NOT NULL ORDER BY id").all() as any[];
    for (const m of mocks) {
      const id = `ev_m0_mock_${m.id}`;
      if (db.prepare("SELECT 1 FROM evidence WHERE id=?").get(id)) continue;
      const payload = { gateKind: m.kind === "simulation" ? "simulation" : "checkpoint", source: m.source || "bluebook", total: Number(m.total_score), rw: Number(m.rw_score), math: Number(m.math_score), mockId: Number(m.id), notes: m.notes || null };
      const row = { id, kind: "gate_score", day: Number(m.planned_day) || null, block_id: null, question_id: null, topic_id: null, skill_refs_json: "[]", payload_json: JSON.stringify(payload), source: "import", recorded_at: m.submitted_at || fallbackTs, seq: nextEvidenceSeq(db) };
      insertEvidenceRow(db, row);
      applyEvidenceProjection(db, row);
      inserted++;
    }
  }
  if (hasTable(db, "campaign")) {
    const c = db.prepare("SELECT baseline_total, baseline_rw, baseline_math, baseline_source, baseline_at FROM campaign WHERE id=1").get() as any;
    if (c && Number(c.baseline_total) > 0) {
      const id = "ev_m0_baseline";
      if (!db.prepare("SELECT 1 FROM evidence WHERE id=?").get(id)) {
        // The baseline is the day-1 calibration gate (nextAction's baseline_diagnostic);
        // gate_runs.day is NOT NULL, so the structural gate day is 1 and the real
        // capture date is preserved in the payload + created_at.
        const payload = { gateKind: "baseline", source: c.baseline_source || "bluebook", total: Number(c.baseline_total), rw: Number(c.baseline_rw), math: Number(c.baseline_math), testDate: c.baseline_at || null };
        const row = { id, kind: "gate_score", day: 1, block_id: null, question_id: null, topic_id: null, skill_refs_json: "[]", payload_json: JSON.stringify(payload), source: "import", recorded_at: c.baseline_at || fallbackTs, seq: nextEvidenceSeq(db) };
        insertEvidenceRow(db, row);
        applyEvidenceProjection(db, row);
        inserted++;
      }
    }
  }
  if (inserted) console.log(`Evidence backfill: ${inserted} M0-era row(s) converted to the evidence stream (source rows kept).`);
}

function applyV7(db: any) {
  // Version 7 (Rainforce 2.1.4, slice S4): additive only — the verdict record
  // (ULT-019, NL7). One immutable row per produced verdict; the verdict is
  // assembled from evidence + projections, so the row is a frozen receipt,
  // never updated. No existing table is altered (invariant I-7).
  db.exec(`
    CREATE TABLE IF NOT EXISTS verdicts (
      id TEXT PRIMARY KEY,
      day INTEGER NOT NULL,
      payload_json TEXT NOT NULL,
      manual INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_verdicts_created ON verdicts(created_at DESC);
  `);
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(7,?)").run(now());
}

function applyV8(db: any) {
  // Rainforce 2.1.5: re-anchor legacy 2026-12-12 campaigns to the 19-day
  // 2026-12-19..2027-01-06 default. Logical day numbers remain stable.
  ensureColumn(db, "campaign", "exam_date", "exam_date TEXT NOT NULL DEFAULT '2027-01-06'");
  const campaign = db.prepare("SELECT start_date, exam_date FROM campaign WHERE id=1").get() as any;
  let start = String(campaign?.start_date || "2026-12-19");
  if (start === "2026-12-12") start = "2026-12-19";
  let exam = String(campaign?.exam_date || "2027-01-06");
  if (campaign?.exam_date === "2026-12-31") exam = "2027-01-06";
  db.prepare("UPDATE campaign SET start_date=?,exam_date=?,updated_at=? WHERE id=1").run(start, exam, now());
  const startMs = new Date(`${start}T00:00:00Z`).getTime();
  const endMs = new Date(`${exam}T00:00:00Z`).getTime();
  if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && startMs <= endMs) {
    const length = Math.min(45, Math.floor((endMs - startMs) / 86400000) + 1);
    for (let day = 1; day <= length; day++) {
      const iso = new Date(startMs + (day - 1) * 86400000).toISOString().slice(0, 10);
      db.prepare("UPDATE days SET date=? WHERE day_num=?").run(iso, day);
    }
    db.prepare("UPDATE mock_tests SET test_date=? WHERE planned_day=?").run(new Date(startMs + 7 * 86400000).toISOString().slice(0, 10), 8);
    db.prepare("UPDATE mock_tests SET test_date=? WHERE planned_day=?").run(new Date(startMs + 14 * 86400000).toISOString().slice(0, 10), 15);
  }
  db.prepare("UPDATE settings SET deadline=? WHERE id=1").run(exam);
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(8,?)").run(now());
}

function applyV6(db: any) {
  // Version 6 (Rainforce 2.1.2, slice S1): additive only — the evidence stream,
  // versioned policy data, and day-plan snapshots (data_model.md §1). The seven
  // v5 engine tables finally get writers (domain/evidence.ts + projections.ts);
  // no existing table or row is altered or removed (invariant I-7).
  db.exec(`
    CREATE TABLE IF NOT EXISTS evidence (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN (
        'answer','block_started','block_paused','block_resumed','block_closed','block_aborted',
        'deviation','gate_score','external_practice','sleep_energy','andon','note',
        'settings_change','rederive','import_restore'
      )),
      day INTEGER,
      block_id TEXT,
      question_id TEXT,
      topic_id TEXT,
      skill_refs_json TEXT NOT NULL DEFAULT '[]',
      payload_json TEXT NOT NULL DEFAULT '{}',
      source TEXT NOT NULL DEFAULT 'app',
      recorded_at TEXT NOT NULL,
      seq INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_evidence_day ON evidence(day, seq);
    CREATE INDEX IF NOT EXISTS idx_evidence_kind ON evidence(kind, seq);
    CREATE INDEX IF NOT EXISTS idx_evidence_block ON evidence(block_id);
    CREATE TABLE IF NOT EXISTS policy_entries (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL CHECK (kind IN ('arc','gate_band','contingency','riskoff','load_curve','phase_policy','andon_policy')),
      version INTEGER NOT NULL DEFAULT 1,
      active INTEGER NOT NULL DEFAULT 1,
      payload_json TEXT NOT NULL,
      installed_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS day_plan_snapshots (
      id TEXT PRIMARY KEY,
      day INTEGER NOT NULL,
      derived_at TEXT NOT NULL,
      trigger TEXT NOT NULL,
      blocks_json TEXT NOT NULL,
      admitted_json TEXT NOT NULL DEFAULT '[]',
      deferred_json TEXT NOT NULL DEFAULT '[]',
      superseded INTEGER NOT NULL DEFAULT 0,
      UNIQUE(day, id)
    );
  `);
  backfillM0Evidence(db);
  db.prepare("INSERT INTO schema_migrations(version,applied_at) VALUES(6,?)").run(now());
}

export async function applyMigrations(db: any, dbPath: string): Promise<{ upgraded: boolean; backupPath: string | null }> {
  let upgraded = false;
  let backupPath: string | null = null;
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=2").get()) {
    db.transaction(() => applyV2(db))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=3").get()) {
    db.transaction(() => applyV3(db))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=4").get()) {
    // The one-time safety net before the 2.0 schema change.
    backupPath = await preUpgradeBackup(db, dbPath, "pre-2.0.bak");
    db.transaction(() => applyV4(db, dbPath))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=5").get()) {
    db.transaction(() => applyV5(db))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=6").get()) {
    // The one-time safety net before the 2.1.2 evidence-stream change
    // (data_model.md §3): versioned backup, never touching .pre-2.0.bak.
    backupPath = await preUpgradeBackup(db, dbPath, "pre-2.1.2.bak");
    db.transaction(() => applyV6(db))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=7").get()) {
    // The one-time safety net before the 2.1.4 verdict-record change
    // (additive new table; existing databases keep every byte of data).
    backupPath = await preUpgradeBackup(db, dbPath, "pre-2.1.4.bak");
    db.transaction(() => applyV7(db))();
    upgraded = true;
  }
  if (!db.prepare("SELECT version FROM schema_migrations WHERE version=8").get()) {
    backupPath = await preUpgradeBackup(db, dbPath, "pre-2.1.5.bak");
    db.transaction(() => applyV8(db))();
    upgraded = true;
  }
  return { upgraded, backupPath };
}
