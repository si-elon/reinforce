// Mission Control — the primary surface and single entry to today's fixed work.
import { html } from "htm/preact";
import { navigate } from "../../router.ts";
import { Badge, Progress, EmptyState, toast } from "../../ui/index.ts";
import { dataSignal, minutes, fmtDate, dayPhase, refreshKey } from "../../lib/hooks.ts";
import { apiPost } from "../../api/client.ts";
import { MissionCard } from "./MissionCard.ts";
import { loadBootstrap } from "../../state/store.ts";

export function MissionControlPage() {
  const mission = dataSignal("/api/mission");

  const m = mission.value;
  if (m.loading) return html`<div class="stack"><${EmptyState} icon="spin" title="Loading Mission Control…" /></div>`;
  if (m.error) return html`<div class="stack"><${EmptyState} icon="alertCircle" title="Mission Control unavailable" body=${m.error} /></div>`;

  const data = m.data || {};
  const na = data.nextAction;
  const progress = data.dayProgress || {};

  const day = na ? Number(na.day) : 1;
  const start = new Date(`${m.campaignStart || "2026-12-19"}T00:00:00Z`);
  const date = new Date(start.getTime() + (day - 1) * 86400000).toISOString().slice(0, 10);

  const startBlock = async (action: any) => {
    try {
      await apiPost("/api/blocks/start", { blockId: action.blockId });
    } catch (e: any) {
      if (e.status !== 409) { toast(e.message || "Could not start block.", "err"); return; }
      // 409 = already active: resume it.
    }
    navigate(action.route || "/plan");
  };

  const closeBlock = async (action: any) => {
    const blockId = data.activeBlockId;
    if (!blockId) return;
    try {
      await apiPost(`/api/blocks/${encodeURIComponent(blockId)}/close`, { status: "completed", successCriteria: action?.successCriteria || [] });
      refreshKey("api:/api/mission");
      refreshKey("api:/api/plan");
      await loadBootstrap();
      toast("Block closed — minutes and progress recorded.");
    } catch (e: any) { toast(e.message || "Could not close block.", "err"); }
  };

  const abortBlock = async (action: any) => {
    const blockId = data.activeBlockId;
    if (!blockId) return;
    try {
      await apiPost(`/api/blocks/${encodeURIComponent(blockId)}/abort`, { reason: "Stopped by learner." });
      refreshKey("api:/api/mission");
      toast("Block aborted.");
    } catch (e: any) { toast(e.message || "Could not abort block.", "err"); }
  };

  return html`<div class="mission-surface" role="main" aria-label="Mission Control">
    <div class="mission-day-header">
      <div>
        <span class="kicker">Mission Control · Day ${day} of 19</span>
        <div class="day-number">${dayPhase(day)} · ${fmtDate(date)}</div>
      </div>
      <div class="row" style=${"gap:6px"}>
        ${progress.capacityMinutes ? html`<${Badge}>${Math.round((progress.minutesSpent || 0) / progress.capacityMinutes * 100)}% of ${minutes(progress.capacityMinutes)}</${Badge}>` : null}
      </div>
    </div>

    ${na ? html`<${MissionCard} nextAction=${na} onStart=${startBlock} onClose=${closeBlock} onAbort=${abortBlock} active=${Boolean(data.activeBlockId)} />` : html`<${EmptyState} icon="check" title="Day complete" body="All scheduled blocks are closed. Rest is part of the plan." />`}

    <div class="row" style=${"gap:10px;align-items:center"}>
      <div class="day-progress" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Day progress</span><span class="xs muted">${Number(progress.closed || 0)}/${Number(progress.admitted || 0)} blocks · ${minutes(Number(progress.minutesSpent || 0))} spent</span></div>
        <${Progress} value=${progress.admitted ? Math.round((progress.closed || 0) / progress.admitted * 100) : 0} max=${100}
          variant=${progress.admitted && progress.closed >= progress.admitted ? "success" : ""} />
      </div>
      <div class="mark-strip" style=${"flex:1;min-width:0"}>
        <div class="day-progress-head"><span class="kicker">Study record</span></div>
        <button class="btn btn-sm btn-subtle" onClick=${() => navigate("/ledger")}>Open the ledger →</button>
      </div>
    </div>
  </div>`;
}
