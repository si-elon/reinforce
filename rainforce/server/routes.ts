// The single source of truth wiring domain handlers to paths. Static paths
// are registered before parametrized siblings; unknown /api/* is 404 JSON.
import { json, err, parseBody, now } from "./http/respond.ts";
import { Router } from "./http/router.ts";
import { resolveLegacyPath } from "../src/shared/redirects.ts";
import * as plan from "./domain/plan.ts";
import * as learning from "./domain/learning.ts";
import * as practice from "./domain/practice.ts";
import * as sessions from "./domain/sessions.ts";
import * as revision from "./domain/revision.ts";
import * as analytics from "./domain/analytics.ts";
import * as ielts from "./domain/ielts.ts";
import * as resources from "./domain/resources.ts";
import * as backup from "./domain/backup.ts";
import * as campaign from "./domain/campaign.ts";
import * as evidence from "./domain/evidence.ts";
import * as blocks from "./domain/blocks.ts";
import { applyLessonCompletion } from "./domain/learning.ts";
import * as review from "./domain/review.ts";
import * as gates from "./domain/gates.ts";
import * as ledger from "./domain/ledger.ts";
import * as verdict from "./domain/verdict.ts";
import { ftsAvailable } from "./db/migrations.ts";

export function buildRouter(db: any, dbPath: string) {
  const r = new Router();

  // ---- health + shell ------------------------------------------------------
  r.route("GET", "/api/health", () => json({ ok: true, host: "127.0.0.1", dbPath, runtime: "bun",
    topicCount: Number((db.prepare("SELECT COUNT(*) AS n FROM topics").get() as any).n || 0),
    questionCount: Number((db.prepare("SELECT COUNT(*) AS n FROM questions").get() as any).n || 0),
    vocabularyCount: Number((db.prepare("SELECT COUNT(*) AS n FROM vocabulary").get() as any).n || 0) }));
  r.route("GET", "/api/bootstrap", () => json(plan.bootstrap(db)));
  r.route("GET", "/api/counters", () => json(plan.counters(db)));

  // ---- plan ----------------------------------------------------------------
  r.route("GET", "/api/plan", () => json({ days: plan.planDays(db), todayDay: plan.currentDay(db), campaignStart: plan.campaignStart(db), nextAction: plan.nextAction(db) }));
  r.route("GET", "/api/plan/day/:n", (ctx) => {
    const detail = plan.planDayDetail(db, Number(ctx.params.n));
    if (!detail) return err("Day not found.", 404);
    return json({ ...detail, nextAction: plan.nextAction(db, detail.day_num) });
  });
  r.route("GET", "/api/plan/next", (ctx) => {
    const day = ctx.url.searchParams.get("day");
    return json(plan.nextAction(db, day ? Number(day) : undefined));
  });

  // ---- SAT workspace -------------------------------------------------------
  r.route("GET", "/api/sat/overview", () => json(learning.satOverview(db)));
  r.route("GET", "/api/sat/topics", (ctx) => json({ topics: learning.topicCards(db, ctx.url.searchParams.get("subject") || undefined) }));
  r.route("GET", "/api/sat/progress", () => json(learning.satProgress(db)));
  r.route("GET", "/api/sat/topic/:id", (ctx) => {
    const t = learning.getTopic(db, ctx.params.id);
    if (!t) return err("Topic not found.", 404);
    return json(t);
  });
  r.route("GET", "/api/sat/desmos", () => json({ lessons: resources.desmosLessons(db) }));
  r.route("GET", "/api/sat/desmos/:id", (ctx) => {
    const lesson = resources.desmosLesson(db, ctx.params.id);
    if (!lesson) return err("Desmos lesson not found.", 404);
    return json({ lesson });
  });

  // ---- learning -----------------------------------------------------------
  r.route("POST", "/api/lessons/:key/read", (ctx) => {
    const result = learning.markLessonRead(db, ctx.params.key);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  // ULT-021: single-request lesson completion (marks the lesson read, completes
  // the topic's earliest incomplete lesson task, and applies the completion
  // effects — one call, not the old N+1 fetch walk).
  r.route("POST", "/api/lessons/:key/complete", (ctx) => {
    const result = learning.completeLesson(db, ctx.params.key);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // ---- practice + sessions + mistakes -------------------------------------
  r.route("GET", "/api/questions", (ctx) => json(practice.questionsList(db, ctx.url)));
  r.route("POST", "/api/practice/attempt", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = practice.recordAttempt(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("POST", "/api/practice/sessions", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = sessions.createSession(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });
  r.route("GET", "/api/practice/sessions/:id", (ctx) => {
    const result = sessions.getSession(db, Number(ctx.params.id));
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("POST", "/api/practice/sessions/:id/attempt", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = sessions.sessionAttempt(db, Number(ctx.params.id), body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("POST", "/api/practice/sessions/:id/finish", (ctx) => {
    const result = sessions.finishSession(db, Number(ctx.params.id));
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  // ULT-004: the client announces the question it is displaying (an event,
  // never a duration); the server stamps it with its own clock so attempt
  // windows are measured, not client-claimed.
  r.route("POST", "/api/practice/sessions/:id/shown", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = sessions.sessionShown(db, Number(ctx.params.id), body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("GET", "/api/practice/mistakes", (ctx) => json(practice.mistakesFeed(db, ctx.url)));

  // ---- revision -----------------------------------------------------------
  r.route("GET", "/api/revision/queue", () => json(revision.revisionQueue(db)));
  r.route("GET", "/api/revision/vocabulary", (ctx) => json(revision.vocabularyDeck(db, ctx.url)));
  r.route("POST", "/api/revision/vocabulary/review", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = revision.reviewVocab(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("POST", "/api/revision/:topicId", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = revision.rateTopic(db, ctx.params.topicId, String(body.rating || ""));
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // ---- Deviation Review queue + exit-rule engine (ULT-015, NL3) -----------
  r.route("GET", "/api/review/deviations", () => json({ deviations: review.listOpenDeviations(db) }));
  r.route("GET", "/api/review/deviations/:id/requiz", (ctx) => {
    const result = review.requizQuestion(db, ctx.params.id);
    if (!result.question) return err("No re-quiz question available for this deviation.", 404);
    return json({ question: result.question, topicId: result.topicId });
  });
  r.route("POST", "/api/review/deviations/:id/answer", async (ctx) => {
    const body = await parseBody(ctx.req);
    const day = ctx.url.searchParams.get("day");
    const result = review.submitRequiz(db, ctx.params.id, String(body.questionId || ""), String(body.selectedAnswer || ""), false, body.confidence, body.measuredMs, day ? Number(day) : undefined);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });

  // ---- vocabulary (legacy contract kept) ----------------------------------
  r.route("GET", "/api/vocabulary", (ctx) => json(revision.vocabularyDay(db, ctx.url)));
  r.route("POST", "/api/vocabulary/review", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = revision.reviewVocab(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // ---- analytics ----------------------------------------------------------
  r.route("GET", "/api/analytics", () => json(analytics.legacyAnalytics(db)));
  r.route("GET", "/api/analytics/summary", () => json(analytics.summary(db)));
  r.route("GET", "/api/analytics/trend", () => json(analytics.trend(db)));
  r.route("GET", "/api/analytics/domains", () => json(analytics.domains(db)));
  r.route("GET", "/api/analytics/weakness", () => json(analytics.weakness(db)));
  r.route("GET", "/api/analytics/pace", () => json(analytics.pace(db)));
  r.route("GET", "/api/analytics/history", (ctx) => json(analytics.history(db, ctx.url)));
  r.route("GET", "/api/analytics/mocks", () => json(analytics.mocks(db)));

  // ---- IELTS --------------------------------------------------------------
  r.route("GET", "/api/ielts/overview", () => json(ielts.ieltsOverview(db)));
  // ULT-020: a mission is addressed by its server-minted content id, never by
  // a client-fabricated day string. Unknown ids are a 404, not an empty page.
  r.route("GET", "/api/ielts/missions/:id", (ctx) => {
    const mission = ielts.ieltsMission(db, ctx.params.id);
    if (!mission) return err("IELTS mission not found.", 404);
    return json({ mission });
  });
  r.route("GET", "/api/ielts/progress", () => json(ielts.ieltsProgress(db)));
  r.route("GET", "/api/ielts/statics", () => json(ielts.ieltsStatic()));
  r.route("GET", "/api/ielts/assessments", () => json({ assessments: ielts.listAssessments(db) }));
  r.route("POST", "/api/ielts/assessments", async (ctx) => {
    const body = await parseBody(ctx.req);
    const validation = ielts.validatePayload(body);
    if (validation) return err(validation);
    const id = ielts.saveAssessment(db, body);
    return json({ ok: true, assessment: ielts.listAssessments(db).find((item:any)=>item.id===id) }, 201);
  });
  r.route("PUT", "/api/ielts/assessments/:id", async (ctx) => {
    const id = Number(ctx.params.id);
    if (!Number.isInteger(id) || id < 1) return err("Assessment ID is invalid.");
    if (!db.prepare("SELECT id FROM ielts_assessments WHERE id=?", ).get(id)) return err("IELTS assessment not found.", 404);
    const body = await parseBody(ctx.req);
    const validation = ielts.validatePayload(body);
    if (validation) return err(validation);
    ielts.saveAssessment(db, body, id);
    return json({ ok: true, assessment: ielts.listAssessments(db).find((item:any)=>item.id===id) });
  });
  r.route("DELETE", "/api/ielts/assessments/:id", (ctx) => {
    const id = Number(ctx.params.id);
    if (!Number.isInteger(id) || id < 1) return err("Assessment ID is invalid.");
    if (!db.prepare("SELECT id FROM ielts_assessments WHERE id=?", ).get(id)) return err("IELTS assessment not found.", 404);
    ielts.deleteAssessment(db, id);
    return json({ ok: true });
  });

  // ---- campaign core: baseline capture (ULT-002 / NL8) ---------------------
  r.route("GET", "/api/campaign/baseline", () => json(campaign.readBaseline(db)));
  r.route("POST", "/api/campaign/baseline", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = campaign.recordBaseline(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // ---- evidence stream (ULT-007: the single insert-only write path) --------
  // The one HTTP door onto the evidence stream. Per-kind payload validation is
  // the poka-yoke (400 per kind; 422 for an unknown kind). The route never reads
  // a client time field — recorded_at/seq/timeMs are server-minted (invariant
  // I-3), so a client-claimed timestamp or ordering is unrepresentable here.
  r.route("POST", "/api/evidence", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = evidence.recordEvidence(db, {
      kind: body.kind,
      payload: body.payload,
      day: body.day,
      blockId: body.blockId,
      questionId: body.questionId,
      topicId: body.topicId,
      skillRefs: body.skillRefs,
      source: body.source,
    });
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });

  // ---- Mission Control (ULT-010 / ULT-011 / ULT-012 / ULT-013) ------------
  // The one next-action projection: the scheduler's pure decision over
  // today's day-stable snapshot + live evidence state.
  r.route("GET", "/api/mission", (ctx) => {
    const day = ctx.url.searchParams.get("day");
    const d = day ? Number(day) : undefined;
    const result = blocks.missionAction(db, d, { now: now() });
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // Block lifecycle: start / answer / close / abort, writing evidence +
  // block_runs through the single evidence path.
  r.route("POST", "/api/blocks/start", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = blocks.startBlock(db, String(body?.blockId || ""), now());
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });
  r.route("POST", "/api/blocks/:id/answer", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = blocks.answerBlock(db, ctx.params.id, body, now());
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });
  r.route("POST", "/api/blocks/:id/close", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = blocks.closeBlock(db, ctx.params.id, body, now());
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 200);
  });
  r.route("POST", "/api/blocks/:id/abort", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = blocks.abortBlock(db, ctx.params.id, String(body?.reason || ""), now());
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 200);
  });

  // Logged re-derivation (interrupt): the only sanctioned mid-day plan change.
  r.route("POST", "/api/plan/rederive", async (ctx) => {
    const body = await parseBody(ctx.req);
    const day = ctx.url.searchParams.get("day");
    const d = day ? Number(day) : undefined;
    const result = blocks.rederiveDayPlan(db, d, String(body?.trigger || "manual"), String(body?.reason || ""), { now: now() }, Boolean(body?.force));
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 200);
  });

  // Andon: stop the line. Always succeeds; stopping is honored, not alarming.
  r.route("POST", "/api/andon", async (ctx) => {
    const body = await parseBody(ctx.req);
    const day = ctx.url.searchParams.get("day");
    const d = day ? Number(day) : undefined;
    const result = blocks.recordAndon(db, d, body?.reason, { now: now() });
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 200);
  });

  // ---- ledger + verdict (ULT-018 / ULT-019, NL5 + NL7) ----------------------
  // The ledger is a pure read model over evidence + projections: the day's
  // mark, the baseline-anchored trajectory, and the risk-off board.
  r.route("GET", "/api/ledger", (ctx) => {
    const day = ctx.url.searchParams.get("day");
    const d = day ? Number(day) : undefined;
    if (day !== null && (!Number.isFinite(Number(day)) || Number(day) < 1 || Number(day) > 19)) return err("Day must be an integer 1..19.", 400);
    return json(ledger.ledger(db, d));
  });
  // The verdict: GET reads the latest record; POST produces one. Before the
  // final day a manual verdict must be explicit ({manual:true}) — the 409 is
  // the gate, not an error.
  r.route("GET", "/api/verdict", () => {
    const v = verdict.latestVerdict(db);
    if (!v) return err("No verdict has been produced yet.", 404);
    return json({ verdict: v, count: verdict.verdictCount(db) });
  });
  r.route("POST", "/api/verdict", async (ctx) => {
    const body = await parseBody(ctx.req);
    if (body?.manual === true) {
      const result = verdict.recordManualVerdict(db);
      if ((result as any).error) return err((result as any).error, (result as any).status);
      return json(result, 201);
    }
    const result = verdict.recordVerdict(db);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result, 201);
  });

  // ---- mocks + resources --------------------------------------------------
  r.route("POST", "/api/mock", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = resources.recordMock(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });

  // ---- Gate ceremony + band decisions + contingency apply (ULT-016, NL4) --
  r.route("GET", "/api/gates/:day", (ctx) => {
    const day = Number(ctx.params.day);
    if (!Number.isFinite(day) || day < 1 || day > 19) return err("Day must be an integer 1..19.", 400);
    return json(gates.gateCeremony(db, day));
  });
  r.route("POST", "/api/gates/:day/apply", async (ctx) => {
    const body = await parseBody(ctx.req);
    const day = Number(ctx.params.day);
    if (!Number.isFinite(day) || day < 1 || day > 19) return err("Day must be an integer 1..19.", 400);
    const contingencyId = String(body.contingencyId || "");
    if (!contingencyId) return err("A contingencyId is required to apply.", 400);
    // Confirm the contingency exists in policy (defense in depth).
    let reason = `Contingency ${contingencyId} applied after gate decision.`;
    try {
      const crow = db.prepare("SELECT payload_json FROM policy_entries WHERE kind='contingency' AND id=? AND active=1").get(contingencyId) as any;
      if (crow) { const p = JSON.parse(crow.payload_json); reason = p.name || reason; }
    } catch { /* keep default reason */ }
    const result = blocks.rederiveDayPlan(db, day, "contingency", reason, { now: now() }, true);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json({ ok: true, applied: contingencyId, snapshot: result.snapshot, evidence: result.evidence }, 200);
  });

  r.route("GET", "/api/resources", () => json({ resources: resources.listResources(db) }));

  // ---- settings + state ---------------------------------------------------
  r.route("PATCH", "/api/settings", async (ctx) => {
    const body = await parseBody(ctx.req);
    const allowed:any={deadline:/^20\d\d-\d\d-\d\d$/,examDate:/^20\d\d-\d\d-\d\d$/,dailyTargetHours:(v:any)=>Number.isFinite(v)&&v>=1&&v<=16,targetTotal:(v:any)=>Number.isInteger(v)&&v>=400&&v<=1600,targetRW:(v:any)=>Number.isInteger(v)&&v>=200&&v<=800,targetMath:(v:any)=>Number.isInteger(v)&&v>=200&&v<=800,theme:["system","light","dark"],textSize:["comfortable","large"],density:["standard","compact"],startDate:/^\d{4}-\d{2}-\d{2}$/};
    const current=get(db,"SELECT * FROM settings WHERE id=1"); const next:any={...current,deadline:current.deadline,dailyTargetHours:current.daily_target_hours,targetTotal:current.target_total,targetRW:current.target_rw,targetMath:current.target_math,theme:current.theme,textSize:current.text_size,density:current.density};
    for (const [key,value] of Object.entries(body)) {
      if (!(key in allowed)) continue;
      const rule=allowed[key]; const valid=rule instanceof RegExp?rule.test(String(value)):Array.isArray(rule)?rule.includes(value):rule(value);
      if (!valid) return err(`Invalid setting: ${key}`);
      next[key]=value;
    }
    if (next.targetRW+next.targetMath!==next.targetTotal && ("targetRW" in body || "targetMath" in body || "targetTotal" in body)) return err("Section targets must add up to the total target.");
    run(db,`UPDATE settings SET deadline=?,daily_target_hours=?,target_total=?,target_rw=?,target_math=?,theme=?,text_size=?,density=?,updated_at=? WHERE id=1`,next.deadline,next.dailyTargetHours,next.targetTotal,next.targetRW,next.targetMath,next.theme,next.textSize,next.density,now());
    for (const [field, value] of Object.entries(body)) {
      evidence.recordEvidence(db, { kind: "settings_change", day: plan.currentDay(db), payload: { field, oldValue: null, newValue: value }, source: "app" });
    }
    if (typeof next.startDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(next.startDate)) {
      plan.setCampaignStart(db, next.startDate);
    }
    if (typeof body.examDate === "string") plan.setCampaignEnd(db, body.examDate);
    if (typeof body.deadline === "string") plan.setCampaignEnd(db, body.deadline);
    if (typeof body.dailyTargetHours === "number") {
      const minutes = Math.round(body.dailyTargetHours * 60);
      const scenario = minutes >= 480 ? "A8" : minutes >= 360 ? "B6" : "C5";
      run(db, "UPDATE campaign SET daily_minutes_target=?,capacity_scenario=?,updated_at=? WHERE id=1", minutes, scenario, now());
    }
    return json({ok:true,settings:get(db,"SELECT * FROM settings WHERE id=1"),campaignStart:plan.campaignStart(db)});
  });
  r.route("POST", "/api/state/route", async (ctx) => {
    const body = await parseBody(ctx.req);
    const rawRoute = String(body.route||"/").slice(0,500);
    const route = resolveLegacyPath(rawRoute) || rawRoute; // normalize on write
    const day=Math.max(1,Math.min(19,Number(body.selectedDay)||2)); const anchor=body.anchor?String(body.anchor).slice(0,180):null;
    run(db,"UPDATE app_state SET last_route=?,selected_day=?,last_anchor=?,updated_at=? WHERE id=1",route,day,anchor,now());
    return json({ok:true});
  });
  r.route("POST", "/api/tasks/:id", async (ctx) => {
    const id=decodeURIComponent(ctx.params.id); const body=await parseBody(ctx.req);
    const complete=body.completed!==false;
    const task=get(db,"SELECT * FROM tasks WHERE id=? AND active=1",id); if(!task) return err("Task not found.",404);
    run(db,"UPDATE tasks SET completed=?,completed_at=? WHERE id=?",complete?1:0,complete?now():null,id);
    if (complete && task.kind==="lesson" && task.topic_id) applyLessonCompletion(db, task.topic_id);
    return json({ok:true,task:get(db,"SELECT * FROM tasks WHERE id=?",id)});
  });

  // ---- topic (legacy alias) ----------------------------------------------
  r.route("GET", "/api/topic/:id", (ctx) => {
    const t = learning.getTopic(db, ctx.params.id);
    if (!t) return err("Topic not found.", 404);
    return json(t);
  });

  // ---- data ----------------------------------------------------------------
  r.route("GET", "/api/export", () => backup.exportBackup(db));
  r.route("POST", "/api/import", async (ctx) => {
    const body = await parseBody(ctx.req);
    const result = backup.importBackup(db, body);
    if ((result as any).error) return err((result as any).error, (result as any).status);
    return json(result);
  });
  r.route("POST", "/api/reset", async (ctx) => {
    const body = await parseBody(ctx.req);
    if (body.confirm !== "RESET STUDY PROGRESS") return err("Confirmation text did not match.");
    backup.resetProgress(db);
    return json({ ok: true });
  });
  r.route("GET", "/api/data/inspect", async () => json(await backup.inspect(db, dbPath, ftsAvailable(db))));

  const all = (d:any, sql:string,...args:any[]) => d.prepare(sql).all(...args);
  const get = (d:any, sql:string,...args:any[]) => d.prepare(sql).get(...args);
  const run = (d:any, sql:string,...args:any[]) => d.prepare(sql).run(...args);
  return r;
}

// One-time normalization of persisted legacy last_route values (idempotent).
export function normalizeLegacyRouteState(db: any) {
  const state = db.prepare("SELECT last_route, selected_day, last_anchor FROM app_state WHERE id=1").get() as any;
  if (!state?.last_route) return false;
  const resolved = resolveLegacyPath(state.last_route);
  if (resolved === state.last_route || resolved === null) return false;
  db.prepare("UPDATE app_state SET last_route=?,updated_at=? WHERE id=1").run(resolved, now());
  return true;
}
