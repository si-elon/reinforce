// The single route registry (invariant I-1: the engine never emits a route
// outside the closed registry). One export serves every consumer:
//   - src/entry.ts registers the client router from this table (render
//     bindings are attached there, keyed by path, and fail fast if a registry
//     entry lacks one);
//   - scripts/consistency-check.ts diffs scheduler-emitter routes against
//     these paths in CI;
//   - the legacy redirect map in ./redirects.ts stays separate (archive
//     concern) but resolves only into paths listed here.
// Order matters: the client router matches first-registered-wins, so static
// paths precede parametrized siblings in each family (as in 2.0).

export type RouteSpec = { path: string; title: string; group: string; sub?: string };

export const ROUTES: readonly RouteSpec[] = [
  { path: "/plan", title: "Plan", group: "workspace", sub: "The 19-day campaign spine (read-only archive)" },
  { path: "/plan/day/:n", title: "Plan · Day", group: "workspace", sub: "Day detail" },
  { path: "/", title: "Mission Control", group: "workspace", sub: "The one next action" },
  { path: "/mission", title: "Mission Control", group: "workspace", sub: "Mission Control alias" },
  { path: "/overview", title: "Overview", group: "workspace", sub: "What do I do now" },
  { path: "/ledger", title: "Ledger", group: "workspace", sub: "Daily mark, trajectory, risk-off (NL5)" },
  { path: "/verdict", title: "Verdict", group: "workspace", sub: "The campaign's whole story (NL7)" },
  { path: "/sat", title: "SAT Workspace", group: "sat", sub: "Digital SAT position" },
  { path: "/sat/math", title: "SAT · Math", group: "sat", sub: "Math topics" },
  { path: "/sat/reading-writing", title: "SAT · Reading & Writing", group: "sat", sub: "R&W topics" },
  { path: "/sat/desmos", title: "SAT · Desmos mini-course", group: "sat", sub: "Calculator skills" },
  { path: "/sat/desmos/:id", title: "SAT · Desmos lesson", group: "sat", sub: "Lesson" },
  { path: "/sat/progress", title: "SAT Progress", group: "sat", sub: "SAT-only mastery map" },
  { path: "/sat/topic/:topicId/:page", title: "SAT · Topic lesson", group: "sat", sub: "Lesson + on-page completion" },
  { path: "/ielts/assessments", title: "IELTS · Assessments", group: "ielts", sub: "Band tracker" },
  { path: "/ielts/progress", title: "IELTS Progress", group: "ielts", sub: "Band history" },
  { path: "/ielts/mission/:id", title: "IELTS · Mission", group: "ielts", sub: "Fixed mission (server-minted id)" },
  { path: "/ielts", title: "IELTS Workspace", group: "ielts", sub: "IELTS Academic position" },
  { path: "/ielts/:module", title: "IELTS · Module", group: "ielts", sub: "Module lessons" },
  { path: "/practice/exam", title: "Examination Center", group: "shared", sub: "Timed module simulator" },
  { path: "/practice/session/:id", title: "Practice · Session", group: "shared", sub: "Resumable session" },
  { path: "/practice", title: "Practice", group: "shared", sub: "Question sets" },
  { path: "/revision/vocabulary", title: "Revision · Vocabulary", group: "shared", sub: "380-word deck" },
  { path: "/revision/mistakes", title: "Revision · Mistakes", group: "shared", sub: "Mistake library" },
  { path: "/revision", title: "Revision", group: "shared", sub: "Spaced repetition hub" },
  { path: "/review/deviations", title: "Review · Deviations", group: "shared", sub: "Blameless correction queue (exit rule)" },
  { path: "/gates/:day", title: "Gate · Day", group: "shared", sub: "Gate ceremony, band decision, contingency" },
  { path: "/analytics/mocks", title: "Analytics · Mocks", group: "shared", sub: "Checkpoints & bands" },
  { path: "/analytics/history", title: "Analytics · History", group: "shared", sub: "Attempt log" },
  { path: "/analytics", title: "Analytics", group: "shared", sub: "Performance, honestly" },
  { path: "/resources", title: "Resources", group: "shared", sub: "Curated links" },
  { path: "/data/inspect", title: "Data · Inspect", group: "system", sub: "Integrity & counts" },
  { path: "/data", title: "Data", group: "system", sub: "Import/export/inspect" },
  { path: "/settings", title: "Settings", group: "system", sub: "Campaign & appearance" },
] as const;

/** True when `path` matches a registry pattern (":param" segments are wildcards). */
export function matchesRegistryPath(path: string): boolean {
  const clean = path.split("?")[0];
  const p = clean.split("/").filter(Boolean);
  for (const spec of ROUTES) {
    const r = spec.path.split("/").filter(Boolean);
    if (r.length !== p.length) continue;
    if (r.every((seg, i) => seg.startsWith(":") || seg === p[i])) return true;
  }
  return false;
}