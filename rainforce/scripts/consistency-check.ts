// CI consistency gate (ULT-001 / ULT-022). Five gates, each with a
// self-test proving it bites (an intentional-drift fixture MUST fail the
// gate; a gate that never fires is decorative — the 2.1 defect class):
//   1. registry diff: the scheduler emitter never emits a route outside the
//      closed registry (src/shared/routes.ts) (invariant I-1);
//   2. inventory count re-derivation: content tables are re-counted from a
//      freshly seeded fixture DB and diffed against the data modules, and
//      docs/ACCEPTANCE.md carries an inventory marker that must match;
//   3. version single-source: package.json is the only version; no doc may
//      claim a different "current version";
//   4. token contrast (WCAG 2.2 AA): the computed contrast of every gated
//      text/background pair in src/design/tokens.css must clear 4.5:1;
//   5. zero-writes steady-state boot is gated separately (scripts/
//      zero-writes-check.ts, extended to the v6 tables + CI step).
//
// Run: bun run scripts/consistency-check.ts   (exits 0 on pass, 1 on drift)
import { Database } from "bun:sqlite";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ROUTES, matchesRegistryPath } from "../src/shared/routes.ts";
import { ensureBaseSchema } from "../server/db/schema.ts";
import { applyMigrations } from "../server/db/migrations.ts";
import { loadContent } from "../server/db/content.ts";
import { nextAction } from "../server/domain/plan.ts";
import { TOPICS, QUESTIONS } from "../data/curriculum.ts";
import { VOCABULARY } from "../data/vocabulary.ts";
import { IELTS_MISSIONS, IELTS_ACTIONS } from "../data/ielts.ts";
import { POLICY_ENTRIES } from "../content/policy.ts";

const failures: string[] = [];
const repoRoot = join(import.meta.dir, "..", "..");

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

// ---- inventory count re-derivation (ULT-022) ---------------------------------
// The content inventory is re-derived twice — once from the data modules (the
// source of truth) and once from a freshly seeded fixture DB — and the two
// must agree. docs/ACCEPTANCE.md carries an inventory marker; a marker that
// disagrees with the re-derivation is doc drift and fails the gate.
function diffInventory(actual: Record<string, number>, expected: Record<string, number>): string[] {
  const bad: string[] = [];
  for (const [key, want] of Object.entries(expected)) {
    const got = actual[key];
    if (got !== want) bad.push(`${key}: re-derived ${got}, data modules say ${want}`);
  }
  return bad;
}

async function rederiveInventory(): Promise<{ actual: Record<string, number>; expected: Record<string, number>; scenarios: number }> {
  const dir = mkdtempSync(join(tmpdir(), "rainforce-inventory-"));
  const dbPath = join(dir, "inventory.sqlite");
  const db = new Database(dbPath);
  try {
    ensureBaseSchema(db);
    await applyMigrations(db, dbPath);
    loadContent(db);
    const count = (sql: string, ...args: any[]) => Number((db.prepare(sql).get(...args) as any).n || 0);
    const missionIds = (IELTS_MISSIONS as any[]).map((m) => String(m.id));
    const actual = {
      topics: count("SELECT COUNT(*) AS n FROM topics"),
      questions: count("SELECT COUNT(*) AS n FROM questions"),
      vocabulary: count("SELECT COUNT(*) AS n FROM vocabulary"),
      "ielts-missions": missionIds.length ? count(`SELECT COUNT(*) AS n FROM tasks WHERE id IN (${missionIds.map(() => "?").join(",")})`, ...missionIds) : 0,
      "policy-entries": count("SELECT COUNT(*) AS n FROM policy_entries"),
    };
    const expected = {
      topics: (TOPICS as any[]).length,
      questions: (QUESTIONS as any[]).length,
      vocabulary: (VOCABULARY as any[]).length,
      "ielts-missions": (IELTS_MISSIONS as any[]).length,
      "policy-entries": (POLICY_ENTRIES as any[]).length,
    };
    // Docs marker: <!-- inventory: topics=N questions=N vocabulary=N ielts-missions=N policy-entries=N -->
    const acceptancePath = join(import.meta.dir, "..", "docs", "ACCEPTANCE.md");
    const acceptance = readFileSync(acceptancePath, "utf8");
    const m = acceptance.match(/<!--\s*inventory:\s*([^>]*?)\s*-->/);
    if (!m) failures.push("inventory: docs/ACCEPTANCE.md must carry an `<!-- inventory: key=N … -->` marker (re-derivable claims)");
    else {
      const claimed: Record<string, number> = {};
      for (const part of m[1].split(/\s+/)) {
        const kv = part.split("=");
        if (kv.length === 2 && /^\d+$/.test(kv[1])) claimed[kv[0]] = Number(kv[1]);
      }
      const docDrift = diffInventory(claimed, expected);
      if (docDrift.length) failures.push(`inventory: ACCEPTANCE.md marker disagrees with re-derivation: ${docDrift.join("; ")}`);
    }
    return { actual, expected, scenarios: 1 };
  } finally {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---- version single-source (ULT-021 / ULT-022) ---------------------------------
// package.json is the only place the version is written. Any doc claiming a
// "current version" must carry the same value; a mismatch is drift.
function versionClaims(pkgVersion: string, text: string, file: string): string[] {
  const bad: string[] = [];
  const re = /current (?:package )?version is\s+(\d+\.\d+\.\d+)/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match[1] !== pkgVersion) bad.push(`${file}: claims "current version is ${match[1]}" but package.json is ${pkgVersion}`);
  }
  return bad;
}

function versionSingleSource(): { files: number; pkg: string } {
  const pkgRaw = readFileSync(join(import.meta.dir, "..", "package.json"), "utf8");
  const pkg = (JSON.parse(pkgRaw) as { version: string }).version || "";
  if (!/^\d+\.\d+\.\d+/.test(pkg)) failures.push(`version: package.json version "${pkg}" is not semver`);
  const docFiles = [
    join(repoRoot, "README.md"),
    join(import.meta.dir, "..", "README.md"),
    join(import.meta.dir, "..", "docs", "ACCEPTANCE.md"),
    join(repoRoot, "docs", "redesign", "RELEASE-2.1.1.md"),
  ];
  let files = 0;
  for (const f of docFiles) {
    let text: string;
    try { text = readFileSync(f, "utf8"); } catch { continue; }
    files++;
    failures.push(...versionClaims(pkg, text, f.replace(repoRoot + "/", "")));
  }
  return { files, pkg };
}

// ---- token contrast (WCAG 2.2 AA, ULT-022) ------------------------------------
// Every gated text/background pair in tokens.css must clear 4.5:1 (normal
// text) in BOTH themes. Pairs are computed from the token values, never
// hard-coded: a token edit that drops a pair below AA fails the gate.
const parseHex = (hex: string): number[] | null => {
  const m = hex.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
};
const relLum = (rgb: number[]) => {
  const [r, g, b] = rgb.map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrastRatio = (fg: string, bg: string): number | null => {
  const a = parseHex(fg), b = parseHex(bg);
  if (!a || !b) return null;
  const la = relLum(a), lb = relLum(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
};

function tokenContrast(): { pairs: number } {
  const css = readFileSync(join(import.meta.dir, "..", "src", "design", "tokens.css"), "utf8");
  const token = (name: string, themeBlock?: string): string | null => {
    const scope = themeBlock ? css.slice(css.indexOf(themeBlock)) : css;
    const m = (themeBlock ? scope.slice(0, scope.indexOf("}")) : scope).match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
    return m ? m[1] : null;
  };
  const themes: { name: string; scope: string }[] = [
    { name: "light", scope: "" },
    { name: "dark", scope: '[data-theme="dark"]' },
  ];
  const fgTokens = ["--ink", "--ink-2", "--muted", "--accent", "--success", "--warning", "--danger", "--info"];
  let pairs = 0;
  for (const theme of themes) {
    for (const fg of fgTokens) {
      const fgVal = token(fg, theme.scope);
      for (const bgName of ["--canvas", "--surface"]) {
        const bgVal = token(bgName, theme.scope);
        if (!fgVal || !bgVal) { failures.push(`contrast: token ${fg}/${bgName} not found in ${theme.name} theme`); continue; }
        const r = contrastRatio(fgVal, bgVal);
        pairs++;
        if (r === null || r < 4.5) failures.push(`contrast: ${theme.name} ${fg} on ${bgName} = ${r === null ? "?" : r.toFixed(2)}:1 (needs >= 4.5:1, WCAG 2.2 AA)`);
      }
    }
    // badge text on its soft surface + button text on accent
    for (const pair of [["--on-accent", "--accent"], ["--accent", "--accent-soft"], ["--success", "--success-soft"], ["--warning", "--warning-soft"], ["--danger", "--danger-soft"]] as [string, string][]) {
      const fg = token(pair[0], theme.scope), bg = token(pair[1], theme.scope);
      if (!fg || !bg) { failures.push(`contrast: token ${pair[0]}/${pair[1]} not found in ${theme.name} theme`); continue; }
      const r = contrastRatio(fg, bg);
      pairs++;
      if (r === null || r < 4.5) failures.push(`contrast: ${theme.name} ${pair[0]} on ${pair[1]} = ${r === null ? "?" : r.toFixed(2)}:1 (needs >= 4.5:1, WCAG 2.2 AA)`);
    }
  }
  return { pairs };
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

// Gate 2: inventory re-derivation (fixture DB vs data modules vs docs marker).
const inventory = await rederiveInventory();
const inventoryDrift = diffInventory(inventory.actual, inventory.expected);
if (inventoryDrift.length) failures.push(...inventoryDrift.map((d) => `inventory re-derivation mismatch: ${d}`));
// Self-test: a one-count drift fixture must be caught.
const inventoryFixtureDrift = diffInventory({ ...inventory.actual, topics: inventory.expected.topics + 1 }, inventory.expected);
if (inventoryFixtureDrift.length === 0) failures.push("self-test: the inventory drift fixture was NOT detected — the inventory gate is broken");

// Gate 3: version single-source.
const version = versionSingleSource();
const versionFixture = versionClaims(version.pkg, "The current package version is 9.9.9.", "fixture.md");
if (versionFixture.length === 0) failures.push("self-test: the version drift fixture was NOT detected — the version gate is broken");

// Gate 4: token contrast (WCAG 2.2 AA).
const contrast = tokenContrast();
// Self-test: the known-failing light accent (#3b6fd4 = 4.40:1 on canvas) must
// be caught by the same computation; if it passes, the gate is broken.
const selfTestAccent = contrastRatio("#3b6fd4", "#f4f6fa");
if (selfTestAccent === null || selfTestAccent >= 4.5) failures.push("self-test: the known-failing accent pair was NOT detected — the contrast gate is broken");

if (failures.length) {
  console.error("CONSISTENCY CHECK FAILED:");
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`Consistency check passed: ${scenarios} emitter scenarios, ${routes.length} emitted routes (incl. fallbacks) inside the ${ROUTES.length}-route registry (drift fixture verified caught); inventory re-derived (${inventory.actual.topics} topics, ${inventory.actual.questions} questions, ${inventory.actual.vocabulary} vocabulary, ${inventory.actual["ielts-missions"]} IELTS missions, ${inventory.actual["policy-entries"]} policy rows — data modules agree, docs marker agrees, drift fixture verified caught); version single-source (${version.files} docs scanned, ${version.pkg}); ${contrast.pairs} token pairs computed ≥4.5:1 (WCAG 2.2 AA, self-test verified caught).`);