// Analytics: KPIs + trend + domain heat + weakness + pace + activity;
// mocks & assessment results; attempt history with CSV export.
import { html } from "htm/preact";
import { signal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Icon, StatCard, Skeleton, EmptyState, Table, Pagination, Select, Input, SearchInput, ChartLine, ChartBar, ChartDonut } from "../../ui/index.ts";
import { apiGet, apiPost } from "../../api/client.ts";
import { download } from "../../api/client.ts";
import { toast } from "../../ui/index.ts";
import { loadBootstrap } from "../../state/store.ts";
import { fmtDate, cachedSignal, refreshKey } from "../../lib/hooks.ts";
const nz = (v: any, f: any) => (v === null || v === undefined ? f : v);

export function AnalyticsPage() {
  const s = cachedSignal("analytics-main", async (sg: any) => {
    const [summary, trend, domains, weakness, pace] = await Promise.all([
      apiGet("/api/analytics/summary"), apiGet("/api/analytics/trend"), apiGet("/api/analytics/domains"), apiGet("/api/analytics/weakness"), apiGet("/api/analytics/pace"),
    ]);
    sg.value = { loading: false, data: { summary, trend, domains, weakness, pace } };
  });
  if (s.value.loading) return Skeleton({ lines: 8 });
  const { summary, trend, domains, weakness, pace } = s.value.data;
  const hasData = summary.attempts.total > 0;
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Measured, honestly</span><h1 style=${"font-size:24px"}>Analytics</h1></div>
      <div class="actions"><${Button} icon="clock" onClick=${() => navigate("/analytics/mocks")}>Mocks & bands<//><${Button} icon="list" onClick=${() => navigate("/analytics/history")}>Attempt history<//></div></div>
    ${!hasData ? html`<div class="banner info">${Icon({ name: "info", size: 16 })} Accuracy and pace charts appear after your first 10 attempts — small samples mislead.</div>` : null}
    <div class="grid-4">
      <${StatCard} label="Accuracy" value=${summary.attempts.accuracy} unit="%" icon="target" delta=${"n = " + summary.attempts.n} empty=${summary.attempts.n === 0} />
      <${StatCard} label="Learning pace" value=${summary.pace.learning.secondsPerQuestion} unit="s/q" icon="clock" delta=${"n = " + summary.pace.learning.n} empty=${!summary.pace.learning.n} />
      <${StatCard} label="Active days" value=${summary.streakDays} icon="calendar" />
      <${StatCard} label="Coverage" value=${summary.coverage.topicsPractised} unit=${"/ " + summary.coverage.topicsTotal + " topics"} icon="layers" />
    </div>
    <div class="grid-2">
      <${Card}><span class="kicker">Trend</span><h3>Accuracy over time</h3>
        ${trend.series.length === 0 ? EmptyState({ icon: "chart", title: "No attempts yet" }) : ChartLine({ series: [trend.series.map((x: any) => x.rolling7 ?? x.accuracy ?? 0)], labels: trend.series.map((x: any) => x.date.slice(5)), yMax: 100 })}
        <div class="xs muted">7-day rolling accuracy; each point carries its n.</div>
      <//>
      <${Card}><span class="kicker">Domains</span><h3>Accuracy by area</h3>
        ${ChartBar({ values: domains.domains.map((d: any) => d.accuracy ?? 0), labels: domains.domains.map((d: any) => d.domain.split(" ").map((w: string) => w.slice(0, 6)).join(" ")), color: 2 })}
        <div class="xs muted">${domains.domains.map((d: any) => d.subject + " · " + d.domain + ": " + (d.accuracy === null ? "—" : d.accuracy + "%") + " (n=" + d.attempts + ")").join(" · ")}</div>
      <//>
    </div>
    <div class="grid-2">
      <${Card}><span class="kicker">Weakness ranking</span><h3>Where to spend time</h3>
        ${weakness.weakness.length === 0 ? EmptyState({ title: "Nothing ranked yet", body: weakness.note }) : html`<div class="stack" style=${"margin-top:8px;gap:6px"}>${weakness.weakness.slice(0, 8).map((w: any) => html`<div class="spread"><span class="small">${w.title}</span><span class="xs muted">${w.accuracy}% (n=${w.attempts}) · score ${w.score}</span></div>`)}</div>`}
        <div class="xs muted">${weakness.note}</div>
      <//>
      <${Card}><span class="kicker">Pace</span><h3>Seconds per question</h3>
        ${ChartBar({ values: [pace.distribution.under15, pace.distribution.from15to30, pace.distribution.from30to45, pace.distribution.from45to60, pace.distribution.over60], labels: ["<15s", "15–30", "30–45", "45–60", ">60s"], color: 3 })}
        <div class="xs muted">n = ${pace.n} timed attempts.</div>
      <//>
    </div>
  </div>`;
}

// ULT-003 (fixes F-mock-entry): the gate score-entry front door. The form
// posts to /api/mock with a source label; the section-simulation fallback is
// labeled non-adaptive. The server validates ranges + source and records
// submitted_at; recording again replaces the stored score (existing
// mock_tests semantics).
const mockForm = signal<any>(null);
const mockBusy = signal(false);
function MockScoreForm({ mocks, sources }: { mocks: any[]; sources: any[] }) {
  if (mockForm.value === null) {
    const seed = mocks.find((m: any) => !m.total_score) || mocks[0];
    mockForm.value = seed
      ? { id: String(seed.id), rwScore: seed.rw_score ?? "", mathScore: seed.math_score ?? "", source: seed.source || "bluebook", notes: seed.notes || "" }
      : { id: "1", rwScore: "", mathScore: "", source: "bluebook", notes: "" };
  }
  const form = mockForm;
  const save = async () => {
    mockBusy.value = true;
    try {
      await apiPost("/api/mock", { id: Number(form.value.id), rwScore: Number(form.value.rwScore), mathScore: Number(form.value.mathScore), source: form.value.source, notes: form.value.notes });
      toast("Checkpoint score recorded");
      mockForm.value = null; // re-seed from fresh data on the next render
      refreshKey("analytics-mocks");
      await loadBootstrap(); // the Overview checkpoint radar reads these counters
    } catch { /* client toasts */ }
    mockBusy.value = false;
  };
  const filled = String(form.value.rwScore) !== "" && String(form.value.mathScore) !== "";
  const selected = mocks.find((m: any) => String(m.id) === form.value.id);
  return html`<${Card}><div class="spread"><div><span class="kicker">Score entry</span><h3>Record a checkpoint score</h3></div>
      ${selected?.source === "simulation" ? html`<${Badge} variant="warning">non-adaptive simulation</${Badge}>` : null}</div>
    <p class="small muted">Official checkpoints are Bluebook; paper tests and Question Bank sessions are labeled as such. Section simulations are practice, not official — they are always labeled non-adaptive.</p>
    <div class="grid-3" style=${"margin-top:10px"}>
      <${Select} options=${mocks.map((m: any) => ({ value: String(m.id), label: `Test ${m.id} — Day ${m.planned_day}${m.total_score ? " (scored)" : ""}` }))} value=${form.value.id}
        onChange=${(e: any) => { const m = mocks.find((x: any) => String(x.id) === e.target.value); form.value = { id: e.target.value, rwScore: m?.rw_score ?? "", mathScore: m?.math_score ?? "", source: m?.source || "bluebook", notes: m?.notes || "" }; }} aria-label="Checkpoint test" />
      <${Input} type="number" min="200" max="800" placeholder="R&W (200–800)" value=${form.value.rwScore} onInput=${(e: any) => (form.value = { ...form.value, rwScore: e.target.value })} aria-label="R&W score" />
      <${Input} type="number" min="200" max="800" placeholder="Math (200–800)" value=${form.value.mathScore} onInput=${(e: any) => (form.value = { ...form.value, mathScore: e.target.value })} aria-label="Math score" />
      <${Select} options=${sources.map((x: any) => ({ value: x.id, label: x.label }))} value=${form.value.source} onChange=${(e: any) => (form.value = { ...form.value, source: e.target.value })} aria-label="Score source" />
      <${Input} placeholder="Notes (optional)" value=${form.value.notes} onInput=${(e: any) => (form.value = { ...form.value, notes: e.target.value })} aria-label="Score notes" />
      <${Button} variant="primary" icon="check" loading=${mockBusy.value} disabled=${!filled} onClick=${save}>${selected?.total_score ? "Replace score" : "Record score"}</${Button}>
    </div>
  <//>`;
}

export function MocksPage() {
  const s = cachedSignal("analytics-mocks", async (sg: any) => {
    const [mocks, ielts] = await Promise.all([apiGet("/api/analytics/mocks"), apiGet("/api/ielts/progress")]);
    sg.value = { loading: false, data: { mocks, ielts } };
  });
  if (s.value.loading) return Skeleton({ lines: 6 });
  const mocks = s.value.data.mocks.mocks;
  const sources = s.value.data.mocks.sources || [];
  const ielts = s.value.data.ielts;
  const sourceLabel = (idv: string) => (sources.find((x: any) => x.id === idv)?.label as string) || idv || "—";
  return html`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Mocks & assessments</span></nav>
    <div class="page-head"><div><span class="kicker">Official checkpoints</span><h1 style=${"font-size:24px"}>Mock results</h1></div></div>
    <${MockScoreForm} mocks=${mocks} sources=${sources} />
    <${Card}><div class="spread"><div><span class="kicker">SAT scale</span><h3>Bluebook practice tests</h3></div><${Badge} variant="accent">Sections 200–800</${Badge}></div>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Test</th><th>Planned day</th><th>R&W</th><th>Math</th><th>Total</th><th>Source</th><th>Submitted</th></tr></thead><tbody>
        ${mocks.map((m: any) => html`<tr><td>${m.id === 1 ? "Bluebook 1" : "Bluebook 2"}</td><td>Day ${m.planned_day} (${fmtDate(m.test_date)})</td>
          <td class="num">${nz(m.rw_score, "—")}</td><td class="num">${nz(m.math_score, "—")}</td><td class="num">${nz(m.total_score, "—")}</td>
          <td class="xs">${m.total_score ? sourceLabel(m.source) : "—"}</td><td class="xs">${m.submitted_at ? fmtDate(m.submitted_at) : "—"}</td></tr>`)}
      </tbody></table></div>
    <//>
    <${Card}><div class="spread"><div><span class="kicker">IELTS scale</span><h3>Assessment bands</h3></div><${Badge} variant="accent">0–9 half bands</${Badge}></div>
      ${ielts.n === 0 ? EmptyState({ title: "No IELTS assessments yet", action: Button({ children: "Open assessments", onClick: () => navigate("/ielts/assessments") }) }) : html`<div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${Object.entries(ielts.series).filter(([, v]: any) => v.length).map(([component, v]: any) => html`<div class="spread"><span class="small">${component}</span><span class="num"><b>${v[v.length - 1].band}</b> <span class="xs muted">· ${v.length} assessments</span></span></div>`)}
        <${Button} size="sm" onClick=${() => navigate("/ielts/progress")}>Open band history<//>
      </div>`}
    <//>
  </div>`;
}

const hQuery = signal({ topic: "", mode: "", outcome: "", page: 1, pageSize: 25 });
export function HistoryPage() {
  const hKey = () => `history:${hQuery.value.mode}:${hQuery.value.outcome}:${hQuery.value.page}:${hQuery.value.pageSize}`;
  const state = cachedSignal(hKey(), async (sg: any) => {
    const params = new URLSearchParams();
    if (hQuery.value.mode) params.set("mode", hQuery.value.mode);
    if (hQuery.value.outcome) params.set("outcome", hQuery.value.outcome);
    params.set("page", String(hQuery.value.page));
    params.set("pageSize", String(hQuery.value.pageSize));
    sg.value = { loading: false, data: await apiGet("/api/analytics/history?" + params) };
  });
  const load = () => refreshKey(hKey());
  if (state.value.loading) return Skeleton({ lines: 6 });
  const d = state.value.data;
  const csv = () => {
    const rows = [["id", "date", "question", "topic", "mode", "selected", "correct", "seconds", "confidence"]].concat(
      d.items.map((r: any) => [r.id, r.createdAt, r.stem.replace(/"/g, "'").slice(0, 80), r.topicTitle, r.mode, r.selectedAnswer, r.correct ? 1 : 0, r.seconds, r.confidence || ""]));
    download("rainforce-attempt-history.csv", rows.map((r) => r.map((c: any) => `"${c}"`).join(",")).join("\n"), "text/csv");
    toast("CSV downloaded");
  };
  return html`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/analytics">Analytics</a><span class="sep">/</span><span>Attempt history</span></nav>
    <div class="page-head"><div><span class="kicker">Append-only log</span><h1 style=${"font-size:24px"}>Attempt history</h1></div>
      <div class="actions"><${Button} icon="download" onClick=${csv}>Export CSV (page)<//></div></div>
    <div class="row" style=${"gap:12px"}>
      <${Select} options=${[{ value: "", label: "Any mode" }, { value: "learning", label: "Learning" }, { value: "exam", label: "Exam" }]} value=${hQuery.value.mode}
        onChange=${(e: any) => { hQuery.value = { ...hQuery.value, mode: e.target.value, page: 1 }; load(); }} aria-label="Mode filter" />
      <${Select} options=${[{ value: "", label: "Any outcome" }, { value: "correct", label: "Correct" }, { value: "wrong", label: "Wrong" }]} value=${hQuery.value.outcome}
        onChange=${(e: any) => { hQuery.value = { ...hQuery.value, outcome: e.target.value, page: 1 }; load(); }} aria-label="Outcome filter" />
    </div>
    ${d.total === 0 ? EmptyState({ title: "No attempts match" }) : html`
    <${Table} columns=${[
      { key: "createdAt", title: "Date", render: (r: any) => fmtDate(r.createdAt) },
      { key: "stem", title: "Question", render: (r: any) => html`<span class="small">${r.stem.slice(0, 70)}…</span>` },
      { key: "topicTitle", title: "Topic" },
      { key: "mode", title: "Mode", render: (r: any) => Badge({ children: r.mode }) },
      { key: "correct", title: "Result", render: (r: any) => Badge({ variant: r.correct ? "success" : "danger", children: r.correct ? "correct" : "wrong" }) },
      { key: "confidence", title: "Confidence" },
      { key: "seconds", title: "Time", render: (r: any) => html`<span class="num xs">${r.seconds}s</span>` },
    ]} rows=${d.items} rowKey="id" />
    <${Pagination} page=${d.page} pages=${d.pages} total=${d.total} onPage=${(p: number) => { hQuery.value = { ...hQuery.value, page: p }; load(); }} />`}
  </div>`;
}
