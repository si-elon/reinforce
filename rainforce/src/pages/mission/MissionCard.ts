// MissionCard — the one next action (ULT-013).
// One card, one loudest action. States: ready / active / blocked(gate) / recovery / complete.
// All defer UI state is owned by the page; this card is pure presentational.
import { html } from "htm/preact";
import { Button, Badge } from "../../ui/index.ts";

export type MissionCardProps = {
  nextAction: any;
  onStart: (action: any) => void;
  onClose: (action: any) => void;
  onAbort: (action: any) => void;
  onDefer: (action: any, reason: string) => void;
  active: boolean;
  deferOpen: boolean;
  deferReason: string;
  onDeferToggle: () => void;
  onDeferChange: (value: string) => void;
  onDeferSubmit: () => void;
};

export function MissionCard({
  nextAction, onStart, onClose, onAbort, onDefer, active, deferOpen, deferReason, onDeferToggle, onDeferChange, onDeferSubmit,
}: MissionCardProps) {
  const na = nextAction;
  if (!na) return null;
  const blocked = Boolean(na.blocked);
  const recovering = na.priorityClass === "recovery";
  const complete = na.kind === "complete";
  const showStart = !blocked && !recovering && !complete && !active;
  const showResume = active && !complete;

  const openLabel = blocked ? "Open gate" : "Start block";
  const chip = blocked ? "Blocked" : recovering ? "Recovery mode" : complete ? "Day complete" : "Next action";
  const variant = blocked ? "warning" : recovering ? "accent" : complete ? "success" : "";

  return html`<div class=${["mission-card", blocked ? "blocked" : "", recovering ? "recovery" : "", complete ? "complete" : ""].join(" ")}>
    <div class="mission-card-head">
      <div><span class="kicker">${chip}</span></div>
      <${Badge} variant=${variant}>${na.priorityClass || na.kind}</${Badge}>
    </div>
    <div class="mission-card-body">
      <h2 class="mission-card-title">${na.title}</h2>
      <p class="mission-card-why">${na.why}</p>
      <div class="mission-card-meta">
        ${na.durationMin ? html`<${Badge}>${na.durationMin} min</${Badge}>` : null}
        ${na.quota?.items ? html`<${Badge}>${na.quota.items} items</${Badge}>` : null}
      </div>
      ${na.successCriteria?.length ? html`<div class="stack" style=${"gap:6px;margin-top:8px"}>
        <span class="xs" style=${"color:var(--muted)"}>Done when:</span>
        ${na.successCriteria.map((s: string) => html`<div class="row" style=${"gap:6px;align-items:flex-start"}><span style=${"color:var(--ink-2)"}>&#10003;</span><div style=${"flex:1;min-width:0"}>${s}</div></div>`)}
      </div>` : null}
    </div>
    <div class="mission-card-actions">
      ${showStart ? html`<${Button} variant="primary" icon="play" onClick=${() => onStart(na)}>${openLabel}</${Button}>` : null}
      ${showResume ? html`<${Button} variant="primary" icon="play" onClick=${() => onStart(na)}>Resume block</${Button}>` : null}
      ${active ? html`<${Button} variant="primary" icon="check" onClick=${() => onClose(na)}>Close block</${Button}>` : null}
      ${active ? html`<${Button} icon="stop" onClick=${() => onAbort(na)}>Abort</${Button}>` : null}
      ${!blocked && !recovering && !complete ? html`<${Button} icon="pause" onClick=${onDeferToggle}>Defer with reason</${Button}>` : null}
      ${na.fallback && blocked ? html`<${Button} size="sm" onClick=${() => onStart(na.fallback)}>${na.fallback.title}</${Button}>` : null}
    </div>
    ${na.fallback && blocked ? html`<div class="mission-card-fallback">Fallback: ${na.fallback.why}</div>` : null}
    ${deferOpen ? html`<div class="mission-card-body" style=${"padding-top:0"}>
      <label class="kicker" style=${"margin-bottom:6px;display:block"}>Reason for deferring</label>
      <textarea class="input" value=${deferReason} onInput=${(e: any) => onDeferChange(e.target.value)} rows="2" placeholder="Why are you deferring this block?"></textarea>
      <div class="row" style=${"gap:6px;margin-top:8px;justify-content:flex-end"}>
        <${Button} onClick=${onDeferToggle}>Cancel</${Button}>
        <${Button} variant="primary" disabled=${!deferReason.trim()} onClick=${onDeferSubmit}>Defer</${Button}>
      </div>
    </div>` : null}
  </div>`;
}
