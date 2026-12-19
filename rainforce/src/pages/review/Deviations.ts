// Deviation Review surface (ULT-015, NL3): the blameless correction queue.
//   - lists open deviations (cause + correction rule, rung, streak)
//   - re-quiz ladder: hard/equivalent re-quiz per deviation, exit rule closes
//   - DeviationForm: log a new deviation, cannot submit empty (poka-yoke)
import { html } from "htm/preact";
import { useSignal } from "@preact/signals";
import { Button, EmptyState, Table, toast } from "../../ui/index.ts";
import { apiGet, apiPost } from "../../api/client.ts";
import { cachedSignal, refreshKey } from "../../lib/hooks.ts";
import { markSaving, markSaved, markFailed } from "../../state/store.ts";

export function DeviationReviewPage() {
  const formOpen = useSignal(false);
  const formWhat = useSignal("");
  const formCause = useSignal("");
  const formRule = useSignal("");
  const formTopic = useSignal("");
  const formQ = useSignal("");
  const requizOpen = useSignal(null as any);
  const requizAnswer = useSignal("");
  const requizError = useSignal("");
  const s = cachedSignal("review-deviations", async (sg: any) => {
    sg.value = { loading: false, data: await apiGet("/api/review/deviations"), error: null };
  });
  if (s.value.loading) return html`<div class="stack"><${EmptyState} icon="spin" title="Loading deviation queue…" /></div>`;
  if (s.value.error) return html`<div class="stack"><${EmptyState} icon="alertCircle" title="Unable to load deviations" body=${s.value.error} /></div>`;
  const deviations = (s.value.data && s.value.data.deviations) || [];

  const load = () => refreshKey("review-deviations");

  const logDeviation = async () => {
    const what = String(formWhat.value).trim();
    const cause = String(formCause.value).trim();
    const rule = String(formRule.value).trim();
    if (!what || !cause || !rule) { toast("What happened, cause, and correction rule are all required.", "err"); return; }
    markSaving();
    try {
      await apiPost("/api/evidence", {
        kind: "deviation",
        payload: { whatHappened: what, cause, correctionRule: rule, topicId: formTopic.value || null, questionId: formQ.value || null },
      });
      markSaved();
      formOpen.value = false;
      formWhat.value = ""; formCause.value = ""; formRule.value = ""; formTopic.value = ""; formQ.value = "";
      toast("Deviation logged — it clears after the exit rule is met (2 clean / 2 rungs).");
      load();
    } catch { markFailed(); }
  };

  const openRequiz = (dev: any) => {
    requizAnswer.value = ""; requizError.value = "";
    requizOpen.value = dev;
    markSaving();
    apiGet(`/api/review/deviations/${dev.id}/requiz`).then((res: any) => {
      markSaved();
      if (res.question) requizOpen.value = { ...dev, question: res.question };
      else { toast("No re-quiz question available for this topic.", "err"); requizOpen.value = null; }
    }).catch(() => { markFailed(); toast("Re-quiz could not be loaded.", "err"); requizOpen.value = null; });
  };

  const submitRequiz = async () => {
    const dev = requizOpen.value; if (!dev || !dev.question) return;
    const selected = String(requizAnswer.value).trim();
    if (!selected) { toast("Select an answer before submitting.", "err"); return; }
    markSaving();
    try {
      const res: any = await apiPost(`/api/review/deviations/${dev.id}/answer`, {
        questionId: dev.question.id, selectedAnswer: selected,
      });
      markSaved();
      if (res.closed) { toast("Deviation closed — exit rule met (2 clean across 2 rungs)."); requizOpen.value = null; load(); }
      else { toast(`Re-quiz recorded (${res.lastResult}). Streak ${res.cleanStreak}/2, rung ${res.rung}.`); requizOpen.value = null; load(); }
    } catch (e: any) { markFailed(); requizError.value = e.message || "Re-quiz failed."; }
  };

  const table = deviations.length ? html`<${Table} columns=${[
    { key: "questionStem", title: "Item", render: (r: any) => html`<div><b>${(r.questionStem || r.topicTitle || "deviation").slice(0, 120)}</b><div class="xs muted">${r.questionDifficulty ? r.questionDifficulty + " · " : ""}${r.topicTitle || ""}</div></div>` },
    { key: "cause", title: "Cause", render: (r: any) => html`<span class="xs">${r.cause || "—"}</span>` },
    { key: "rule", title: "Correction rule", render: (r: any) => html`<span class="xs">${r.correctionRule || "—"}</span>` },
    { key: "rung", title: "Rung", render: (r: any) => html`<span class="num xs">${r.rung}</span>` },
    { key: "streak", title: "Clean streak", render: (r: any) => html`<span class="num xs">${r.cleanStreak} / 2</span>` },
    { key: "actions", title: "Next step", render: (r: any) => Button({ size: "sm", variant: "primary", onClick: () => openRequiz(r), children: r.cleanStreak >= 1 ? "Re-quiz (rung 2)" : "Re-quiz" }) },
  ]} rows=${deviations} rowKey="id" />` : null;

  return html`<div class="stack" style=${"gap:16px"}>
    <nav class="crumbs"><a href="/revision">Revision</a><span class="sep">/</span><span>Deviation Review</span></nav>
    <div class="page-head"><div><span class="kicker">Correction loop · blameless</span><h1 style=${"font-size:24px"}>Deviation Review</h1>
      <p class="small muted" style=${"max-width:720px"}>Wrong answers and guesses open a deviation here. Record cause + correction rule, then re-quiz on a hard item. Two clean solves across two rungs close it; a miss resets the streak.</p></div>
      <div class="actions">${Button({ variant: "primary", icon: "plus", onClick: () => (formOpen.value = true), children: "Log a deviation" })}</div></div>

    ${formOpen.value ? html`<div class="card card-pad" style=${"margin-top:8px"}>
      <div class="card-header"><div><span class="kicker">Log a deviation (blameless)</span><h3>What happened?</h3></div></div>
      <div class="stack" style=${"margin-top:10px;gap:10px"}>
        <div class="field"><label>What happened?</label><span class="help">Describe the outcome factually, without blame.</span><textarea class="textarea" value=${formWhat.value} onInput=${(e: any) => formWhat.value = e.target.value} rows=${2} /></div>
        <div class="field"><label>Cause</label><span class="help">What contributed to the mistake (e.g. time pressure, misread, rusty skill).</span><input class="input" value=${formCause.value} onInput=${(e: any) => formCause.value = e.target.value} /></div>
        <div class="field"><label>Correction rule</label><span class="help">One sentence you will apply next time.</span><input class="input" value=${formRule.value} onInput=${(e: any) => formRule.value = e.target.value} /></div>
        <div class="field"><label>Topic (optional)</label><input class="input" value=${formTopic.value} onInput=${(e: any) => formTopic.value = e.target.value} placeholder="e.g. linear-equations" /></div>
        <div class="field"><label>Question (optional)</label><input class="input" value=${formQ.value} onInput=${(e: any) => formQ.value = e.target.value} placeholder="question id" /></div>
      </div>
      <div class="row" style=${"margin-top:12px;gap:8px"}>
        ${Button({ onClick: () => (formOpen.value = false), children: "Cancel" })}
        ${Button({ variant: "primary", onClick: logDeviation, disabled: !(formWhat.value && formCause.value && formRule.value), children: "Log deviation" })}
      </div>
    </div>` : null}

    ${deviations.length === 0 ? EmptyState({ icon: "check", title: "Deviation queue is empty", body: "All corrections have met the exit rule. New wrong or guessed answers open deviations here." }) : table}
    ${requizOpen.value ? RequizDialog(requizOpen.value, requizAnswer, submitRequiz, () => (requizOpen.value = null), requizError.value) : null}
  </div>`;
}

function RequizDialog(dev: any, answer: any, onSubmit: () => void, onClose: () => void, error: string | null) {
  const q = dev.question;
  const pick = (i: number) => { answer.value = String(i); };
  const choiceButtons = q.choices?.length ? q.choices.map((c: string, i: number) => Button({
    size: "sm",
    variant: answer.value === String(i) ? "primary" : "subtle",
    onClick: () => pick(i),
    children: html`<b class="num">${String.fromCharCode(65 + i)}</b> <span>${c}</span>`,
  })) : null;
  return html`<div class="overlay-scrim" role="presentation" onClick=${onClose}></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="Re-quiz" style=${"width:min(560px,92vw)"}>
    <div class="drawer-head"><h3>Re-quiz · ${dev.topicTitle || dev.topicId}</h3><button class="icon-btn" aria-label="Close" onClick=${onClose}>${String.fromCharCode(215)}</button></div>
    <div class="drawer-body stack" style=${"gap:12px"}>
      <p class="small muted">Rung ${dev.rung} · clean streak ${dev.cleanStreak} / 2</p>
      <p>${q.stem}</p>
      ${choiceButtons ? html`<div class="stack" style=${"gap:8px"}>${choiceButtons}</div>` : html`<div class="field"><label>Your answer</label><input class="input" value=${answer.value} onInput=${(e: any) => answer.value = e.target.value} /></div>`}
      ${error ? html`<span class="error" role="alert">${error}</span>` : null}
    </div>
    <div class="drawer-foot row" style=${"justify-content:flex-end;gap:8px"}>
      <button class="btn btn-subtle" onClick=${onClose}>Cancel</button>
      <button class="btn btn-primary" onClick=${onSubmit} disabled=${!answer.value}>Submit</button>
    </div>
  </aside>`;
}
