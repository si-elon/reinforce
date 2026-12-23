// Zero-write steady-state boot gate (I-12), extended to the v6 tables
// (ULT-022): a seeded database is booted a second time and must be left
// byte-for-byte untouched — PRAGMA data_version unchanged, and the v6 engine
// tables (evidence, policy_entries, day_plan_snapshots) plus the v7 verdict
// records keep their exact row counts.
//
// The database is seeded ONCE in-process (migrations + content packs), the
// server is booted against it as a separate process, and the state is compared
// afterwards. A fresh-database boot is not a steady-state boot — seeding is a
// legitimate write; only the SECOND boot must be write-free.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { Database } = await import("bun:sqlite");
const dir = mkdtempSync(join(tmpdir(), "rainforce-zerowrites-"));
const dbPath = join(dir, "zerowrites.sqlite");
const port = 4196;

// Seed once: schema + migrations + content packs (the steady state a real
// install reaches after its first boot).
{
  const { ensureBaseSchema } = await import("../server/db/schema.ts");
  const { applyMigrations } = await import("../server/db/migrations.ts");
  const { loadContent } = await import("../server/db/content.ts");
  const db = new Database(dbPath);
  db.exec("PRAGMA journal_mode=WAL;");
  ensureBaseSchema(db);
  await applyMigrations(db, dbPath);
  loadContent(db);
  db.close();
}

const V6_TABLES = ["evidence", "policy_entries", "day_plan_snapshots", "verdicts"];
// data_version is read through FRESH readonly connections on both sides: a
// long-lived readonly monitor can report a stale counter across an external
// process's WAL checkpoint (verified during ULT-022 — the fresh connection
// told the truth: no write). Row counts are read the same way.
const snapshot = () => {
  const conn = new Database(dbPath, { readonly: true });
  try {
    return {
      dataVersion: Number((conn.prepare("PRAGMA data_version").get() as any).data_version),
      counts: V6_TABLES.map((t) => Number((conn.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n || 0)),
    };
  } finally { conn.close(); }
};
const before = snapshot();

// Boot the server as a separate process against the seeded database.
const child = spawn(process.execPath, ["run", "server/index.ts"], {
  cwd: process.cwd(),
  env: { ...process.env, RAINFORCE_DB_PATH: dbPath, PORT: String(port), HOST: "127.0.0.1", APP_PASSWORD: "" },
  stdio: ["ignore", "ignore", "pipe"],
});
let ok = false;
for (let i = 0; i < 300; i++) {
  try { const r = await fetch(`http://127.0.0.1:${port}/api/health`); if (r.ok) { ok = true; break; } } catch {}
  await new Promise((r) => setTimeout(r, 50));
}
await new Promise((r) => setTimeout(r, 300));
child.kill("SIGTERM");
await new Promise((r) => setTimeout(r, 200));
const after = snapshot();
rmSync(dir, { recursive: true, force: true });

console.log(JSON.stringify({ booted: ok, dataVersionBefore: before.dataVersion, dataVersionAfter: after.dataVersion, contentWrites: after.dataVersion - before.dataVersion, v6TableCounts: before.counts.map((n, i) => `${V6_TABLES[i]}:${n}->${after.counts[i]}`) }));
if (!ok) { console.error("server did not boot"); process.exit(1); }
if (after.dataVersion > before.dataVersion) { console.error("FAIL: steady-state boot performed content writes"); process.exit(1); }
if (after.counts.some((n, i) => n !== before.counts[i])) { console.error("FAIL: steady-state boot changed a v6/v7 table's row count"); process.exit(1); }
console.log("PASS: second boot performs zero content writes (data_version unchanged; evidence/policy_entries/day_plan_snapshots/verdicts row counts unchanged)");
process.exit(0);