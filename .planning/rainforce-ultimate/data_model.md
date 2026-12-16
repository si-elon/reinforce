# data_model.md — schema v6, migration phases, backup/restore, preservation proofs (P6/P7)

Doctrine: additive-or-converted only; learner data survives every path; nothing destroyed silently (safety floor §1.3). Current state verified: schema v5 live (migrations 1–5 applied 2026-12-13; findings.md §4); all seven v5 engine tables exist with zero writers; live learner data is pristine (0 attempts, 0 completed tasks) — but the design preserves data as if it weren't, because the learner may start any day.

## 1. Schema v6 — new tables (DDL sketches)

### 1.1 `evidence` — the append-only stream (10x-2)

```sql
CREATE TABLE IF NOT EXISTS evidence (
  id TEXT PRIMARY KEY,                 -- ev_<unixts>_<rand>
  kind TEXT NOT NULL CHECK (kind IN (
    'answer','block_started','block_paused','block_resumed','block_closed','block_aborted',
    'deviation','gate_score','external_practice','sleep_energy','andon','note',
    'settings_change','rederive','import_restore'
  )),
  day INTEGER,                         -- campaign day at record time (nullable for app-level events)
  block_id TEXT,
  question_id TEXT,
  topic_id TEXT,
  skill_refs_json TEXT NOT NULL DEFAULT '[]',
  payload_json TEXT NOT NULL DEFAULT '{}',   -- kind-specific; validated at the write path
  source TEXT NOT NULL DEFAULT 'app',        -- app|bluebook|cb_qb|paper|khan|external|manual|import
  recorded_at TEXT NOT NULL,                 -- SERVER timestamp only (invariant I-3)
  seq INTEGER                           -- per-database monotonic ordering (AUTOINCREMENT-backed)
);
CREATE INDEX IF NOT EXISTS idx_evidence_day ON evidence(day, seq);
CREATE INDEX IF NOT EXISTS idx_evidence_kind ON evidence(kind, seq);
CREATE INDEX IF NOT EXISTS idx_evidence_block ON evidence(block_id);
```

Rules: insert-only from application code (the write path module is the only writer; UPDATE/DELETE on evidence happen only in backup-restore and reset transactions, both logged as `import_restore`/reset events). No client-supplied timestamps enter the row. `payload_json` schemas per kind are validated server-side (the poka-yoke point: a full-mock gate_score without its five components is rejected here, not in a UI hint).

### 1.2 `policy_entries` — policy as versioned data (game-design lens)

```sql
CREATE TABLE IF NOT EXISTS policy_entries (
  id TEXT PRIMARY KEY,                 -- e.g. 'arc.default', 'gate_band.day8', 'contingency.C1', 'riskoff.sleep', 'load_curve.A8'
  kind TEXT NOT NULL CHECK (kind IN ('arc','gate_band','contingency','riskoff','load_curve','phase_policy','andon_policy')),
  version INTEGER NOT NULL DEFAULT 1,
  active INTEGER NOT NULL DEFAULT 1,
  payload_json TEXT NOT NULL,          -- kind-specific schema
  installed_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

Seeded from a content pack (`policy-core` v1) alongside sat-core/ielts-academic; the pack loader's version gate (content.ts) applies unchanged. Changing a band or trigger is a pack bump — never a code edit. This is where the rival's C1–C7 packs, gate bands, and the master prompt's F-register thresholds live as data.

### 1.3 `day_plan_snapshots` — computed plans, day-stable (10x-1, invariant I-4)

```sql
CREATE TABLE IF NOT EXISTS day_plan_snapshots (
  id TEXT PRIMARY KEY,                 -- snap_<day>_<n>
  day INTEGER NOT NULL,
  derived_at TEXT NOT NULL,
  trigger TEXT NOT NULL,               -- 'morning' | 'rederive:<reason>' | 'interrupt:<evidence-id>'
  blocks_json TEXT NOT NULL,           -- ordered blocks: {id,kind,title,why,quota,successCriteria[],durationMin,targetTopicIds[]}
  admitted_json TEXT NOT NULL DEFAULT '[]',
  deferred_json TEXT NOT NULL DEFAULT '[]',   -- {blockId, reason} — admission control is visible
  superseded INTEGER NOT NULL DEFAULT 0,
  UNIQUE(day, id)
);
```

One active snapshot per day; re-derivation creates a new snapshot and supersedes the old (kept for audit — I-4). The scheduler's `decide()` is pure; the snapshot is its cached output, so a mid-day reload shows the same queue (F16).

### 1.4 Columns that finally get readers (no DDL needed — v5 already added them)

| Column(s) | New reader/writer |
|---|---|
| `campaign.baseline_total/rw/math/source/at` | NL8 baseline loop writes; scheduler + trajectory read |
| `campaign.capacity_scenario`, `daily_minutes_target` | admission control + load curve read; settings write |
| `campaign.deadline_verified` | admission-ticket confirmation UI write; badge read |
| `tasks.planned_items` | archive only (tasks table freezes at M2) |
| `vocabulary.kind/tags_json/source_pack` | collocation/IELTS-tag packs write; unified queue reads |
| `questions.source/skill_node_id` | content packs write (hard-tier pack, skill tagging); scheduler reads |
| `mock_tests.kind/source` | archive; gate evidence supersedes for decisions |
| Inert archive columns (the 21 dead ones, findings.md §6) | left in place; post-campaign cleanup migration only, explicitly confirmed, out of campaign scope |

## 2. Migration phases (P7 — each ships working value, data preserved, rollback-ready)

Version bump: `applyV6` in migrations.ts, following the proven v4/v5 pattern (guarded ALTERs, `CREATE TABLE IF NOT EXISTS`, single transaction, `schema_migrations` row, pre-upgrade backup + `integrity_check` gate reused). Phases M0–M4 map to roadmap slices S0–S6.

### M0 — Hot slice (additive columns only; no new tables)

- Ships: baseline capture (NL8), gate score entry with the missing front door for `POST /api/mock` (F-mock-entry fixed), honest timing on the attempt path (server timestamps; client `timeMs` field ignored), next-action v2 restricted to routes that exist (the `/review/errors` dead route removed from the emitter).
- DDL: none beyond what v5 already provides (baseline columns exist). The write path for baseline/gate scores validates and writes through the existing endpoints + evidence-lite (rows written to a staging mirror of `evidence` shape if M1 hasn't landed — no: simpler, M0 writes directly to the v5 tables it needs and M1 backfills evidence from them in one logged transaction; both paths tested).
- Rollback: code revert; no schema to undo; baseline/gate rows are additive reads for old code (ignored).
- Preservation proof: row-count snapshot before/after (all tables), `integrity_check`, restart-idempotence fixture (pattern: test.ts:427-478).

### M1 — Evidence stream + v5 writers

- DDL: `evidence`, `policy_entries`, `day_plan_snapshots` (§1).
- Ships: the single write path; writers for `skill_state`, `error_events`, `tribunal_items`, `gate_runs`, `block_runs`, `daily_logs`, `external_practice_logs`; projections module rebuilds queue/ledger state from evidence; Data → Inspect extended (evidence count, projection checksum).
- Backfill: M0-era baseline/gate rows converted to evidence in one logged transaction (old rows kept — additive, never deleted).
- Rollback: code revert; new tables are inert for old code (they only ever had INSERT OR IGNORE-style readers).
- Preservation proof: per-phase row-count snapshot + integrity + idempotent restart; backfill transaction asserts `evidence` count == converted source rows + prior evidence.

### M2 — Computed plans + blocks + Mission Control shell

- DDL: none (snapshots table from M1).
- Ships: `decide()` pure scheduler over policy+evidence; morning derivation + snapshots; block lifecycle endpoints; Mission Control surface; `/plan` becomes the read-only archive view; `days`/`tasks` freeze (still readable, still seeded for the archive; the zero-write boot gate still holds because seeding is version-gated).
- Rollback: Mission Control is additive at the shell; `/` can point back at the old Overview by one route-table swap; snapshots are inert without the scheduler.
- Preservation proof: legacy surface tests (the existing suite) must pass unchanged at every commit of this phase — the archive is the regression floor.

### M3 — Correction loop + gates + contingency policy

- DDL: none.
- Ships: deviation capture (blameless form), tribunal queue with exit-rule evaluation recorded on closure, gate ceremony + band decision + contingency preview/apply, policy pack rows (arc, bands, C1–C7 equivalents, risk-off triggers) seeded as `policy-core` v1.
- Rollback: deviation/gate records are evidence + v5-table rows; reverting code leaves them inert and readable.
- Preservation proof: exit-rule closure tests (create deviation → 2 clean on 2 rungs → closed event recorded; a miss resets); gate decision immutability test (re-score attempt creates a new record, never mutates).

### M4 — Ledger/trajectory/risk-off + verdict + IELTS poka-yoke + archive cleanup

- DDL: none.
- Ships: daily mark computation + risk-off checks + Ledger screen; verdict report; IELTS form poka-yoke (component-complete full-mock entry; edit preserves unsent components; server refuses partial full-mock writes — the data-loss hazard closed); legacy route/API deprecation flags (endpoints still work; marked); docs version single-source.
- Rollback: verdict/ledger are projections — rebuildable; IELTS form changes are client-side + validation tightening (no stored-shape change).
- Preservation proof: IELTS edit test asserts component count preserved on partial edits; verdict rebuild test (delete projections, rebuild from evidence, identical output).

### Zero destructive paths (audit)

- No phase executes DELETE/ALTER-DROP on learner data. The only DELETEs in the system remain: backup-restore replace semantics (pre-existing, previewed+confirmed), reset (typed confirmation, pre-existing), and content-pack re-seed UPDATEs on content tables (pre-existing pattern). v6 adds none. Post-campaign dead-column cleanup is a separate, explicitly-confirmed migration — listed here so it is never smuggled in.

## 3. Backup/restore redesign (format v5)

- **Export:** `schemaVersion: 5` — one version label, single source (F20 fixed): the export writes `schemaVersion:5` and nothing else version-shaped; `payload.schema.version` duplication removed. Includes all v1–v5 tables plus `evidence`, `policy_entries`, `day_plan_snapshots` (evidence excluded only if a future size policy demands it — not now; the stream is small for one learner).
- **Import:** accepts v1–v5. v1/v2 leave v3+ tables at defaults (existing behavior, tested). v3/v4/v5 restore the superset including evidence and snapshots. Restore remains replace-semantics with the preview dialog (Data page) — the preview now shows evidence row count and snapshot count so the learner sees what is being replaced.
- **Pre-upgrade backup:** the v4 mechanism (WAL checkpoint → copy → `integrity_check` → refuse-on-failure) is reused for v6 under a versioned name (`rainforce.sqlite.pre-2.1.2.bak`); the existing `.pre-2.0.bak` is never touched or deleted.
- **Reset:** scope extended to the new user tables (`evidence`, `day_plan_snapshots`, the seven v5 user tables) inside the same typed-confirmation transaction; content tables and policy stay.
- **Restore proof:** round-trip fixture per backup version (export → wipe → import → counts + integrity + spot rows), extending the existing v1/v2/v3 fixtures in test.ts.

## 4. Preservation proofs per phase (consolidated)

| Phase | Tables at risk | Proof |
|---|---|---|
| M0 | none structural; baseline/gate writes additive | row-count snapshot diff = expected additions only; integrity ok; restart idempotent |
| M1 | + 3 new tables; backfill transaction | evidence count == backfilled + prior; all v1–v5 row counts unchanged; integrity ok |
| M2 | none (freeze only) | full legacy suite green; snapshots inert until scheduler reads |
| M3 | none new; evidence/v5 rows grow | closure-event tests; gate immutability tests |
| M4 | none | projection rebuild determinism test; IELTS component-preservation test |

Every phase: `PRAGMA integrity_check` == ok; `schema_migrations` row written once (idempotent restart tested); backup taken before the phase's first write; rollback = code revert + (if needed) restore from the phase's pre-upgrade backup.