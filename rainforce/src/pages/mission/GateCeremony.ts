// Gate ceremony (ULT-016, NL4): check-point score entry front door, band
// decision from policy bands, contingency preview + apply + re-derivation.
// gate_runs is immutable — a re-score is a new record, never a mutation.
import { html } from "htm/preact";
import { useSignal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Badge, Button, EmptyState, StatCard, toast } from "../../ui/index.ts";
import { apiGet, apiPost } from "../../api/client.ts";
import { cachedSignal, fmtDate, refreshKey } from "../../lib/hooks.ts";

type GateDayProps = { day: string | number };

export function GateCeremonyPage({ day }: GateDayProps) {
  const applyOpen = useSignal(false);
  const applyContingencyId = useSignal("");
  const d = Number(day);
  const s = cachedSignal(`gate-ceremony-${d}`, async (sg: any) => {
    sg.value = { loading: false, data: await apiGet(`/api/gates/${d}`), error: null };
  });
  if (s.value.loading) return html`<div class="stack"><${EmptyState} icon="spin" title="Loading gate ceremony…" /></div>`;
  if (s.value.error) return html`<div class="stack"><${EmptyState} icon="alertCircle" title="Gate ceremony unavailable" body=${s.value.error} /></div>`;
  const c = s.value.data || {};
  const run = c.gateRun;

  const applyContingency = async () => {
    const id = String(applyContingencyId.value);
    if (!id) return;
    try {
      await apiPost(`/api/gates/${d}/apply`, { contingencyId: id });
      applyOpen.value = false;
      toast("Contingency applied — the day's plan is re-derived.");
      refreshKey(`gate-ceremony-${d}`);
      navigate("/mission");
    } catch (e: any) { toast(e.message || "Contingency could not be applied.", "err"); }
  };

  const pass = Boolean(c.passed);
  const band = c.band || "—";
  const contingency = c.contingency || "—";
  const hasScore = Boolean(run);

  const headerKick = hasScore ? "Gate score · " + fmtDate(run.created_at) : "No score recorded yet";
  const headerTitle = hasScore ? "Band decision" : "Record the gate score";

  const noScoreBody = !hasScore ? html`<p class="small muted">This checkpoint has no gate score on file. Record it through the Mocks / score-entry surface (source-labeled), then return here for the band decision and contingency.</p>
    <div class="row" style=${"gap:8px"}>
      ${Button({ variant: "primary", onClick: () => navigate("/analytics/mocks"), children: "Record score in Mocks" })}
      ${Button({ onClick: () => navigate("/mission"), children: "Back to Mission Control" })}
    </div>` : null;

  const actionsHtml = c.actions && c.actions.length ? html`<ul class="xs muted" style=${"margin:6px 0 0 18px"}>${c.actions.map((a: string) => html`<li>${a}</li>`)}</ul>` : html`<p class="xs muted">No contingency actions defined for this band.</p>`;

  return html`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/mission">Mission Control</a><span class="sep">/</span><span>Gate · Day ${d}</span></nav>
    <div class="page-head"><div><span class="kicker">Gate ceremony</span><h1 style=${"font-size:24px"}>Day ${d} checkpoint</h1></div></div>

    <div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">${headerKick}</span><h3>${headerTitle}</h3></div></div>
      ${noScoreBody}
      ${hasScore ? html`
        <div class="grid-3" style=${"margin-top:10px"}>
          <${StatCard} label="Total" value=${run.total_score} icon="target" /><${StatCard} label="R&W" value=${run.rw_score} icon="target" /><${StatCard} label="Math" value=${run.math_score} icon="target" /><${StatCard} label="Source" value=${run.source || "—"} icon="info" />
        </div>
        <div class="row" style=${"gap:10px;align-items:center;margin-top:12px"}>
          ${Badge({ variant: pass ? "success" : "danger", children: pass ? "Passed · " + band : "Below band · " + band })}
          <span class="xs muted">Band thresholds come from policy data (gate_band), not code.</span>
        </div>
        <div class="stack" style=${"margin-top:12px"}>
          <span class="kicker">Contingency: ${contingency}</span>
          ${actionsHtml}
        </div>
        <div class="actions" style=${"margin-top:14px"}>
          ${Button({ variant: "primary", icon: "refresh", onClick: () => { applyContingencyId.value = contingency; applyOpen.value = true; }, children: "Apply contingency" })}
          ${Button({ onClick: () => navigate("/mission"), children: "Back to Mission Control" })}
        </div>` : null}
    </div>

    ${applyOpen.value ? html`<div class="overlay-scrim" role="presentation" onClick=${() => (applyOpen.value = false)}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Apply contingency" style=${"width:min(520px,92vw)"}>
      <div class="drawer-head"><h3>Apply contingency</h3><button class="icon-btn" aria-label="Close" onClick=${() => (applyOpen.value = false)}>${String.fromCharCode(215)}</button></div>
      <div class="drawer-body stack" style=${"gap:10px"}>
        <div class="field"><label>Contingency to apply</label><span class="help">Applying re-derives today's plan under this contingency (load curve, protected core). The gate record itself stays immutable.</span><input class="input" value=${applyContingencyId.value} onInput=${(e: any) => applyContingencyId.value = e.target.value} /></div>
      </div>
      <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
        <button class="btn btn-subtle" onClick=${() => (applyOpen.value = false)}>Cancel</button>
        <button class="btn btn-primary" onClick=${applyContingency} disabled=${!applyContingencyId.value}>Apply</button>
      </div>
    </aside>` : null}
  </div>`;
}
