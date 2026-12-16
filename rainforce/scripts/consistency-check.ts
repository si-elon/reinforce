// CI consistency gate (ULT-001, invariant I-1): the scheduler emitter must
// never emit a route outside the closed registry (src/shared/routes.ts).
//
// The check drives the LIVE emitter (server/domain/plan.ts nextAction)
// through every branch of a fixture database — baseline gate, checkpoint
// gate, tribunal, review (vocab/topics), pending task, day complete — and
// diffs every emitted route (including fallback routes) against the
// registry. A self-test then proves the gate bites: an intentional-drift
// fixture containing an unregistered route MUST fail the diff; if it does
// not, the check itself is broken and exits non-zero.
//
// Run: bun run scripts/consistency-check.ts   (exits 0 on pass, 1 on drift)
import { Database } from "bun:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ROUTES, matchesRegistryPath } from "../src/shared/routes.ts";
import { ensureBaseSchema } from "../server/db/schema.ts";
import { applyMigrations } from "../server/db/migrations.ts";
import { nextAction } from "../server/domain/plan.ts";

const failures: string[] = [];

// ---- registry sanity ------------------------------------------------------
{
  const seen = new Set<string>();
  for (const spec of ROUTES) {
    if (!spec.path.startsWith("/")) failures.push(`registry: path "${spec.path}" must start with "/"`);
    if (spec.path.includes("?") || spec.path.includes("#")) failures.push(`registry: path "${spec.path}" must not carry a query/fragment`);
    if (seen.has(spec.path)) failures.push(`registry: duplicate path "${spec.path}"`);
    seen.add(spec.path);
  }
}

// ---- strip query strings the way the client router does --------------------
const routeKey = (route: string) => route.split("?")[0].split("#")[0];

// ---- drive the live emitter through every branch ---------------------------
async function collectEmittedRoutes(): Promise<{ routes: string[]; scenarios: number }> {
  const dir = mkdtempSync(join(tmpdir(), "rainforce-consistency-"));
  const dbPath = join(dir, "fixture.sqlite");
  const db = new Database(dbPath);
  try {
    ensureBaseSchema(db);
    await applyMigrations(db, dbPath);
    const routes: string[] = [];
    let scenarios = 0;
    const emit = (day: number, label: string) => {
      const action: any = nextAction(db, day);
      if (!action || typeof action.route !== "string") { failures.push(`emitter: ${label} emitted no route`); return; }
      routes.push(action.route);
      if (action.fallback?.route) routes.push(action.fallback.route);
      scenarios++;
    };
    const reset = () => {
      db.exec(`DELETE FROM tasks; DELETE FROM days; DELETE FROM revision_queue; DELETE FROM vocabulary; DELETE FROM tribunal_items; DELETE FROM gate_runs;
        UPDATE campaign SET baseline_total=NULL, baseline_rw=NULL, baseline_math=NULL, baseline_source=NULL, baseline_at=NULL WHERE id=1;`);
    };
    const yesterday = new Date(Date.now() - 86400000).toISOString();

    // 1. Day-1 baseline gate (baseline missing).
    reset();
    emit(1, "baseline gate");

    // 2. Checkpoint gates on the protected days (8/15/18, no gate run yet).
    for (const day of [8, 15, 18]) { reset(); emit(day, `checkpoint gate day ${day}`); }

    // 3. Tribunal branch (open tribunal item; baseline recorded so the gate
    //    branch does not shadow it).
    reset();
    db.prepare("UPDATE campaign SET baseline_total=1300, baseline_rw=650, baseline_math=650, baseline_source='bluebook', baseline_at='2026-12-15' WHERE id=1").run();
    db.prepare("INSERT INTO tribunal_items(id, error_event_id, status, created_at, updated_at) VALUES('fixture-tribunal','fixture-event','open',?,?)").run(yesterday, yesterday);
    emit(5, "tribunal");

    // 4. Review branch, vocabulary due.
    reset();
    db.prepare("UPDATE campaign SET baseline_total=1300 WHERE id=1").run();
    db.prepare("INSERT INTO vocabulary(id, day_num, word, definition, example, status, next_review) VALUES(9001, 1, 'fixture-word', 'fixture definition', 'fixture example sentence long enough to be realistic', 'uncertain', ?)").run(yesterday);
    emit(5, "review (vocab due)");

    // 5. Review branch, topics due.
    reset();
    db.prepare("UPDATE campaign SET baseline_total=1300 WHERE id=1").run();
    db.prepare("INSERT INTO revision_queue(topic_id, next_due, interval_days, difficulty) VALUES('fixture-topic', ?, 2, 'normal')").run(yesterday);
    emit(5, "review (topics due)");

    // 6. Pending-task branch.
    reset();
    db.prepare("UPDATE campaign SET baseline_total=1300 WHERE id=1").run();
    db.prepare("INSERT INTO days(day_num, date, phase, focus, math_topic_id, reading_topic_id) VALUES(5, '2026-12-16', 'Foundation', 'fixture day', 'fixture-math', 'fixture-rw')").run();
    db.prepare("INSERT INTO tasks(id, day_num, sort_order, kind, title, description, href, estimate_min, priority, optional, completed) VALUES('fixture-task', 5, 1, 'task', 'Fixture task', 'Fixture description', '/practice', 30, 3, 0, 0)").run();
    emit(5, "pending task");

    // 7. Day-complete branch.
    db.prepare("UPDATE tasks SET completed=1, completed_at=? WHERE id='fixture-task'").run(yesterday);
    emit(5, "day complete");

    return { routes, scenarios };
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---- the diff ---------------------------------------------------------------
function diffAgainstRegistry(routes: string[]): string[] {
  const bad: string[] = [];
  for (const route of routes) {
    const key = routeKey(route);
    if (!key.startsWith("/")) { bad.push(`"${route}" is not an absolute path`); continue; }
    if (!matchesRegistryPath(key)) bad.push(`"${route}" (normalized "${key}") is not in the route registry (src/shared/routes.ts)`);
  }
  return bad;
}

// ---- run --------------------------------------------------------------------
const { routes, scenarios } = await collectEmittedRoutes();
const drift = diffAgainstRegistry(routes);
if (drift.length) failures.push(...drift.map((d) => `emitted route outside registry: ${d}`));

// Self-test: the intentional-drift fixture must be caught. If this passes
// silently, the gate would be decorative — the exact 2.1 defect class.
const DRIFT_FIXTURE = ["/review/errors", "/analytics/mocks"]; // "/review/errors" is deliberately unregistered
const fixtureDrift = diffAgainstRegistry(DRIFT_FIXTURE);
if (fixtureDrift.length === 0) {
  failures.push("self-test: the intentional-drift fixture was NOT detected — the consistency gate is broken");
}

if (failures.length) {
  console.error("CONSISTENCY CHECK FAILED:");
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`Consistency check passed: ${scenarios} emitter scenarios, ${routes.length} emitted routes (incl. fallbacks) all inside the ${ROUTES.length}-route registry; drift fixture verified caught.`);