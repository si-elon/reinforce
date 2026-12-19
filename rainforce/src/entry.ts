// Application entry: mounts the shell, registers every 2.0 route (plus the
// legacy redirect map), bootstraps the session store, registers the service
// worker, and binds global keyboard shortcuts.
import { render } from "htm/preact";
import { html } from "htm/preact";
import { h } from "preact";
import { signal, effect } from "@preact/signals";
import { startRouter, register, navigate, resolve } from "./router.ts";
import { loadBootstrap, route, booted } from "./state/store.ts";
import { AppShell, bindGlobalKeys } from "./layout/AppShell.ts";
import { OverviewPage } from "./pages/Overview.ts";
import { MissionControlPage } from "./pages/mission/MissionControl.ts";
import { PlanPage, DayDetailPage } from "./pages/plan/Plan.ts";
import { SatOverviewPage, SatIndexPage, TopicLessonPage, DesmosIndexPage, DesmosLessonPage, SatProgressPage } from "./pages/sat/Sat.ts";
import { PracticePage, SessionRunnerPage, ExamCenterPage } from "./pages/practice/Practice.ts";
import { RevisionPage, VocabularyPage, MistakesPage } from "./pages/revision/Revision.ts";
import { DeviationReviewPage } from "./pages/review/Deviations.ts";
import { GateCeremonyPage } from "./pages/mission/GateCeremony.ts";
import { IeltsOverviewPage, IeltsModulePage, IeltsMissionPage, IeltsAssessmentsPage, IeltsProgressPage } from "./pages/ielts/Ielts.ts";
import { AnalyticsPage, MocksPage, HistoryPage } from "./pages/analytics/Analytics.ts";
import { LedgerPage } from "./pages/ledger/Ledger.ts";
import { VerdictPage } from "./pages/verdict/Verdict.ts";
import { DataPage, InspectPage, ResourcesPage, SettingsPage } from "./pages/data/Data.ts";
import { ROUTES } from "./shared/routes.ts";

// ---- route registration (driven by the single registry export in
// src/shared/routes.ts — invariant I-1; CI diffs engine-emitted routes
// against that same table). Static paths precede parametrized siblings in
// each family; the registry preserves that order. Render bindings are keyed
// by path and fail fast if a registry entry lacks one, so the table and the
// router can never drift silently.
const RENDER: Record<string, (params: Record<string, string>) => any> = {
  "/plan": () => PlanPage(),
  "/plan/day/:n": ({ n }) => DayDetailPage({ n }),
  "/": () => MissionControlPage(),
  "/mission": () => MissionControlPage(),
  "/overview": () => OverviewPage(),
  "/sat": () => SatOverviewPage(),
  "/sat/math": () => SatIndexPage({ subject: "math" }),
  "/sat/reading-writing": () => SatIndexPage({ subject: "rw" }),
  "/sat/desmos": () => DesmosIndexPage(),
  "/sat/desmos/:id": ({ id }) => DesmosLessonPage({ id }),
  "/sat/progress": () => SatProgressPage(),
  "/sat/topic/:topicId/:page": ({ topicId, page }) => TopicLessonPage({ topicId, page }),
  "/ielts/assessments": () => IeltsAssessmentsPage(),
  "/ielts/progress": () => IeltsProgressPage(),
  "/ielts/mission/:id": ({ id }) => IeltsMissionPage({ id }),
  "/ielts": () => IeltsOverviewPage(),
  "/ielts/:module": ({ module }) => IeltsModulePage({ module }),
  "/practice/exam": () => ExamCenterPage(),
  "/practice/session/:id": ({ id }) => SessionRunnerPage({ id }),
  "/practice": () => PracticePage(),
  "/revision/vocabulary": () => VocabularyPage(),
  "/revision/mistakes": () => MistakesPage(),
  "/revision": () => RevisionPage(),
  "/review/deviations": () => DeviationReviewPage(),
  "/gates/:day": ({ day }) => GateCeremonyPage({ day }),
  "/ledger": () => LedgerPage(),
  "/verdict": () => VerdictPage(),
  "/analytics/mocks": () => MocksPage(),
  "/analytics/history": () => HistoryPage(),
  "/analytics": () => AnalyticsPage(),
  "/resources": () => ResourcesPage(),
  "/data/inspect": () => InspectPage(),
  "/data": () => DataPage(),
  "/settings": () => SettingsPage(),
};

for (const spec of ROUTES) {
  const render = RENDER[spec.path];
  if (!render) throw new Error(`Route registry entry ${spec.path} has no render binding in entry.ts.`);
  register(spec.path, spec.title, render, spec.sub);
}

// ---- render loop ----
const page = signal<any>(null);

effect(() => {
  const r = resolve(route.value);
  if (!r) { page.value = { title: "Rainforce", sub: "Page not found", content: NotFound() }; return; }
  if ("redirect" in (r as any)) {
    // Deferred so this effect (which reads route.value) does not synchronously
    // write it back — a signal write during its own subscriber run.
    const target = (r as any).redirect as string;
    queueMicrotask(() => navigate(target, true));
    return;
  }
  const def = (r as any).def as any;
  const params = (r as any).params as Record<string, string>;
  // Keep the route page inside Preact's component lifecycle. Calling render
  // directly here bypasses signal subscriptions for page-local state.
  page.value = { title: def.title, sub: def.sub, content: h(def.render, params) };
  document.title = `${def.title} · Rainforce`;
});

// Refresh-aware: re-render when bootstrap changes (after task toggles etc.).
window.addEventListener("rf-refresh", () => { loadBootstrap(); });

function NotFound() {
  return html`<div class="empty"><b>404</b><p class="small muted">The link may be from an older release; the navigation has moved.</p><button class="btn btn-primary" onClick=${() => navigate("/overview")}>Go to Overview</button></div>`;
}

const Root = () => booted.value ? html`<${AppShell} page=${page.value} />` : html`<div style=${"display:grid;place-items:center;min-height:100vh"}><div class="brand"><div class="brand-mark">R</div><b>Rainforce</b></div></div>`;

startRouter();
bindGlobalKeys();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
loadBootstrap().then(() => { route.value = location.pathname; });
render(html`<${Root} />`, document.getElementById("app")!);
