// Ledger (/ledger, ULT-018 / NL5): the trading-desk surface. Today's mark
// (MarkGauge), the baseline-anchored trajectory vs goal (projected-labeled),
// the risk-off board (policy triggers, evidence-evaluated), and the mark
// history. Every figure carries its n (invariant I-8).
import { html } from "htm/preact";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Icon, MarkGauge, ChartLine, Skeleton, EmptyState } from "../../ui/index.ts";
import { dataSignal, refreshKey, fmtDate } from "../../lib/hooks.ts";
import { boot } from "../../state/store.ts";

const dayDate = (day: number) => {
  const start = String(boot.value?.campaignStart || "2026-12-19");
  const d = new Date(`${start}T00:00:00Z`);
  return new Date(d.getTime() + (day - 1) * 86400000).toISOString().slice(0, 10);
};

export function LedgerPage() {
  const s = dataSignal("/api/ledger");
  if (s.value.loading) return Skeleton({ lines: 8 });
  if (s.value.error) return EmptyState({ title: "Ledger unavailable", body: s.value.error, action: Button({ children: "Retry", onClick: () => refreshKey("api:/api/ledger") }) });
  const d = s.value.data || {};
  const mark = d.mark || {};
  const traj = d.trajectory || {};
  const risk = d.riskOff || { anyFired: false, triggers: [] };
  const queue = d.queue || { openTribunal: 0, dueTopics: 0, vocabDue: 0 };
  const proj = traj.projection || null;
  const points = traj.points || [];
  const history = d.history || [];

  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Ledger · day ${d.day} of 19</span><h1 style=${"font-size:24px"}>Daily mark & trajectory</h1>
        <p class="muted small" style=${"max-width:640px"}>The mark is computed from recorded evidence, never self-declared. Trajectory is baseline-anchored and labeled projected; risk-off triggers are policy data evaluated against the evidence.</p></div>
      <div class="actions"><${Button} icon="chart" onClick=${() => navigate("/verdict")}>Verdict<//></div>
    </div>

    <div class="grid-2" style=${"align-items:start"}>
      <${Card}><span class="kicker">Today's mark · ${fmtDate(dayDate(d.day))}</span><h3>Day ${d.day}</h3>
        <${MarkGauge} mark=${mark} />
      <//>
      <${Card}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored, projected-labeled</h3>
        ${points.length ? html`
          ${ChartLine({ series: [points.map((p: any) => p.total)], labels: points.map((p: any) => "d" + p.day), yMax: traj.target || undefined })}
          <div class="xs muted" style=${"margin-top:6px"}>${points.map((p: any) => `${p.kind} d${p.day}: ${p.total}${p.source ? " (" + p.source + ")" : ""}`).join(" · ")} — each point is one measurement (n=1)</div>`
        : html`<div class="banner info">${Icon({ name: "info", size: 16 })} No recorded measurements yet — the trajectory starts at the baseline or the first gate.</div>`}
        <div class="stack" style=${"margin-top:12px;gap:6px"}>
          <div class="spread"><span class="small">Target</span><b class="num">${traj.target || "—"}</b></div>
          <div class="spread"><span class="small">Acceptable</span><b class="num">${traj.acceptable || "—"}</b></div>
          <div class="spread"><span class="small">Projection (n=${proj?.n ?? 0})</span>
            <b class="num">${proj ? proj.projected : "—"}</b></div>
          ${proj ? html`<div class="xs muted">${proj.label}${proj.band ? " ±" + proj.band : ""}</div>` : null}
          ${traj.gap !== null && traj.gap !== undefined ? html`<div class="spread"><span class="small">Gap to target</span><b class="num">${traj.gap > 0 ? "+" : ""}${traj.gap}</b></div>` : null}
          ${traj.requiredPerDay !== null && traj.requiredPerDay !== undefined ? html`<div class="spread"><span class="small">Required gain/day (remaining days)</span><b class="num">${traj.requiredPerDay}</b></div>` : null}
          ${traj.onPace !== null && traj.onPace !== undefined ? html`<div class="row" style=${"margin-top:6px"}>${traj.onPace ? Badge({ variant: "success", children: "on pace" }) : Badge({ variant: "warning", children: "behind pace" })}</div>` : null}
        </div>
      <//>
    </div>

    <${Card}><span class="kicker">Risk-off board</span><h3>${risk.anyFired ? "A trigger has fired — recovery responses are listed" : "No triggers fired"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:8px"}>
        ${(risk.triggers || []).map((t: any) => html`<div class="task-row" key=${t.id}>
          <div style=${"flex:1"}>
            <div class="task-title">${t.label} ${t.fired ? Badge({ variant: "warning", children: "fired" }) : Badge({ children: "ok" })}</div>
            <div class="xs muted">${t.detail}</div>
            <div class="xs muted">threshold: ${t.threshold} · response: ${t.response}${t.loadCurve ? " (" + t.loadCurve + ")" : ""} · n=${t.n}</div>
          </div>
        </div>`)}
      </div>
      ${risk.anyFired ? html`<p class="small" style=${"margin-top:8px"}>A fired trigger is a decision point, not a failure: the recovery response (andon, reduced load, or extended session) is the plan working.</p>` : null}
    <//>

    <${Card}><span class="kicker">Queue health</span><h3>Due work (with n)</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Open deviations</span><div class="small">${queue.openTribunal ?? 0}</div></div>
        <div><span class="kicker">Due topic reviews</span><div class="small">${queue.dueTopics ?? 0}</div></div>
        <div><span class="kicker">Due vocabulary</span><div class="small">${queue.vocabDue ?? 0}</div></div>
      </div>
    <//>

    ${history.length ? html`<${Card}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Date</th><th>Minutes (actual/planned)</th><th>Hard</th><th>Accuracy (n)</th><th>Sleep</th></tr></thead>
        <tbody>${history.map((h: any) => html`<tr key=${h.day}>
          <td class="num">${h.day}</td><td>${fmtDate(dayDate(h.day))}</td>
          <td class="num">${h.minutesActual ?? 0}/${h.minutesPlanned ?? "—"}</td>
          <td class="num">${h.items?.hard ?? 0}</td>
          <td class="num">${h.items?.accuracy !== null && h.items?.accuracy !== undefined ? h.items.accuracy + "% (n=" + h.items.answers + ")" : "—"}</td>
          <td class="num">${h.vocabulary?.sleepHours ?? "—"}</td>
        </tr>`)}</tbody></table></div>
    <//>` : html`<${Card}><span class="kicker">Mark history</span><h3>Every recorded day</h3>
      <p class="small muted">No days have recorded evidence yet. The history fills as the evidence stream grows.</p><//>`}
  </div>`;
}