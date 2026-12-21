// Verdict (/verdict, ULT-019 / NL7): the campaign's whole story in one page —
// baseline → gates → trajectory → clear-rate → capacity → IELTS coverage →
// honest projection → cycle decision. Immutable records: producing a verdict
// stores a frozen receipt; the page exports it as JSON or print.
import { html } from "htm/preact";
import { signal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Icon, ChartLine, Progress, Skeleton, EmptyState } from "../../ui/index.ts";
import { apiGet, apiPost, download } from "../../api/client.ts";
import { toast } from "../../ui/index.ts";
import { fmtDate } from "../../lib/hooks.ts";

const DECISION_VARIANT: Record<string, "success" | "accent" | "warning" | "danger"> = {
  "carry-forward": "success", rest: "accent", "re-plan": "warning", insufficient: "danger",
};

const producing = signal(false);
// Module-level state + a guarded loader: the fetch is kicked off once per
// page mount (never during every render — a signal write in the render body
// would re-render itself in a loop), and manual refresh/produce re-run it.
const vState = signal<any>({ loading: true, data: null, error: null });
let vLoaded = false;
const loadVerdict = async () => {
  vState.value = { loading: true, data: null, error: null };
  try {
    const data = await apiGet("/api/verdict");
    vState.value = { loading: false, data, error: null };
  } catch (e: any) {
    if (e?.status === 404) vState.value = { loading: false, data: null, error: "none" };
    else vState.value = { loading: false, data: null, error: e?.message || "Failed to load" };
  }
};

export function VerdictPage() {
  const s = vState;
  if (!vLoaded) { vLoaded = true; void loadVerdict(); }
  const produce = async (manual: boolean) => {
    producing.value = true;
    try {
      await apiPost("/api/verdict", manual ? { manual: true } : {});
      toast(manual ? "Early (manual) verdict recorded" : "Verdict recorded");
      await loadVerdict();
    } catch (e: any) {
      if (e?.status === 409) {
        toast(e.message || "The verdict closes the campaign — use the manual option to produce it early.", "err");
      }
    } finally {
      producing.value = false;
    }
  };
  if (s.value.loading) return Skeleton({ lines: 8 });
  if (s.value.error && s.value.error !== "none") return EmptyState({ title: "Verdict unavailable", body: s.value.error, action: Button({ children: "Retry", onClick: () => { void loadVerdict(); } }) });
  if (!s.value.data) {
    return html`<div class="stack" style=${"gap:24px"}>
      <div class="page-head"><div><span class="kicker">Verdict · NL7</span><h1 style=${"font-size:24px"}>Campaign verdict</h1>
        <p class="muted small" style=${"max-width:640px"}>The verdict assembles from evidence only: baseline → gates → trajectory → clear-rate → capacity → IELTS coverage → honest projection → cycle decision. It is immutable once produced.</p></div></div>
      <${Card}><span class="kicker">Not yet produced</span><h3>Close the campaign with a verdict</h3>
        <p class="small muted">The verdict is normally produced on the final campaign day. Producing it early is a manual decision — an early verdict is recorded and labeled as such.</p>
        <div class="row" style=${"margin-top:10px;gap:10px"}>
          <${Button} variant="primary" icon="chart" loading=${producing.value} onClick=${() => produce(false)}>Produce verdict now<//>
          <${Button} icon="clock" loading=${producing.value} onClick=${() => produce(true)}>Produce early (manual)<//>
          <${Button} icon="book" onClick=${() => navigate("/ledger")}>Open the ledger<//>
        </div>
      <//>
    </div>`;
  }
  const v = s.value.data.verdict;
  const p = v.payload;
  const exportJson = () => download(`rainforce-verdict-day${p.day}.json`, JSON.stringify({ id: v.id, createdAt: v.createdAt, ...p }, null, 2));
  const gates = p.gates?.runs || [];
  const traj = p.trajectory || {};
  const proj = traj.projection || null;
  const cap = p.capacity || {};
  const ielts = p.ielts || {};
  const clear = p.clearRate || {};
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Verdict · day ${p.day} · recorded ${fmtDate(String(v.createdAt))}${v.manual ? " · manual" : ""}</span><h1 style=${"font-size:24px"}>Campaign verdict${v.manual ? " (early, manual)" : ""}</h1>
        <p class="muted small" style=${"max-width:640px"}>Immutable record ${v.id}. Every figure below is computed from recorded evidence; projections are labeled as projections.</p></div>
      <div class="actions">
        <${Button} icon="download" onClick=${exportJson}>Export JSON<//>
        <${Button} icon="book" onClick=${() => window.print()}>Print<//>
      </div>
    </div>

    <div class="grid-3">
      <${Card}><span class="kicker">Cycle decision</span>
        <h3>${Badge({ variant: DECISION_VARIANT[p.decision?.outcome] || "", children: p.decision?.outcome || "—" })}</h3>
        <p class="small">${p.decision?.rationale || ""}</p>
      <//>
      <${Card}><span class="kicker">Projection (n=${proj?.n ?? 0})</span>
        <b class="num" style=${"font-size:24px"}>${proj ? proj.projected : "—"}</b>
        ${proj ? html`<div class="xs muted">${proj.label}${proj.band ? " ±" + proj.band : ""}</div>` : null}
      <//>
      <${Card}><span class="kicker">Baseline</span>
        ${p.baseline ? html`<b class="num" style=${"font-size:24px"}>${p.baseline.total}</b>
          <div class="xs muted">${p.baseline.rw}R + ${p.baseline.math}M · ${p.baseline.source || "unlabeled"} · ${p.baseline.at || "date unknown"}</div>`
        : html`<${Badge} variant="warning">no baseline recorded<//>`}
      <//>
    </div>

    <${Card}><span class="kicker">Trajectory vs goal</span><h3>Baseline-anchored; each point is one measurement</h3>
      ${traj.points?.length ? html`
        ${ChartLine({ series: [traj.points.map((x: any) => x.total)], labels: traj.points.map((x: any) => "d" + x.day), yMax: p.campaign?.targetTotal || undefined })}
        <div class="xs muted" style=${"margin-top:6px"}>${traj.points.map((x: any) => `${x.kind} d${x.day}: ${x.total}${x.source ? " (" + x.source + ")" : ""}`).join(" · ")}</div>`
      : html`<div class="banner info">${Icon({ name: "info", size: 16 })} No recorded measurements — the trajectory is unanchored.</div>`}
      <div class="row" style=${"gap:16px;margin-top:10px;flex-wrap:wrap"}>
        <div><span class="kicker">Target</span><div class="small">${p.campaign?.targetTotal ?? "—"}</div></div>
        <div><span class="kicker">Acceptable</span><div class="small">${p.campaign?.acceptableTotal ?? "—"}</div></div>
        <div><span class="kicker">Gap</span><div class="small">${traj.gap !== null && traj.gap !== undefined ? traj.gap : "—"}</div></div>
        <div><span class="kicker">On pace</span><div class="small">${traj.onPace === null || traj.onPace === undefined ? "—" : traj.onPace ? "yes" : "no"}</div></div>
        <div><span class="kicker">Required/day</span><div class="small">${traj.requiredPerDay ?? "—"}</div></div>
      </div>
    <//>

    <${Card}><span class="kicker">Checkpoints (n=${gates.length})</span><h3>Recorded checkpoint evidence</h3>
      <p class="xs muted">Scores and bands inform progress review only; the fixed campaign does not change.</p>
      ${gates.length === 0 ? html`<p class="small muted">No gate scores were recorded — every figure below is uncalibrated.</p>` : html`
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>Day</th><th>Kind</th><th>Total</th><th>R+W</th><th>Math</th><th>Band</th><th>Source</th></tr></thead>
        <tbody>${gates.map((g: any) => html`<tr key=${g.day + ":" + g.recordedAt}>
          <td class="num">${g.day}</td><td>${g.kind}</td><td class="num">${g.total ?? "—"}</td><td class="num">${g.rw ?? "—"}</td><td class="num">${g.math ?? "—"}</td>
          <td>${g.band ? Badge({ children: g.band }) : "—"}</td><td>${g.source || "—"}</td>
        </tr>`)}</tbody></table></div>`}
    <//>

    <div class="grid-2" style=${"align-items:start"}>
      <${Card}><span class="kicker">Deviation clear-rate</span><h3>Exit-rule closures</h3>
        <div class="spread"><b class="num">${clear.rate !== null && clear.rate !== undefined ? clear.rate + "%" : "—"}</b><span class="small muted">${clear.closed ?? 0} closed of ${clear.opened ?? 0} opened</span></div>
        ${clear.opened ? html`<${Progress} value=${clear.rate ?? 0} max=${100} variant=${(clear.rate ?? 0) >= 60 ? "success" : ""} />` : null}
        <p class="xs muted" style=${"margin-top:6px"}>${clear.note || ""}</p>
      <//>
      <${Card}><span class="kicker">Capacity reality</span><h3>Planned vs measured minutes</h3>
        <div class="spread"><b class="num">${cap.actualMinutes ?? 0} / ${cap.plannedMinutes ?? 0}</b><span class="small muted">${cap.completionRatio !== null && cap.completionRatio !== undefined ? cap.completionRatio + "%" : "—"}</span></div>
        <${Progress} value=${cap.completionRatio ?? 0} max=${100} variant=${(cap.completionRatio ?? 0) >= 80 ? "success" : "warning"} />
        <p class="xs muted" style=${"margin-top:6px"}>${cap.note || ""}</p>
      <//>
    </div>

    <${Card}><span class="kicker">IELTS byproduct coverage</span><h3>Fixed missions + scored assessments</h3>
      <div class="row" style=${"gap:16px;margin-top:8px;flex-wrap:wrap"}>
        <div><span class="kicker">Missions done</span><div class="small">${ielts.missionsDone ?? 0} / ${ielts.missionsTotal ?? 0}</div></div>
        <div><span class="kicker">Assessments</span><div class="small">${ielts.assessmentsTotal ?? 0}</div></div>
        <div><span class="kicker">Full mocks</span><div class="small">${ielts.fullMocks ?? 0} complete${ielts.partialFullMocks ? " · " + ielts.partialFullMocks + " incomplete" : ""}</div></div>
      </div>
      <p class="xs muted" style=${"margin-top:6px"}>${ielts.note || ""}</p>
    <//>

    <${Card}><span class="kicker">Honesty</span><h3>What this record does and does not claim</h3>
      <ul class="small muted" style=${"margin-top:8px"}>${(p.honesty || []).map((h: string) => html`<li key=${h}>${h}</li>`)}</ul>
    <//>
  </div>`;
}