// IELTS workspace: overview (boundary once), module pages, mission pages,
// assessments tracker (dialog CRUD), progress charts.
//
// ULT-020 (poka-yoke): missions are addressed by their server-minted content
// id (legacy day-XX links still resolve to that day's missions); the
// assessment form is component-complete — a full mock requires all five
// component bands before it can be saved, and editing an assessment always
// submits every component it holds, so unsent components are never lost.
import { html } from "htm/preact";
import { signal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Icon, Input, Select, Field, Dialog, Skeleton, EmptyState, Table } from "../../ui/index.ts";
import { apiGet, apiPost, apiPut, apiDelete } from "../../api/client.ts";
import { toast } from "../../ui/index.ts";
import { fmtDate, cachedSignal, refreshKey, dataSignal } from "../../lib/hooks.ts";
const nz = (v: any, f: any) => (v === null || v === undefined ? f : v);
import { ChartLine } from "../../ui/index.ts";

const MODULES: [string, string][] = [
  ["listening", "Listening"], ["academic-reading", "Academic Reading"], ["writing-task-1", "Writing Task 1"], ["writing-task-2", "Writing Task 2"], ["speaking", "Speaking"],
];

// Module → lesson mapping. The content pack keys lessons by a coarser module
// vocabulary ("reading", "writing"); the two writing tasks share the "writing"
// lesson set and are separated by their title prefix ("Task 1:" / "Task 2:").
const LESSON_FOR_MODULE: Record<string, { module: string; titlePrefix?: string }> = {
  listening: { module: "listening" },
  "academic-reading": { module: "reading" },
  "writing-task-1": { module: "writing", titlePrefix: "Task 1" },
  "writing-task-2": { module: "writing", titlePrefix: "Task 2" },
  speaking: { module: "speaking" },
};

export function IeltsOverviewPage() {
  const s = cachedSignal("ielts-overview", async (sg: any) => { sg.value = { loading: false, data: await apiGet("/api/ielts/overview") }; });
  if (s.value.loading) return Skeleton({ lines: 6 });
  const d = s.value.data;
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS Academic Workspace</span><h1 style=${"font-size:24px"}>IELTS position</h1></div>
      <div class="actions"><${Button} icon="pen" onClick=${() => navigate("/ielts/assessments")}>Assessments<//><${Button} icon="layers" onClick=${() => navigate("/ielts/progress")}>Progress<//></div></div>
    <div class="banner">${Icon({ name: "info", size: 16 })} ${d.boundary}</div>
    <div class="grid-3">
      ${d.modules.map((m: any) => html`<button class="card card-pad" style=${"cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px"}
        onClick=${() => navigate("/ielts/" + m.module)}>
        <div class="spread"><b>${MODULES.find((x) => x[0] === m.module)?.[1] || m.module}</b>${m.latestBand !== null && m.latestBand !== undefined ? Badge({ variant: "accent", children: "band " + m.latestBand }) : Badge({ children: "no band yet" })}</div>
        <div class="xs muted">${m.assessmentsLogged} assessments logged${m.bandsTotal ? " · " + m.bandsTotal + " bands" : ""}</div>
        ${Icon({ name: "chevronRight", size: 16 })}
      </button>`)}
    </div>
    <${Card}><span class="kicker">Fixed mission timeline</span><h3>IELTS missions inside the 19-day plan</h3>
      <div class="stack" style=${"margin-top:8px;gap:6px"}>
        ${d.missions.map((m: any) => html`<button class="task-row ${m.completed ? "done" : ""}" onClick=${() => navigate("/ielts/mission/" + m.id)} aria-label=${`Open ${m.title}`}>
          <div style=${"flex:1;text-align:left"}><div class="task-title">${m.title}</div><div class="xs muted">Day ${m.day} · ${m.minutes} min${m.kind && m.kind !== "ielts" ? " · " + m.kind : ""}${m.completed ? " · completed" : ""}</div></div>
          ${m.completed ? Badge({ variant: "success", children: "Done" }) : Icon({ name: "chevronRight", size: 16 })}
        </button>`)}
      </div>
    <//>
  </div>`;
}

export function IeltsModulePage({ module }: { module: string }) {
  const label = MODULES.find((m) => m[0] === module)?.[1];
  if (!label) return EmptyState({ title: "Module not found", action: Button({ children: "Back to IELTS", onClick: () => navigate("/ielts") }) });
  const s = cachedSignal("ielts-statics", async (sg: any) => { sg.value = { loading: false, data: await apiGet("/api/ielts/statics") }; });
  if (s.value.loading) return Skeleton({ lines: 6 });
  const statics = s.value.data;
  const lessonMap = LESSON_FOR_MODULE[module];
  const lessons = lessonMap ? (statics.lessons || []).filter((l: any) => l.module === lessonMap.module && (!lessonMap.titlePrefix || String(l.title || "").startsWith(lessonMap.titlePrefix))) : [];
  // ULT-020: actions carry pillarId (the pack's key), not module — filtering on
  // the wrong key made every pillar-action list empty.
  const actions = (statics.actions || []).filter((a: any) => a.pillarId === module);
  return html`<div class="stack" style=${"gap:24px"}>
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${label}</span></nav>
    <div class="page-head"><div><span class="kicker">IELTS module</span><h1 style=${"font-size:24px"}>${label}</h1></div>
      <${Button} icon="pen" onClick=${() => navigate("/ielts/assessments")}>Log an assessment<//></div>
    ${lessons.length ? html`<${Card}><span class="kicker">Lessons</span><h3>${lessons.length} lesson${lessons.length === 1 ? "" : "s"}</h3>
      <div class="stack" style=${"margin-top:8px;gap:12px"}>${lessons.map((l: any, i: number) => html`<section key=${i}>
        <h4>${l.title}</h4>
        <p class="small">${l.principle}</p>
        <div class="banner info" style=${"margin:8px 0"}><b class="xs">Worked example</b><div class="small">${l.example}</div></div>
        ${l.checklist?.length ? html`<ul class="small muted" style=${"margin:6px 0 0"}>${l.checklist.map((c: string, j: number) => html`<li key=${j}>${c}</li>`)}</ul>` : null}
        ${l.timeGuidance ? html`<div class="xs muted" style=${"margin-top:6px"}>Time: ${l.timeGuidance}</div>` : null}
      </section>`)}</div>
    <//>` : null}
    <${Card}><span class="kicker">Pillar actions</span><h3>Practice actions for this module</h3>
      ${actions.length === 0 ? html`<p class="small muted">No practice actions are mapped to this module yet.</p>` : html`<div class="stack" style=${"margin-top:8px;gap:6px"}>${actions.map((a: any) => html`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${a.title}</div><div class="xs muted">${a.learningIntent || a.kind || "practice"}${a.decision ? " · " + a.decision : ""}</div></div></div>`)}</div>`}
    <//>
  </div>`;
}

// ULT-020: mission pages are keyed by the server-minted mission id. The route
// still accepts legacy day strings (day-12, 12) and resolves them to that
// day's missions, so bookmarks from earlier builds keep working.
export function IeltsMissionPage({ id }: { id: string }) {
  const legacy = id.match(/^(?:day-)?(\d+)$/);
  const key = legacy ? "day:" + legacy[1] : "id:" + id;
  const s = dataSignal(legacy ? "/api/ielts/overview" : "/api/ielts/missions/" + encodeURIComponent(id));
  if (s.value.loading) return Skeleton({ lines: 4 });
  if (s.value.error) return EmptyState({ title: "Mission unavailable", body: s.value.error, action: Button({ children: "Back to IELTS", onClick: () => navigate("/ielts") }) });
  let missions: any[] = [];
  let title = "IELTS mission";
  if (legacy) {
    const overview = s.value.data;
    missions = (overview?.missions || []).filter((m: any) => String(m.day) === legacy[1]);
    title = `Day ${legacy[1]} IELTS mission`;
    if (!missions.length) return EmptyState({ title: "No mission on this day", body: "No fixed IELTS mission is scheduled for that day.", action: Button({ children: "Back to IELTS", onClick: () => navigate("/ielts") }) });
  } else {
    const m = s.value.data?.mission;
    if (!m) return EmptyState({ title: "Mission not found", body: `No IELTS mission with id "${id}".`, action: Button({ children: "Back to IELTS", onClick: () => navigate("/ielts") }) });
    missions = [m];
    title = m.title;
  }
  return html`<div class="stack">
    <nav class="crumbs"><a href="/ielts">IELTS</a><span class="sep">/</span><span>${missions[0]?.day ? "Day " + missions[0].day : id}</span></nav>
    <div class="page-head"><div><span class="kicker">Fixed mission</span><h1 style=${"font-size:24px"}>${title}</h1></div></div>
    ${missions.map((m: any) => html`<${Card} key=${m.id}>
      <div class="spread"><h3>${m.title}</h3>${m.completed ? Badge({ variant: "success", children: "completed" }) : Badge({ children: "open" })}</div>
      <p class="small">${m.description}</p>
      <div class="row xs muted" style=${"gap:12px"}><span>Day ${m.day}</span><span>${m.minutes} min</span>${m.kind && m.kind !== "ielts" ? Badge({ children: m.kind }) : null}</div>
      ${m.actions?.length ? html`<${Card} pad=${true} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Actions</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${m.actions.map((a: any) => html`<div class="task-row"><div style=${"flex:1"}><div class="task-title small">${a.title}</div><div class="xs muted">${a.learningIntent || ""}</div></div></div>`)}</div>
      <//>` : m.actionIds ? html`<div class="xs muted" style=${"margin-top:8px"}>${m.actionIds.length} action${m.actionIds.length === 1 ? "" : "s"} scheduled for this mission.</div>` : null}
      ${m.resources?.length ? html`<${Card} pad=${true} style=${"background:var(--surface-2);margin-top:10px"}><span class="kicker">Practice links</span>
        <div class="stack" style=${"margin-top:6px;gap:6px"}>${m.resources.map((resource:any) => html`<a class="small" href=${resource.url} target="_blank" rel="noopener noreferrer">${resource.name} ↗</a>`)}</div>
        <p class="xs muted" style=${"margin:8px 0 0"}>Practice stays on the provider's site; Rainforce stores no IELTS audio, transcripts, or writing responses.</p>
      <//>` : null}
      <div class="row" style=${"gap:10px;margin-top:10px"}>
        ${m.kind === "ielts-mock"
          ? Button({ variant: "primary", icon: "pen", children: "Record full-mock scores", onClick: () => navigate("/ielts/assessments?new=full-mock") })
          : m.kind === "ielts-review" ? Button({ variant: "primary", icon: "pen", children: "Record mock scores", onClick: () => navigate("/ielts/assessments") }) : null}
        <${Button} icon="calendar" onClick=${() => navigate("/plan/day/" + m.day)}>Day tasks<//>
      </div>
    <//>`)}
  </div>`;
}

// ----------------------------------------------------------- assessments CRUD
const editing = signal<any>(null);
// The mission flow deep-links ?new=<type>; seed the form once per distinct
// query value so the assessments page can open component-complete.
const seededQuery = signal<string | null>(null);

export function IeltsAssessmentsPage() {
  const list = cachedSignal("ielts-assessments", async (sg: any) => { sg.value = { loading: false, data: await apiGet("/api/ielts/assessments") }; });
  const load = () => refreshKey("ielts-assessments");
  const qp = new URLSearchParams(location.search);
  const newType = qp.get("new");
  if (newType && seededQuery.value !== newType) {
    seededQuery.value = newType;
    editing.value = { type: newType, date: "", scores: [], completionState: "completed" };
  }
  if (list.value.loading) return Skeleton({ lines: 6 });
  const assessments = list.value.data?.assessments || [];
  const remove = async (id: number) => {
    if (!confirm("Delete this assessment record? This cannot be undone.")) return;
    await apiDelete("/api/ielts/assessments/" + id);
    toast("Assessment deleted"); load();
  };
  return html`<div class="stack" style=${"gap:16px"}>
    <div class="page-head"><div><span class="kicker">Score tracker · manual entry</span><h1 style=${"font-size:24px"}>IELTS assessments</h1>
      <p class="muted small" style=${"max-width:640px"}>Bands are entered by hand from a teacher or a scored practice test — Rainforce never auto-scores essays or speech. Full mocks carry five component bands.</p></div>
      <div class="actions"><${Button} variant="primary" icon="plus" onClick=${() => (editing.value = { date: "", type: "listening", scores: [] })}>New assessment<//></div></div>
    ${assessments.length === 0 ? EmptyState({ icon: "pen", title: "No assessments yet", body: "Log your first scored practice to start the band history.", action: Button({ variant: "primary", children: "Add assessment", onClick: () => (editing.value = { date: "", type: "listening", scores: [] }) }) }) : html`
    <${Table} columns=${[
      { key: "assessmentDate", title: "Date", render: (r: any) => fmtDate(r.assessmentDate) },
      { key: "type", title: "Type", render: (r: any) => Badge({ children: r.type }) },
      { key: "title", title: "Title / provider", render: (r: any) => html`<span class="small">${r.title || "—"}<span class="xs muted"> · ${r.provider || ""}</span></span>` },
      { key: "bands", title: "Bands (0–9)", render: (r: any) => html`<span class="num">${(r.scores || []).map((s: any) => s.component.split("-")[0] + " " + s.band).join(" · ") || "planned"}</span>` },
      { key: "completionState", title: "State", render: (r: any) => Badge({ variant: r.completionState === "completed" ? "success" : r.completionState === "planned" ? "" : "accent", children: r.completionState }) },
      { key: "actions", title: "", render: (r: any) => html`<div class="row"><button class="icon-btn" aria-label="Edit" onClick=${() => (editing.value = r)}>${Icon({ name: "edit", size: 14 })}</button><button class="icon-btn" aria-label="Delete" onClick=${() => remove(r.id)}>${Icon({ name: "trash", size: 14 })}</button></div>` },
    ]} rows=${assessments} rowKey="id" />`}
    ${editing.value ? AssessmentForm(editing, () => { editing.value = null; load(); }) : null}
  </div>`;
}

// ---- the component-complete assessment form (ULT-020) -------------------------
// Component model: a full-mock carries five component bands (listening,
// academic-reading, writing, speaking, overall) — the form cannot under-fill;
// submit is disabled until every band is entered. Single-type assessments
// carry one component (plus raw counts for listening/reading and criteria for
// writing/speaking). Editing an assessment always submits every component it
// holds, so an edit can never drop a stored band (the 2.1.1 data-loss hazard).

const IELTS_TYPE_OPTIONS = [
  { value: "listening", label: "Listening" },
  { value: "academic-reading", label: "Academic Reading" },
  { value: "writing-task-1", label: "Writing Task 1" },
  { value: "writing-task-2", label: "Writing Task 2" },
  { value: "speaking", label: "Speaking" },
  { value: "full-mock", label: "Full mock (5 components)" },
];

const FULL_MOCK_COMPONENTS: { id: string; label: string; raw?: boolean }[] = [
  { id: "listening", label: "Listening", raw: true },
  { id: "academic-reading", label: "Academic Reading", raw: true },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
  { id: "overall", label: "Overall" },
];

const CRITERIA_OPTIONS: Record<string, { value: string; label: string }[]> = {
  "writing-task-1": [
    { value: "task-achievement", label: "Task Achievement" },
    { value: "coherence-cohesion", label: "Coherence & Cohesion" },
    { value: "lexical-resource", label: "Lexical Resource" },
    { value: "grammatical-range-accuracy", label: "Grammatical Range & Accuracy" },
  ],
  "writing-task-2": [
    { value: "task-response", label: "Task Response" },
    { value: "coherence-cohesion", label: "Coherence & Cohesion" },
    { value: "lexical-resource", label: "Lexical Resource" },
    { value: "grammatical-range-accuracy", label: "Grammatical Range & Accuracy" },
  ],
  speaking: [
    { value: "fluency-coherence", label: "Fluency & Coherence" },
    { value: "lexical-resource", label: "Lexical Resource" },
    { value: "grammatical-range-accuracy", label: "Grammatical Range & Accuracy" },
    { value: "pronunciation", label: "Pronunciation" },
  ],
};

const bandValid = (v: any) => v === "" || v === null || v === undefined || (Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) <= 9 && Number(v) * 2 === Math.round(Number(v) * 2));

function initForm(record: any) {
  const scores: Record<string, any> = {};
  for (const s of record?.scores || []) {
    scores[s.component] = {
      band: s.band ?? "", rawCorrect: s.rawCorrect ?? "", rawTotal: s.rawTotal ?? "",
      criteria: Object.fromEntries((s.criteria || []).map((c: any) => [c.criterion, c.band ?? ""])),
    };
  }
  return {
    date: record?.assessmentDate || "", type: record?.type || "listening", completionState: record?.completionState || "completed",
    title: record?.title || "", provider: record?.provider || "", sourceRef: record?.sourceRef || "",
    evaluator: record?.evaluator || "", durationMin: record?.durationMin ?? "", feedback: record?.feedback || "",
    scores,
  };
}

const aForm = signal<any>(null);
function AssessmentForm(editing: signal.Signal<any>, done: any) {
  const r = editing.value;
  const isNew = !r.id;
  const key = r.id || "new";
  if (aForm.value === null || aForm.value._id !== key || (isNew && r.type && aForm.value._type !== r.type)) {
    aForm.value = { ...initForm(r), _id: key, _type: r.type };
  }
  const form = aForm;
  const type = form.value.type;
  const isMock = type === "full-mock";
  const components = isMock ? FULL_MOCK_COMPONENTS : [{ id: type, label: MODULES.find((m) => m[0] === type)?.[1] || type, raw: type === "listening" || type === "academic-reading" }];
  const criteria = !isMock ? (CRITERIA_OPTIONS[type] || []) : [];
  const missing = components.filter((c) => form.value.scores[c.id]?.band === "" || form.value.scores[c.id]?.band === null || form.value.scores[c.id]?.band === undefined || !bandValid(form.value.scores[c.id]?.band));
  const planned = form.value.completionState === "planned";
  const canSubmit = planned || missing.length === 0;
  const setScore = (component: string, patch: any) => (form.value = { ...form.value, scores: { ...form.value.scores, [component]: { ...form.value.scores[component], ...patch } } });
  const setCriterion = (component: string, criterion: string, band: string) => {
    const cur = form.value.scores[component] || {};
    setScore(component, { criteria: { ...(cur.criteria || {}), [criterion]: band } });
  };
  const submit = async () => {
    if (!planned && missing.length) return;
    const scores: any[] = [];
    for (const c of components) {
      const s = form.value.scores[c.id];
      if (!s || s.band === "" || s.band === null || s.band === undefined) continue;
      const score: any = { component: c.id, band: Number(s.band) };
      if (c.raw) {
        if (s.rawCorrect !== "" && s.rawCorrect !== null && s.rawCorrect !== undefined) score.rawCorrect = Number(s.rawCorrect);
        if (s.rawTotal !== "" && s.rawTotal !== null && s.rawTotal !== undefined) score.rawTotal = Number(s.rawTotal);
      }
      if (criteria.length && (s.criteria || {})) {
        const list = Object.entries(s.criteria as Record<string, any>).filter(([, band]) => band !== "" && band !== null && band !== undefined)
          .map(([criterion, band]) => ({ criterion, band: Number(band) }));
        if (list.length) score.criteria = list;
      }
      scores.push(score);
    }
    const body: any = {
      assessmentDate: form.value.date, type, completionState: form.value.completionState,
      title: form.value.title || null, provider: form.value.provider || null, sourceRef: form.value.sourceRef || null,
      evaluator: form.value.evaluator || null, feedback: form.value.feedback || null,
      durationMin: form.value.durationMin === "" || form.value.durationMin === null || form.value.durationMin === undefined ? null : Number(form.value.durationMin),
      scores,
    };
    try {
      if (isNew) await apiPost("/api/ielts/assessments", body);
      else await apiPut("/api/ielts/assessments/" + r.id, body);
      aForm.value = null;
      toast(isNew ? "Assessment recorded" : "Assessment updated"); done();
    } catch { /* client toasts the validation message */ }
  };
  return Dialog({
    open: true, title: isNew ? "New IELTS assessment" : "Edit: " + (r.title || r.type), width: "min(720px, 95vw)",
    onClose: () => { editing.value = null; aForm.value = null; },
    children: html`<div class="stack" style=${"gap:10px"}>
      <div class="grid-2">
        <${Field} label="Assessment date"><${Input} type="date" value=${form.value.date} onInput=${(e: any) => (form.value = { ...form.value, date: e.target.value })} /><//>
        <${Field} label="Type"><${Select} options=${IELTS_TYPE_OPTIONS} value=${type} disabled=${!isNew} onChange=${(e: any) => { form.value = { ...form.value, type: e.target.value, _type: e.target.value, scores: {} }; }} /><//>
      </div>
      <div class="grid-3">
        <${Field} label="Status"><${Select} options=${[{ value: "planned", label: "Planned" }, { value: "completed", label: "Completed" }, { value: "reviewed", label: "Reviewed" }]} value=${form.value.completionState} onChange=${(e: any) => (form.value = { ...form.value, completionState: e.target.value })} /><//>
        <${Field} label="Duration (min)"><${Input} type="number" min="1" max="600" value=${nz(form.value.durationMin, "")} onInput=${(e: any) => (form.value = { ...form.value, durationMin: e.target.value })} /><//>
        <${Field} label="Evaluator"><${Input} value=${form.value.evaluator} onInput=${(e: any) => (form.value = { ...form.value, evaluator: e.target.value })} /><//>
      </div>
      <div class="grid-2">
        <${Field} label="Title"><${Input} value=${form.value.title} onInput=${(e: any) => (form.value = { ...form.value, title: e.target.value })} /><//>
        <${Field} label="Provider"><${Input} value=${form.value.provider} onInput=${(e: any) => (form.value = { ...form.value, provider: e.target.value })} /><//>
      </div>
      <div class="grid-2">
        <${Field} label="Source reference"><${Input} value=${form.value.sourceRef} onInput=${(e: any) => (form.value = { ...form.value, sourceRef: e.target.value })} /><//>
        <${Field} label="Feedback"><${Input} value=${form.value.feedback} onInput=${(e: any) => (form.value = { ...form.value, feedback: e.target.value })} /><//>
      </div>
      ${!planned ? html`<div>
        <span class="kicker">Component bands (0–9, half steps)</span>
        ${isMock ? html`<p class="xs muted" style=${"margin:2px 0 6px"}>A full mock requires all five component bands — Listening, Academic Reading, Writing, Speaking, and Overall.</p>` : null}
        <div class="stack" style=${"gap:8px"}>
          ${components.map((c) => {
            const s = form.value.scores[c.id] || {};
            return html`<div class="grid-3" key=${c.id} style=${"align-items:end;gap:8px"}>
              <${Field} label=${c.label}><${Input} type="number" step="0.5" min="0" max="9" value=${nz(s.band, "")} onInput=${(e: any) => setScore(c.id, { band: e.target.value })} /><//>
              ${c.raw ? html`<${Field} label="Raw correct"><${Input} type="number" min="0" value=${nz(s.rawCorrect, "")} onInput=${(e: any) => setScore(c.id, { rawCorrect: e.target.value })} /><//>` : null}
              ${c.raw ? html`<${Field} label="Raw total"><${Input} type="number" min="1" value=${nz(s.rawTotal, "")} onInput=${(e: any) => setScore(c.id, { rawTotal: e.target.value })} /><//>` : null}
            </div>`;
          })}
        </div>
        ${!isMock && criteria.length ? html`<div style=${"margin-top:8px"}>
          <span class="kicker">Criteria (optional)</span>
          <div class="grid-2" style=${"margin-top:4px"}>
            ${criteria.map((cr) => html`<${Field} label=${cr.label} key=${cr.value}><${Input} type="number" step="0.5" min="0" max="9" value=${nz((form.value.scores[type]?.criteria || {})[cr.value], "")} onInput=${(e: any) => setCriterion(type, cr.value, e.target.value)} /><//>`)}
          </div>
        </div>` : null}
        ${missing.length && !planned ? html`<p class="error small" role="alert">${missing.length} component${missing.length === 1 ? "" : "s"} still need${missing.length === 1 ? "s" : ""} a band: ${missing.map((c) => c.label).join(", ")}.</p>` : null}
      </div>` : html`<div class="banner info">${Icon({ name: "info", size: 16 })} Planned activities carry no bands; scores can be added when the activity is completed.</div>`}
    </div>`,
    footer: [Button({ variant: "ghost", children: "Cancel", onClick: () => (editing.value = null) }), Button({ variant: "primary", disabled: !canSubmit, children: isNew ? "Record" : "Save", onClick: submit })],
  });
}

export function IeltsProgressPage() {
  const s = cachedSignal("ielts-progress", async (sg: any) => { sg.value = { loading: false, data: await apiGet("/api/ielts/progress") }; });
  if (s.value.loading) return Skeleton({ lines: 6 });
  const d = s.value.data;
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">IELTS only</span><h1 style=${"font-size:24px"}>Band history</h1></div>
      <${Badge} variant="accent">IELTS 0–9 half bands</${Badge}></div>
    ${d.n === 0 ? EmptyState({ icon: "chart", title: "No assessments yet", body: "Band trends appear after your first logged assessment." }) : html`<div class="grid-2">
      ${Object.entries(d.series).filter(([, v]: any) => v.length).map(([component, v]: any) => html`<${Card}>
        <span class="kicker">${component}</span><h3>Band over time</h3>
        ${ChartLine({ series: [v.map((x: any) => x.band)], labels: v.map((x: any) => x.date.slice(5)) })}
        <div class="xs muted">Latest: <b class="num">${v[v.length - 1].band}</b> over ${v.length} assessments</div>
      <//>`)}
    </div>`}
  </div>`;
}