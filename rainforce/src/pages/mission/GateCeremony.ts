// Checkpoint score and band context. Results are evidence; they never alter
// the fixed campaign sequence.
import { html } from "htm/preact";
import { navigate } from "../../router.ts";
import { Badge, Button, EmptyState, StatCard } from "../../ui/index.ts";
import { apiGet } from "../../api/client.ts";
import { cachedSignal, fmtDate } from "../../lib/hooks.ts";

type GateDayProps = { day: string | number };

export function GateCeremonyPage({ day }: GateDayProps) {
  const d = Number(day);
  const s = cachedSignal(`gate-ceremony-${d}`, async (sg: any) => {
    sg.value = { loading: false, data: await apiGet(`/api/gates/${d}`), error: null };
  });
  if (s.value.loading) return html`<div class="stack"><${EmptyState} icon="spin" title="Loading gate ceremony…" /></div>`;
  if (s.value.error) return html`<div class="stack"><${EmptyState} icon="alertCircle" title="Gate ceremony unavailable" body=${s.value.error} /></div>`;
  const c = s.value.data || {};
  const run = c.gateRun;

  const pass = Boolean(c.passed);
  const band = c.band || "—";
  const hasScore = Boolean(run);

  const headerKick = hasScore ? "Checkpoint score · " + fmtDate(run.created_at) : "No score recorded yet";
  const headerTitle = hasScore ? "Outcome context" : "Record checkpoint evidence";

  const noScoreBody = !hasScore ? html`<p class="small muted">A score is optional progress evidence. Recording it does not block or rearrange today's scheduled work.</p>
    <div class="row" style=${"gap:8px"}>
      ${Button({ variant: "primary", onClick: () => navigate("/analytics/mocks"), children: "Record score in Mocks" })}
      ${Button({ onClick: () => navigate("/mission"), children: "Back to Mission Control" })}
    </div>` : null;

  return html`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${d}</span></nav>
    <div class="page-head"><div><span class="kicker">Checkpoint</span><h1 style=${"font-size:24px"}>Day ${d} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${headerKick}</span><h3>${headerTitle}</h3></div></div>
      ${noScoreBody}
      ${hasScore ? html`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${StatCard} label="Total" value=${run.total_score} icon="target" /><${StatCard} label="R&W" value=${run.rw_score} icon="target" /><${StatCard} label="Math" value=${run.math_score} icon="target" /><${StatCard} label="Source" value=${run.source || "—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${Badge({ variant: pass ? "success" : "danger", children: pass ? "Passed · " + band : "Below band · " + band })}
          <span class="xs muted">Band thresholds come from the versioned policy pack.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <p class="small muted">This result is recorded for progress review. The campaign dates, daily blocks, quotas, and checkpoints remain fixed.</p>
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${Button({ onClick: () => navigate("/mission"), children: "Back to Mission Control" })}
        </div>` : null}
    </div>
  </div>`;
}
