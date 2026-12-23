// Plan — the 19-day campaign spine: phase-sectioned timeline + day detail +
// task drawer (replaces the /task/:id page).
import { html } from "htm/preact";
import { signal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Progress, Icon, Drawer, Skeleton, EmptyState } from "../../ui/index.ts";
import { dataSignal, minutes, dayPhase, fmtDate, refreshKey } from "../../lib/hooks.ts";

const drawerTask = signal<any>(null);

export function PlanPage() {
  const plan = dataSignal("/api/plan");
  if (plan.value.loading) return Skeleton({ lines: 6 });
  const days = plan.value.data?.days || [];
  const na = plan.value.data?.nextAction;
  const phases = ["Foundation", "Checkpoint 1", "Correction", "Checkpoint 2", "Consolidation", "Taper"];
  const phaseOf = (d: any) => d.day_num <= 7 ? "Foundation" : d.day_num === 8 ? "Checkpoint 1" : d.day_num <= 14 ? "Correction" : d.day_num === 15 ? "Checkpoint 2" : d.day_num <= 18 ? "Consolidation" : "Taper";
  const todayDate = new Date().toISOString().slice(0, 10);
  return html`<div class="stack">
    <div class="page-head">
      <div><span class="kicker">Campaign</span><h1 style=${"font-size:24px"}>The 19-day plan</h1>
      <p class="muted small" style=${"max-width:640px"}>A fixed arc: foundation, two official checkpoints, correction, consolidation, and a light final taper. Day details keep the tasks and IELTS missions in one place.</p></div>
      <${Button} icon="refresh" onClick=${() => refreshKey("api:/api/plan")}>Refresh<//>
    </div>
    ${na ? html`<${Card}><div class="spread"><div><span class="kicker">Next action</span><h3>${na.title}</h3><p class="small muted" style=${"margin:6px 0 0"}>${na.why || ''}</p></div><${Badge} variant=${na.blocked ? 'warning' : 'accent'}>${na.kind || 'next'}</${Badge}></div><div class="row" style=${"gap:10px;margin-top:10px;flex-wrap:wrap"}>${na.durationMin ? Badge({children: `${na.durationMin} min`}) : null}${na.quota?.items ? Badge({children: `${na.quota.items} items`}) : null}${na.kind !== "complete" ? Button({size:'sm',variant:'primary',icon:'play',children:'Open Mission Control',onClick:()=>navigate("/mission")}) : null}</div></${Card}>` : null}
    ${phases.map((phase) => {
      const rows = days.filter((d: any) => phaseOf(d) === phase);
      if (!rows.length) return null;
      return html`<section key=${phase}>
        <div class="section-head" style=${"position:sticky;top:56px;background:var(--canvas);padding:4px 0;z-index:5"}><h2>${phase}</h2><span class="xs muted">${rows.length} days</span></div>
        <div class="stack" style=${"gap:8px"}>
        ${rows.map((d: any) => {
          const missed = d.date < todayDate && d.completedCount < d.taskCount;
          return html`<button class="card card-pad" style=${"cursor:pointer;display:flex;gap:16px;align-items:center;width:100%;text-align:left;font:inherit;color:inherit"}
          aria-label=${`${missed ? "Missed; " : ""}Open day ${d.day_num}`} onClick=${() => navigate("/plan/day/" + d.day_num)}>
          <div style=${"width:52px;flex:none"}><b class="num">${d.day_num}</b><div class="xs muted">${fmtDate(d.date)}</div></div>
          <div style=${"flex:1;min-width:0"}>
            <div class="row" style=${"gap:6px"}>${d.mock_number ? Badge({ variant: "warning", children: "Official checkpoint " + d.mock_number }) : null}${d.day_num === todayDay ? Badge({ variant: "accent", children: "Today" }) : null}${missed ? Badge({ variant: "danger", children: "Missed" }) : null}</div>
            <div class="small" style=${"margin-top:4px"}>${d.focus}</div>
            <div class="xs muted">${d.taskCount} tasks · ${d.completedCount}/${d.taskCount} done</div>
            <${Progress} value=${d.completedCount} max=${Math.max(1, d.taskCount)} />
          </div>
          ${Icon({ name: "chevronRight", size: 18 })}
        </button>`;
        })}
        </div>
      </section>`;
    })}
    ${TaskDrawer()}
  </div>`;
}

export function DayDetailPage({ n }: { n: string }) {
  const day = dataSignal("/api/plan/day/" + n);
  if (day.value.loading) return Skeleton({ lines: 6 });
  const d = day.value.data;
  if (!d) return EmptyState({ title: "Day not found", body: "Days run from 1 to 19.", action: Button({ children: "Back to the plan", onClick: () => navigate("/plan") }) });
  const open = (t: any) => { drawerTask.value = t; };
  const dayPast = d.date < new Date().toISOString().slice(0, 10);
  const missed = dayPast && d.tasks.some((task: any) => !task.completed);
  return html`<div class="stack">
    <nav class="crumbs"><a href="/plan" onClick=${(e: any) => { e.preventDefault(); navigate("/plan"); }}>Plan</a><span class="sep">/</span><span>Day ${d.day_num}</span></nav>
    <div class="page-head">
      <div><span class="kicker">${dayPhase(d.day_num)} · ${fmtDate(d.date)}</span><h1 style=${"font-size:24px"}>Day ${d.day_num}: ${d.focus}</h1>${missed ? Badge({ variant: "danger", children: "Missed" }) : null}</div>
      <div class="actions">
        <${Button} size="sm" icon="chevronLeft" disabled=${d.day_num <= 1} onClick=${() => navigate("/plan/day/" + d.prevDay)}>Day ${d.prevDay}<//>
        <${Button} size="sm" disabled=${!d.nextDay} onClick=${() => navigate("/plan/day/" + d.nextDay)}>Day ${d.nextDay}<//>
      </div>
    </div>
    ${missed ? html`<p class="xs muted">This day's work stays on its scheduled date; the next day is unchanged.</p>` : null}
    <${Card}>
      <div class="stack" style=${"gap:8px"}>
        ${d.tasks.map((t: any) => TaskRow({ task: t, dayPast, onOpen: () => open(t) }))}
      </div>
    <//>
    ${TaskDrawer()}
  </div>`;
}

export function TaskRow({ task, dayPast, onOpen }: any) {
  const target = legacyHref(task.href);
  const missed = !task.completed && dayPast;
  return html`<div class=${["task-row", task.completed ? "done" : ""].join(" ")}>
    <div style=${"flex:1;min-width:0"}>
      <button class="task-title" style=${"border:0;background:none;padding:0;color:inherit;text-align:left;font:inherit"} onClick=${onOpen}>${task.title}</button>
      <div class="xs muted">${task.completed ? "completed" : task.kind} · ${minutes(task.estimate_min)}${task.optional ? " · optional" : ""}${missed ? " · missed" : ""}</div>
    </div>
    ${missed ? Badge({ variant: "danger", children: "Missed" }) : null}
    <button class="icon-btn" aria-label="Task details" onClick=${onOpen}>${Icon({ name: "info", size: 16 })}</button>
    <a class="icon-btn" href=${target} onClick=${(e: any) => { e.preventDefault(); navigate(target); }} aria-label="Open task destination">${Icon({ name: "external", size: 16 })}</a>
  </div>`;
}

// Legacy task hrefs route through the client redirect map (topic hrefs etc.).
function legacyHref(href: string) {
  const map: Record<string, string> = { "/mocks": "/analytics/mocks", "/revision": "/revision", "/practice": "/practice", "/resources": "/resources", "/ielts/assessments": "/ielts/assessments" };
  if (map[href]) return map[href];
  if (href.startsWith("/vocabulary/day-")) return "/revision/vocabulary?day=" + href.slice("/vocabulary/day-".length);
  if (href.startsWith("/mocks/day-")) return "/analytics/mocks";
  if (href.startsWith("/desmos/")) return "/sat/desmos/" + href.slice("/desmos/".length);
  const m = href.match(/^\/(math|reading)\/[^/]+\/([^/]+)\/(foundation|advanced)$/);
  if (m) return "/sat/topic/" + m[2] + "/" + m[3];
  if (href.startsWith("/ielts/mission/")) return "/ielts/mission/" + href.slice("/ielts/mission/".length);
  return href.startsWith("/ielts") ? href : "/";
}

export function TaskDrawer() {
  const t = drawerTask.value;
  return Drawer({
    open: Boolean(t), title: t?.title || "", onClose: () => (drawerTask.value = null),
    children: t ? html`<div class="stack">
      <p class="small">${t.description}</p>
      <div class="row">${Badge({ children: t.kind })}${t.completed ? Badge({ variant: "success", children: "Completed" }) : Badge({ children: "Open" })}${minutes(t.estimate_min)}</div>
      <${Button} variant="primary" icon="external" onClick=${() => { navigate(legacyHref(t.href)); drawerTask.value = null; }}>Open<//>
    </div>` : null,
  });
}
