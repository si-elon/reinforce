// Practice: library + builder card, session runner (learning), exam center
// (timed module simulator with server-authoritative countdown). All state is
// module-level signals so re-renders preserve session state.
import { html } from "htm/preact";
import { signal } from "@preact/signals";
import { navigate } from "../../router.ts";
import { Card, Button, Badge, Progress, Icon, Select, Input, Spinner, Skeleton, EmptyState, StatCard } from "../../ui/index.ts";
import { dataSignal, minutes } from "../../lib/hooks.ts";
import { apiGet, apiPost } from "../../api/client.ts";
import { toast } from "../../ui/index.ts";
import { boot, markSaving, markSaved, markFailed } from "../../state/store.ts";

const EXAM_MODULES = [
  { id: "rw", label: "Reading & Writing", questions: 27, minutes: 32 },
  { id: "math", label: "Math", questions: 22, minutes: 35 },
] as const;

// builder state. Deep links are honored on entry AND on SPA navigation
// (ULT-021): /practice?topic=… and /practice?subject=… filter the builder;
// the seeded plan hrefs (?math=…&reading=…) map to a topic list (math first).
// User edits then own the form; the link filter is shown as a removable chip
// so it is never a silent trap.
const parseQuery = (search: string) => {
  const qp = new URLSearchParams(search);
  const topic = qp.get("topic") || "";
  const math = qp.get("math") || "";
  const reading = qp.get("reading") || "";
  const subjectRaw = qp.get("subject") || "";
  const difficultyRaw = qp.get("difficulty") || "";
  const subject = ["math", "reading", "rw", "reading-writing"].includes(subjectRaw.toLowerCase())
    ? (["math", "rw"].includes(subjectRaw.toLowerCase()) ? "Math" : "Reading & Writing")
    : ["Math", "Reading & Writing"].includes(subjectRaw) ? subjectRaw : "";
  const difficulty = ["Easy", "Medium", "Hard"].includes(difficultyRaw) ? difficultyRaw : "";
  const topics = topic ? [topic] : math && reading ? [math, reading] : math ? [math] : reading ? [reading] : [];
  return { subject, difficulty, topics };
};
const initialQuery = parseQuery(location.search);
const linkFilterDismissed = signal(false);
const linkedTopics = signal<string[]>(initialQuery.topics);
const form = signal<any>({ mode: "learning", subject: initialQuery.subject, difficulty: initialQuery.difficulty, topic: initialQuery.topics.length === 1 ? initialQuery.topics[0] : "", size: 10 });
const appliedQuery = signal<string | null>(null);
const busy = signal(false);

export function PracticePage() {
  const q = dataSignal("/api/questions?limit=120");
  // Re-seed the builder when the query string changes (direct load, bookmark,
  // or SPA navigation from a task/lesson link); user edits own the form
  // between query changes.
  const qp = location.search;
  if (appliedQuery.value !== qp) {
    appliedQuery.value = qp;
    const parsed = parseQuery(qp);
    linkedTopics.value = parsed.topics;
    form.value = { mode: "learning", subject: parsed.subject, difficulty: parsed.difficulty, topic: parsed.topics.length === 1 ? parsed.topics[0] : "", size: 10 };
    linkFilterDismissed.value = false;
  }
  const start = async () => {
    busy.value = true;
    try {
      const filters: any = {};
      if (form.value.subject) filters.subject = form.value.subject;
      if (form.value.difficulty) filters.difficulty = form.value.difficulty;
      const topics = linkFilterDismissed.value ? [] : linkedTopics.value;
      if (topics.length === 1) filters.topic = topics[0];
      else if (topics.length > 1) filters.topics = topics;
      const body = form.value.mode === "exam"
        ? { mode: "exam", subject: form.value.subject === "Math" ? "math" : "rw" }
        : { mode: "learning", filters, size: Number(form.value.size) || 10 };
      const res = await apiPost<any>("/api/practice/sessions", body);
      navigate("/practice/session/" + res.sessionId);
    } catch { toast("Could not start the session", "err"); }
    busy.value = false;
  };
  const topics = (q.value.data?.questions || []);
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head">
      <div><span class="kicker">Shared practice</span><h1 style=${"font-size:24px"}>Practice</h1>
        <p class="muted small" style=${"max-width:640px"}>Build a question set and keep it running in a server-side session — reloads resume. Learning mode reveals verdicts per question; the exam center hides everything until submit.</p></div>
    </div>
    ${linkedTopics.value.length && !linkFilterDismissed.value ? html`<div class="banner info">${Icon({ name: "info", size: 16 })}
      <span class="small">Linked filter: ${linkedTopics.value.join(" + ")}. ${form.value.subject ? "Subject: " + form.value.subject + "." : ""} ${form.value.difficulty ? "Difficulty: " + form.value.difficulty + "." : ""}</span>
      <button class="btn btn-sm btn-subtle" onClick=${() => (linkFilterDismissed.value = true)}>Clear link filter</button></div>` : null}
    <${Card}>
      <div class="spread"><div><span class="kicker">Session builder</span><h3>New set</h3></div>
        <${Tabs2} /></div>
      <div class="grid-3" style=${"margin-top:12px"}>
        <${Select} options=${[{ value: "", label: "Either subject" }, { value: "Math", label: "Math" }, { value: "Reading & Writing", label: "Reading & Writing" }]} value=${form.value.subject}
          onChange=${(e: any) => (form.value = { ...form.value, subject: e.target.value })} aria-label="Subject" />
        <${Select} options=${[{ value: "", label: "Any difficulty" }, { value: "Easy", label: "Easy" }, { value: "Medium", label: "Medium" }, { value: "Hard", label: "Hard" }]} value=${form.value.difficulty}
          onChange=${(e: any) => (form.value = { ...form.value, difficulty: e.target.value })} aria-label="Difficulty" />
        <${Input} type="number" min="1" max="40" value=${form.value.size} onInput=${(e: any) => (form.value = { ...form.value, size: e.target.value })} aria-label="Set size" />
      </div>
      ${form.value.mode === "exam" ? html`<p class="xs muted" style=${"margin:12px 0 0"}>Examination mode uses the official module composition: 27 R&W questions in 32 minutes, or 22 Math questions in 35 minutes. The server holds the timer.</p>` : null}
      <div class="row" style=${"margin-top:12px"}>
        <${Button} variant="primary" icon="play" loading=${busy.value} onClick=${start}>Start session<//>
        <${Button} icon="clock" onClick=${() => navigate("/practice/exam")}>Exam center<//>
      </div>
    <//>
    <div class="banner info">${Icon({ name: "info", size: 16 })} Original SAT-style items authored for this application; they are not official College Board questions. ${topics.length} items in the pool.</div>
    ${q.value.loading ? Skeleton({ lines: 4 }) : null}
  </div>`;
}

const Tabs2 = () => html`
  <div class="tabs" role="tablist">
    <button class="tab" role="tab" aria-selected=${String(form.value.mode === "learning")} onClick=${() => (form.value = { ...form.value, mode: "learning" })}>Learning</button>
    <button class="tab" role="tab" aria-selected=${String(form.value.mode === "exam")} onClick=${() => (form.value = { ...form.value, mode: "exam" })}>Examination</button>
  </div>`;

// ------------------------------------------------------------- session runner
const sess = signal<any>({ loading: true, data: null as any, error: null as any });
const idx = signal(0);
const selected = signal<string>("");
const verdict = signal<any>(null);
const finished = signal<any>(null);
const sessBusy = signal(false);
const confidence = signal<string>("sure");
// Last question announced to the server per session ("${id}:${questionId}").
// Plain module state, not a signal: the beacon is a side effect, not UI.
let lastShownKey = "";

export function SessionRunnerPage({ id }: { id: string }) {
  if (sess.value.id !== id) {
    sess.value = { id, loading: true, data: null, error: null };
    (async () => {
      try {
        const d = await apiGet("/api/practice/sessions/" + id);
        sess.value = { id, loading: false, data: d, error: null };
        idx.value = Math.min(d.session.currentIndex, (d.questions || []).length - 1);
        if (!d.session.finishedAt) finished.value = null;
      } catch (e: any) { sess.value = { id, loading: false, data: null, error: e?.message }; }
    })();
  }
  if (sess.value.loading) return Skeleton({ lines: 6 });
  if (sess.value.error) return EmptyState({ icon: "warn", title: "Session not found", action: Button({ children: "Back to practice", onClick: () => navigate("/practice") }) });
  const session = sess.value.data.session;
  const questions = sess.value.data.questions || [];
  if (session.finishedAt && !finished.value) {
    (async () => { finished.value = await apiPost("/api/practice/sessions/" + id + "/finish", {}); })();
    return html`<div class="stack">${Spinner()}<span class="muted small">Loading results…</span></div>`;
  }
  if (finished.value) return SummaryView(finished.value, () => navigate("/practice"));
  if (!questions.length) return EmptyState({ title: "Empty session", action: Button({ children: "New session", onClick: () => navigate("/practice") }) });

  const q = questions[idx.value];
  // ULT-004: announce the displayed question so the server can measure the
  // attempt window (shown -> submitted) with its own clock. Fire-and-forget:
  // a missed beacon degrades the window to the server's fallback anchor —
  // it never fabricates a duration, and no client time field is sent.
  if (q) {
    const key = `${id}:${q.id}`;
    if (lastShownKey !== key) {
      lastShownKey = key;
      apiPost(`/api/practice/sessions/${id}/shown`, { questionId: q.id }).catch(() => {});
    }
  }
  const isExam = session.mode === "exam";
  const answeredCount = sess.value.data.answered?.length || 0;
  const choiceEls = (q.choices || []).map((c: string, i: number) => {
    const cls = verdict.value && !isExam ? (i === Number(verdict.value.correctAnswer) ? "choice correct" : selected.value === String(i) ? "choice wrong" : "choice") : "choice";
    return html`<button class=${cls} aria-pressed=${selected.value === String(i)}
      onClick=${() => (selected.value = String(i))} disabled=${Boolean(verdict.value)}>
      <b class="num">${String.fromCharCode(65 + i)}</b><span>${c}</span>
    </button>`;
  });

  const submit = async () => {
    if (!selected.value) return toast("Select or enter an answer first", "err");
    sessBusy.value = true;
    try {
      const res = await apiPost<any>("/api/practice/sessions/" + id + "/attempt", { questionId: q.id, selectedAnswer: selected.value, mode: session.mode, confidence: confidence.value });
      verdict.value = res;
      const refreshed = await apiGet("/api/practice/sessions/" + id);
      sess.value = { id, loading: false, data: refreshed, error: null };
    } catch { /* client toasts */ }
    sessBusy.value = false;
  };
  const next = () => { verdict.value = null; selected.value = ""; if (idx.value < questions.length - 1) idx.value = idx.value + 1; };
  const finish = async () => {
    sessBusy.value = true;
    try { finished.value = await apiPost("/api/practice/sessions/" + id + "/finish", {}); } catch {}
    sessBusy.value = false;
  };

  return html`<div class="stack" style=${"gap:16px"}>
    <div class="page-head">
      <div><span class="kicker">${isExam ? "Examination" : "Learning"} session</span><h1 style=${"font-size:24px"}>Question ${idx.value + 1} of ${questions.length}</h1></div>
      <${Button} icon="x" variant="ghost" onClick=${finish} loading=${sessBusy.value}>End session<//>
    </div>
    <${Progress} value=${answeredCount} max=${questions.length} />
    ${isExam && session.exam ? html`<div class="banner">${Icon({ name: "clock", size: 16 })} Window closes ${new Date(session.exam.endsAt).toLocaleTimeString()} — the server clock is authoritative.</div>` : null}
    <${Card} pad=${true}>
      ${q.passage ? html`<blockquote class="small muted" style=${"border-left:3px solid var(--line);padding-left:12px;margin:0 0 12px"}>${q.passage}</blockquote>` : null}
      <p style=${"font-weight:600"}>${q.stem}</p>
      ${q.questionType === "mcq" ? html`<div class="stack" style=${"gap:8px;margin-top:12px"}>${choiceEls}</div>` : html`<${Input} placeholder="Enter your answer (fractions like 7/2 accepted)" value=${selected.value} onInput=${(e: any) => (selected.value = e.target.value)} disabled=${Boolean(verdict.value)} aria-label="Numeric answer" />`}
      ${!isExam ? html`<div class="row" style=${"margin-top:12px"}>
        <${Select} value=${confidence.value} options=${[{ value: "sure", label: "Confident" }, { value: "unsure", label: "Unsure" }, { value: "guess", label: "Guessed" }]} onChange=${(e: any) => (confidence.value = e.target.value)} aria-label="Confidence" />
      </div>` : null}
      <div class="row" style=${"margin-top:16px"}>
        ${verdict.value && !isExam ? html`<${Button} variant="primary" icon="chevronRight" onClick=${next}>${idx.value === questions.length - 1 ? "See summary" : "Next question"}<//>` : html`<${Button} variant="primary" icon="check" loading=${sessBusy.value} disabled=${Boolean(verdict.value)} onClick=${submit}>Submit answer<//>`}
        ${verdict.value && !isExam && idx.value === questions.length - 1 ? html`<${Button} onClick=${finish}>Finish session<//>` : null}
        ${!isExam && (q.hints?.length) && !verdict.value ? html`<${Button} icon="info" variant="ghost" onClick=${() => toast(q.hints[0])}>Hint<//>` : null}
      </div>
      ${verdict.value && !isExam ? html`<div class=${["banner", verdict.value.correct ? "info" : ""].join(" ")} style=${"margin-top:16px"}>
        ${Icon({ name: verdict.value.correct ? "check" : "warn", size: 16 })}
        <div><b>${verdict.value.correct ? "Correct" : "Incorrect — answer: " + verdict.value.correctAnswer}</b>
        <p class="xs" style=${"margin:4px 0 0"}>${verdict.value.explanation}</p></div>
      </div>` : null}
    <//>
    <div class="row">${questions.map((_: any, i: number) => html`<button class="flag-pill ${i === idx.value ? "flagged" : ""}" aria-label=${"Question " + (i + 1)} onClick=${() => { verdict.value = null; selected.value = ""; idx.value = i; }}>${i + 1}</button>`)}</div>
  </div>`;
}

function SummaryView(finished: any, onExit: any) {
  const sum = finished.summary;
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Session complete</span><h1 style=${"font-size:24px"}>${sum.correct}/${sum.answered} correct${sum.accuracy !== null ? " · " + sum.accuracy + "%" : ""}</h1></div>
      <div class="actions"><${Button} variant="primary" onClick=${onExit}>Back to practice<//></div></div>
    <div class="grid-4">
      <${StatCard} label="Answered" value=${sum.answered} unit=${"/ " + sum.questions} />
      <${StatCard} label="Accuracy" value=${sum.accuracy === null ? "—" : sum.accuracy} unit="%" />
      <${StatCard} label="Time on task" value=${minutes(Math.round(sum.totalSeconds / 60))} />
      ${sum.timing ? html`<${StatCard} label="Exam window" value=${sum.timing.withinWindow ? "within" : "late"} />` : null}
    </div>
    ${finished.questions ? html`<${Card}><span class="kicker">Review</span><h3>Per-question results</h3>
      <div class="table-wrap" style=${"margin-top:8px"}><table class="data"><thead><tr><th>#</th><th>Answered</th><th>Correct</th><th>Right answer</th></tr></thead><tbody>
        ${finished.questions.map((r: any, i: number) => html`<tr><td class="num">${i + 1}</td><td>${r.answered ? r.selectedAnswer : "—"}</td><td>${r.answered ? (r.correct ? "✓" : "✗") : "—"}</td><td class="mono">${r.answered ? String(r.answer) : "—"}</td></tr>`)}
      </tbody></table></div><//>` : null}
  </div>`;
}

// ------------------------------------------------------------------ exam center
const examBusy = signal(false);
export function ExamCenterPage() {
  const start = async (moduleId: string) => {
    examBusy.value = true;
    try {
      const res = await apiPost<any>("/api/practice/sessions", { mode: "exam", subject: moduleId });
      navigate("/practice/session/" + res.sessionId);
    } catch {}
    examBusy.value = false;
  };
  return html`<div class="stack" style=${"gap:24px"}>
    <div class="page-head"><div><span class="kicker">Examination center</span><h1 style=${"font-size:24px"}>Timed module simulator</h1>
      <p class="muted small" style=${"max-width:640px"}>Each module matches the official Digital SAT composition and timing. The server owns the clock: reloads resume with the remaining window, and results appear only after you submit.</p></div></div>
    <div class="grid-2">
      ${EXAM_MODULES.map((m) => html`<${Card}>
        <div class="spread"><div><span class="kicker">Digital SAT module</span><h3>${m.label}</h3></div><${Badge} variant="accent">${m.questions} q · ${m.minutes} min</${Badge}></div>
        <p class="small muted">Fixed composition drawn from the original item pool, shuffled. No reveals until submit; flag and return inside the runner.</p>
        <${Button} variant="primary" icon="play" loading=${examBusy.value} onClick=${() => start(m.id)}>Start ${m.label} module<//>
      <//>`)}
    </div>
    ${boot.value?.resume?.openSessions?.some((s: any) => s.mode === "exam") ? html`<${Card}><span class="kicker">Resume</span><h3>An exam window is open</h3>
      <${Button} onClick=${() => navigate("/practice/session/" + boot.value.resume.openSessions.find((s: any) => s.mode === "exam").id)}>Continue the running exam<//><//>` : null}
  </div>`;
}
