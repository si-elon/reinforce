// Plan engine: campaign days/tasks/current-day/campaign configuration.
// The fixed 19-day calendar and campaign settings are immutable.
import { readFileSync } from "node:fs";
import { now } from "../http/respond.ts";

const START_DATE_DEFAULT = "2026-12-19";
const EXAM_DATE_DEFAULT = "2027-01-06";

// Version single-source (ULT-001): package.json is the only place the version
// is written. The client bundle gets the same value injected at build time
// (scripts/build.ts), so bootstrap, Settings About, and the AppShell footer
// always agree. Read once at boot; the file does not change at runtime.
export const APP_VERSION: string = (JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8")) as { version: string }).version;

export const currentDay = (db: any): number => {
  const row = db.prepare("SELECT start_date, exam_date FROM campaign WHERE id=1").get() as any;
  const start = new Date(`${String(row?.start_date || START_DATE_DEFAULT)}T00:00:00Z`);
  const end = new Date(`${String(row?.exam_date || EXAM_DATE_DEFAULT)}T00:00:00Z`);
  const length = Math.max(1, Math.min(45, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1));
  const diff = Math.floor((new Date(new Date().toDateString()).getTime() - start.getTime()) / 86400000) + 1;
  return Math.max(1, Math.min(length, diff));
};

export const campaignStart = (db: any): string =>
  String((db.prepare("SELECT start_date FROM campaign WHERE id=1").get() as any)?.start_date || START_DATE_DEFAULT);

export const dayWithTasks = (db: any, dayNum: number) => {
  const day = db.prepare("SELECT * FROM days WHERE day_num=?").get(dayNum);
  if (!day) return null;
  const tasks = (db.prepare("SELECT * FROM tasks WHERE day_num=? AND active=1 ORDER BY sort_order").all(dayNum) as any[])
    .map((t) => ({ ...t, completed: Boolean(t.completed), optional: Boolean(t.optional) }));
  return { ...day, tasks };
};

// Lightweight days list for the plan timeline (no task bodies).
export const planDays = (db: any) => (db.prepare("SELECT * FROM days ORDER BY day_num").all() as any[]).map((d) => ({
  ...d,
  taskCount: Number((db.prepare("SELECT COUNT(*) AS n FROM tasks WHERE day_num=? AND active=1").get(d.day_num) as any).n),
  completedCount: Number((db.prepare("SELECT COUNT(*) AS n FROM tasks WHERE day_num=? AND active=1 AND completed=1").get(d.day_num) as any).n),
}));

export const planDayDetail = (db: any, dayNum: number) => {
  const day = dayWithTasks(db, dayNum);
  if (!day) return null;
  const topics = {
    math: db.prepare("SELECT id,title,domain FROM topics WHERE id=?").get(day.math_topic_id),
    reading: db.prepare("SELECT id,title,domain FROM topics WHERE id=?").get(day.reading_topic_id),
  };
  const prev = dayNum > 1 ? dayNum - 1 : null;
  const next = dayNum < 19 ? dayNum + 1 : null;
  return { ...day, topics, prevDay: prev, nextDay: next, today: currentDay(db) };
};

// Slim counters for the bootstrap shell (one query each, no content blobs).
export const counters = (db: any) => {
  const taskCounts = db.prepare("SELECT COUNT(*) AS total, SUM(completed) AS completed FROM tasks WHERE active=1").get() as any;
  const attempts = db.prepare("SELECT COUNT(*) AS total, SUM(correct) AS correct FROM attempts").get() as any;
  const masteryCounts = db.prepare("SELECT status, COUNT(*) AS count FROM mastery GROUP BY status").all() as any[];
  const vocabDue = db.prepare("SELECT COUNT(*) AS count FROM vocabulary WHERE next_review IS NOT NULL AND next_review<=?").get(now()) as any;
  const dueTopics = db.prepare("SELECT COUNT(*) AS count FROM revision_queue WHERE next_due<=?").get(now()) as any;
  const mocks = db.prepare("SELECT id,planned_day,test_date,rw_score,math_score,total_score,kind,source,submitted_at FROM mock_tests ORDER BY id").all() as any[];
  const dayTask = (day: number) => db.prepare("SELECT COUNT(*) AS n, SUM(completed) AS c FROM tasks WHERE day_num=? AND active=1").get(day) as any;
  return {
    tasks: { total: Number(taskCounts?.total || 0), completed: Number(taskCounts?.completed || 0) },
    attempts: { total: Number(attempts?.total || 0), correct: Number(attempts?.correct || 0), accuracy: attempts?.total ? Math.round(100 * attempts.correct / attempts.total) : null },
    mastery: Object.fromEntries(masteryCounts.map((x) => [x.status, Number(x.count)])),
    vocabDue: Number(vocabDue?.count || 0),
    dueTopicsCount: Number(dueTopics?.count || 0),
    mocks: mocks.map((m) => ({ ...m, submittedAt: m.submitted_at })),
    today: { completed: Number(dayTask(currentDay(db))?.c || 0), total: Number(dayTask(currentDay(db))?.n || 0) },
  };
};

// The slim bootstrap shell: campaign + settings + state + today + counters +
// resume pointers. No topics/vocab/resources/desmos/ielts/stats blobs
// (per-view endpoints serve those now).
const hasTable = (db:any, t:string) => Boolean(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(t));

export const nextAction = (db: any, dayNum?: number) => {
  const campaign:any = hasTable(db,'campaign') ? (db.prepare("SELECT * FROM campaign WHERE id=1").get() || {}) : {};
  const end = new Date(`${String(campaign.exam_date || EXAM_DATE_DEFAULT)}T00:00:00Z`);
  const start = new Date(`${String(campaign.start_date || START_DATE_DEFAULT)}T00:00:00Z`);
  const campaignLength = Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) ? 19 : Math.max(1, Math.min(45, Math.floor((end.getTime()-start.getTime())/86400000)+1));
  const day = Math.max(1, Math.min(campaignLength, Number(dayNum || currentDay(db))));
  const dayRow:any = dayWithTasks(db, day);
  const nextTask = (dayRow?.tasks||[]).find((t:any)=>!t.completed);
  if (nextTask) {
    return { day, kind: nextTask.kind || 'task', blockId: nextTask.id, title: nextTask.title, why: `Next incomplete Day ${day} task in the fixed campaign plan.`, durationMin: nextTask.estimate_min || 25, quota:{ items: nextTask.planned_items || undefined }, successCriteria:[nextTask.description || 'Complete the task and record evidence.'], route:`/plan/day/${day}?task=${encodeURIComponent(nextTask.id)}`, inputs:{ taskId: nextTask.id } };
  }
  return { day, kind:'complete', blockId:`day-${day}-complete`, title:`Day ${day} complete`, why:'All planned tasks completed for the selected day.', durationMin:0, quota:{}, successCriteria:['Rest/recover; review only if needed.'], route:'/plan' };
};

export const bootstrap = (db: any) => {
  const settings = db.prepare("SELECT * FROM settings WHERE id=1").get();
  const state = db.prepare("SELECT * FROM app_state WHERE id=1").get();
  const today = dayWithTasks(db, currentDay(db));
  const openSessions = (db.prepare("SELECT id, mode, started_at, finished_at FROM practice_sessions WHERE finished_at IS NULL ORDER BY started_at DESC LIMIT 10").all() as any[])
    .map((s) => ({ id: s.id, mode: s.mode }));
  return {
    settings,
    state: { ...state, selected_day: Number(state.selected_day) },
    todayDay: currentDay(db),
    campaignStart: campaignStart(db),
    today,
    nextAction: nextAction(db),
    counters: counters(db),
    resume: {
      route: state.last_route, day: Number(state.selected_day), anchor: state.last_anchor,
      openSessions,
    },
    app: { version: APP_VERSION, packVersions: Object.fromEntries((db.prepare("SELECT pack_id, version FROM content_packs").all() as any[]).map((p) => [p.pack_id, p.version])) },
  };
};
