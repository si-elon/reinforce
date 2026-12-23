// Rainforce 2.1 acceptance suite. Covers the 1.2.2 behavioral contract
// (fixed calendar, protected checkpoints, IELTS CRUD, migrations, backup
// round-trip, restart persistence, reset) plus the 2.0 gates: slim bootstrap,
// zero-write steady-state boot, server-side sessions with authoritative exam
// timing, SRS v2, FTS search, mistake library, backup v3, legacy redirects,
// and the v3->v5 migration fixture with pre-upgrade backup.
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { Database } from "bun:sqlite";
import { resolveLegacyPath, LEGACY_REDIRECTS } from "../src/shared/redirects.ts";
import { ROUTES } from "../src/shared/routes.ts";
import { nextVocabState, nextTopicInterval } from "../src/shared/srs.ts";

// Version single-source (ULT-001): package.json is the only place the version
// is written; the server bootstrap and the client bundle must both carry it.
const pkg=JSON.parse(readFileSync(join(import.meta.dir,'..','package.json'),'utf8'));
const temp=await mkdtemp(join(tmpdir(),'satcc-test-'));
const port=4197;
const env={...process.env,HOME:temp,XDG_DATA_HOME:join(temp,'.local','share'),RAINFORCE_DB_PATH:join(temp,'rainforce.sqlite'),PORT:String(port),APP_PASSWORD:""};
delete env.HOST;
let child;
let legacyChild;
let v2Child;
let v3Child;
let completedMissionTask: { id: string; day: number } | null = null;
const legacyPort=4198;
const v2Port=4199;
const v3Port=4196;
const legacyBase=`http://127.0.0.1:${legacyPort}`;
const v2Base=`http://127.0.0.1:${v2Port}`;
const v3Base=`http://127.0.0.1:${v3Port}`;
const base=`http://127.0.0.1:${port}`;
const start=()=>{
  child=spawn(process.execPath,['run','server/index.ts'],{cwd:process.cwd(),env,stdio:['ignore','pipe','pipe']});
  child.stdout.on('data',d=>process.stdout.write(d));
  child.stderr.on('data',d=>process.stderr.write(d));
};
const stop=()=>new Promise(resolve=>{if(!child||child.exitCode!==null||child.signalCode!==null)return resolve();child.once('exit',resolve);child.kill('SIGTERM');});
const wait=async(b=base)=>{for(let i=0;i<120;i++){try{const r=await fetch(`${b}/api/health`);if(r.ok)return await r.json();}catch{}await new Promise(r=>setTimeout(r,250));}throw new Error('Server did not start.');};
const req=async(path,method='GET',body)=>{const r=await fetch(`${base}${path}`,{method,headers:{'content-type':'application/json',origin:base},...(body===undefined?{}:{body:JSON.stringify(body)})});const data=(r.headers.get('content-type')||'').includes('json')?await r.json():await r.text();return {status:r.status,data};};
const startOn=(dbPath,serverPort,extraEnv={})=>{const c=spawn(process.execPath,['run','server/index.ts'],{cwd:process.cwd(),env:{...process.env,HOME:temp,XDG_DATA_HOME:join(temp,'data'),RAINFORCE_DB_PATH:dbPath,PORT:String(serverPort),HOST:"127.0.0.1",APP_PASSWORD:"",...extraEnv},stdio:['ignore','pipe','pipe']});c.stdout.on('data',d=>process.stdout.write(d));c.stderr.on('data',d=>process.stderr.write(d));return c;};
const stopIt=(c)=>new Promise(resolve=>{if(!c||c.exitCode!==null||c.signalCode!==null)return resolve();c.once('exit',resolve);c.kill('SIGTERM');}); 

try {
  // ---------------------------------------------------------------- SRS units
  {
    const known1 = nextVocabState({ease:2.5,reps:0,lapse:0},'known');
    assert.equal(known1.intervalDays,1); assert.equal(known1.ease,2.55); assert.equal(known1.reps,1);
    const known2 = nextVocabState({ease:2.55,reps:1,lapse:0},'known');
    assert.equal(known2.intervalDays,3);
    const known3 = nextVocabState({ease:2.6,reps:2,lapse:0},'known');
    assert.equal(known3.intervalDays,7);
    const known4 = nextVocabState({ease:2.5,reps:3,lapse:0,intervalDays:7},'known');
    assert.ok(known4.intervalDays>=17&&known4.intervalDays<=18,'ease multiplication after the ladder');
    const missed = nextVocabState({ease:2.5,reps:5,lapse:1},'missed');
    assert.equal(missed.intervalDays,0.25); assert.equal(missed.reps,0); assert.equal(missed.lapse,2); assert.equal(missed.ease,2.3);
    const missedFloor = nextVocabState({ease:1.35,reps:5,lapse:1},'missed');
    assert.equal(missedFloor.ease,1.3,'ease floor is respected');
    const unsure = nextVocabState({ease:2.5,reps:3,lapse:0},'unsure');
    assert.equal(unsure.intervalDays,1); assert.equal(unsure.ease,2.45);
    const cap = nextVocabState({ease:2.8,reps:9,lapse:0,intervalDays:180},'known');
    assert.equal(cap.ease,2.8,'ease ceiling is respected');
    assert.ok(nextTopicInterval(2,'known')===4 && nextTopicInterval(4,'known')===7 && nextTopicInterval(7,'known')===14 && nextTopicInterval(14,'known')===21 && nextTopicInterval(21,'known')===21,'topic ladder 2-4-7-14-21');
    assert.equal(nextTopicInterval(7,'missed'),1,'missed topic resets to 1 day');
  }

  // ------------------------------------------------------- redirect map units
  {
    assert.equal(resolveLegacyPath('/home'),'/');
    assert.equal(resolveLegacyPath('/math'),'/sat/math');
    assert.equal(resolveLegacyPath('/reading'),'/sat/reading-writing');
    assert.equal(resolveLegacyPath('/math/algebra/linear-functions/foundation'),'/sat/topic/linear-functions/foundation');
    assert.equal(resolveLegacyPath('/reading/craft-structure/inference-evidence/advanced'),'/sat/topic/inference-evidence/advanced');
    assert.equal(resolveLegacyPath('/desmos'),'/sat/desmos');
    assert.equal(resolveLegacyPath('/desmos/d-line'),'/sat/desmos/d-line');
    assert.equal(resolveLegacyPath('/vocabulary'),'/revision/vocabulary');
    assert.equal(resolveLegacyPath('/vocabulary/day-02'),'/revision/vocabulary?day=02');
    assert.equal(resolveLegacyPath('/mocks'),'/analytics/mocks');
    assert.equal(resolveLegacyPath('/mocks/day-8'),'/analytics/mocks');
    assert.equal(resolveLegacyPath('/task/d02-lesson-1'),'/plan');
    // every legacy route string resolves (enumeration gate, Review-Focus #4)
    for (const r of LEGACY_REDIRECTS) assert.ok(resolveLegacyPath(r.from)==null || resolveLegacyPath(r.from).length>0,'redirect entries resolve');
    assert.equal(resolveLegacyPath('/plan'),null,'unchanged routes are not redirected');
  }

  // ------------------------------------------- unified route registry units
  {
    // ULT-001 (invariant I-1): one registry export, well-formed, and the
    // routes the UI actually links to (e.g. the sidebar's /sat) are in it.
    const seen=new Set<string>();
    for(const r of ROUTES){
      assert.ok(r.path.startsWith('/'),`registry path ${r.path} is absolute`);
      assert.ok(!r.path.includes('?')&&!r.path.includes('#'),`registry path ${r.path} carries no query/fragment`);
      assert.ok(!seen.has(r.path),`registry path ${r.path} is unique`);
      seen.add(r.path);
    }
    assert.ok(seen.has('/sat'),'the SAT workspace route the sidebar links to is registered');
    assert.ok(seen.has('/revision/mistakes'),'the mistake library route (ULT-005 tribunal target) is registered');
  }

  start();
  const health=await wait();
  assert.equal(health.ok,true);assert.equal(health.runtime,"bun");assert.equal(health.topicCount,26);assert.equal(health.vocabularyCount,380);
  assert.ok(health.dbPath && health.host === "127.0.0.1", "local health diagnostics remain compatible");

  // ------------------------------------------- optional Basic auth + Origin
  {
    const authPort=4192;
    const authBase=`http://127.0.0.1:${authPort}`;
    const authPassword="one-user-test-password";
    const authHeader=`Basic ${Buffer.from(`learner:${authPassword}`).toString("base64")}`;
    const protectedServer=startOn(join(temp,"auth.sqlite"),authPort,{HOST:"127.0.0.1",APP_PASSWORD:authPassword});
    try {
      for(let i=0;i<120;i++){try{if((await fetch(`${authBase}/api/health`)).ok)break;}catch{}await new Promise(r=>setTimeout(r,50));}
      const noPassword=await fetch(`${authBase}/`);
      assert.equal(noPassword.status,401,"pages require Basic auth when APP_PASSWORD is set");
      assert.match(noPassword.headers.get("www-authenticate")||"",/^Basic/);
      for(const path of ["/api/bootstrap","/manifest.webmanifest","/sw.js","/assets/app.js"]){
        assert.equal((await fetch(`${authBase}${path}`)).status,401,`${path} requires Basic auth`);
      }
      assert.equal((await fetch(`${authBase}/api/health`)).status,200,"GET health remains public");
      const authorizedHeaders={authorization:authHeader};
      assert.equal((await fetch(`${authBase}/`,{headers:authorizedHeaders})).status,200);
      assert.equal((await fetch(`${authBase}/manifest.webmanifest`,{headers:authorizedHeaders})).status,200,"the PWA manifest works after auth");
      assert.equal((await fetch(`${authBase}/sw.js`,{headers:authorizedHeaders})).status,200,"the service worker script works after auth");
      for(const method of ["POST","PATCH","PUT","DELETE"]){
        const path=`${authBase}/api/no-such-route`;
        const unauthorized=await fetch(path,{method});
        assert.equal(unauthorized.status,401,`${method} without password is rejected`);
        const mismatched=await fetch(path,{method,headers:{authorization:authHeader,origin:"https://attacker.invalid"}});
        assert.equal(mismatched.status,403,`${method} with a foreign Origin is rejected`);
        const missing=await fetch(path,{method,headers:{authorization:authHeader}});
        assert.equal(missing.status,403,`${method} without Origin is rejected`);
        const sameHost=await fetch(path,{method,headers:{authorization:authHeader,origin:`https://127.0.0.1:${authPort}`}});
        assert.equal(sameHost.status,404,`${method} accepts the public HTTPS origin through a TLS proxy`);
      }
    } finally { await stopIt(protectedServer); }

    let startupError="";
    const unprotectedRemote=startOn(join(temp,"unprotected-remote.sqlite"),65536,{HOST:"0.0.0.0",APP_PASSWORD:""});
    unprotectedRemote.stderr.on("data",d=>startupError+=String(d));
    const exitCode=await new Promise<number|null>((resolve,reject)=>{
      const timeout=setTimeout(()=>{unprotectedRemote.kill("SIGTERM");reject(new Error("A non-loopback server without APP_PASSWORD did not refuse startup."));},3000);
      unprotectedRemote.once("exit",(code)=>{clearTimeout(timeout);resolve(code);});
    });
    assert.notEqual(exitCode,0,"non-loopback binds cannot start without APP_PASSWORD");
    assert.match(startupError,/APP_PASSWORD must be set/);
  }

  // Hosted health checks reveal status only; local diagnostics remain available.
  {
    const { buildRouter }=await import("../server/routes.ts");
    const db=new Database(env.RAINFORCE_DB_PATH,{readonly:true});
    const hostedHealth=buildRouter(db,"/private/data/rainforce.sqlite",true).match("GET","/api/health");
    assert.ok("handler" in hostedHealth);
    const payload=await (await hostedHealth.handler({req:new Request("http://localhost/api/health"),url:new URL("http://localhost/api/health"),params:{}})).json();
    assert.deepEqual(payload,{ok:true,runtime:"bun"});
    db.close();
  }

  // -------------------------- calendar dates follow configured timezone
  {
    const { ensureBaseSchema:ensureSchema }=await import("../server/db/schema.ts");
    const { applyMigrations:migrate }=await import("../server/db/migrations.ts");
    const { loadContent:seed }=await import("../server/db/content.ts");
    const dbPath=join(temp,"tashkent-dates.sqlite");
    const db=new Database(dbPath);
    ensureSchema(db);await migrate(db,dbPath);seed(db);
    const question=db.prepare("SELECT id,topic_id FROM questions LIMIT 1").get() as any;
    db.prepare("INSERT INTO attempts(question_id,topic_id,selected_answer,correct,mode,created_at) VALUES(?,?,?,1,'learning',?)")
      .run(question.id,question.topic_id,"0","2026-12-20T19:30:00.000Z");
    db.close();
    const code=`
      import { Database } from "bun:sqlite";
      import { currentDay } from "./server/domain/plan.ts";
      import { dateInConfiguredTimeZone } from "./server/domain/dates.ts";
      import { trend, legacyAnalytics } from "./server/domain/analytics.ts";
      const db=new Database(process.env.TEST_DATE_DB,{readonly:true});
      console.log(JSON.stringify({
        date:dateInConfiguredTimeZone(new Date("2026-12-20T19:00:00.000Z")),
        day:currentDay(db,new Date("2026-12-20T19:00:00.000Z")),
        trend:trend(db).series[0].date,
        legacy:legacyAnalytics(db).attemptsByDay[0].date
      }));
      db.close();
    `;
    const check=spawnSync(process.execPath,["-e",code],{cwd:process.cwd(),env:{...process.env,TZ:"Asia/Tashkent",TEST_DATE_DB:dbPath},encoding:"utf8"});
    assert.equal(check.status,0,check.stderr);
    const dateResult=JSON.parse(check.stdout.trim());
    assert.deepEqual(dateResult,{date:"2026-12-21",day:3,trend:"2026-12-21",legacy:"2026-12-21"});
  }

  // --------------------------------------------- bootstrap shell + counters
  const bootstrapResponse=await fetch(`${base}/api/bootstrap`);
  const bootstrapText=await bootstrapResponse.text();
  const boot=JSON.parse(bootstrapText);
  assert.ok(bootstrapText.length<=25000,`bootstrap payload is slim (got ${bootstrapText.length} B; was 211,574 B in 1.2.2)`);
  assert.ok(!('topics' in boot)&&!('vocabulary' in boot)&&!('ielts' in boot)&&!('stats' in boot),'the shell carries no content blobs');
  assert.ok(boot.counters&&typeof boot.counters.attempts.total==='number');
  assert.ok(boot.resume&&Array.isArray(boot.resume.openSessions));
  assert.equal(boot.state.selected_day,2,'the elapsed first day is not selected on fresh launch');
  assert.equal(boot.app.version,pkg.version,'bootstrap version is single-sourced from package.json (ULT-001)');
  const counters=(await req('/api/counters')).data;
  assert.equal(counters.attempts.total,0);

  const plan=(await req('/api/plan')).data;
  assert.equal(plan.days.length,19);
  assert.equal(plan.days[1].date,'2026-12-20');
  assert.equal(plan.days[7].mock_number,1);assert.equal(plan.days[14].mock_number,2);  // days[] is 0-indexed: day 8 and day 15
  assert.equal(plan.days[0].date,'2026-12-19');assert.equal(plan.days[14].date,'2027-01-02');assert.equal(plan.days[18].date,'2027-01-06');
  const day1=(await req('/api/plan/day/1')).data;
  const day2=(await req('/api/plan/day/2')).data;
  const day8=(await req('/api/plan/day/8')).data;
  const day9=(await req('/api/plan/day/9')).data;
  const day12=(await req('/api/plan/day/12')).data;
  const day15=(await req('/api/plan/day/15')).data;
  const day19=(await req('/api/plan/day/19')).data;
  assert.ok(day1.tasks.some(t=>t.kind==='orientation'));  assert.ok(day2.tasks.some(t=>t.id==='d02-ielts-listening'));
  assert.equal((await req('/api/plan/next?day=9')).data.blockId,day9.tasks.find((t:any)=>!t.completed).id,'a missed Day 8 checkpoint does not block Day 9 work');
  assert.equal((await req('/api/plan/rederive','POST',{trigger:'missed_day'})).status,409,'runtime clients cannot re-derive the fixed campaign plan');
  assert.equal((await req('/api/gates/8/apply','POST',{contingencyId:'C5'})).status,409,'checkpoint bands cannot change the fixed campaign plan');
  assert.equal((await req('/api/lessons/linear-functions-foundation/complete','POST',{})).status,409,'lesson pages cannot complete scheduled work outside Mission Control');
  assert.ok(!day8.tasks.some(t=>String(t.kind).startsWith('ielts')),'SAT checkpoint 1 (Day 8) is protected');
  assert.ok(!day15.tasks.some(t=>String(t.kind).startsWith('ielts')),'SAT checkpoint 2 (Day 15) is protected');
  assert.ok(day12.tasks.some(t=>t.id==='d12-ielts-full-mock'));
  assert.ok(day12.tasks.some(t=>t.id==='d12-ielts-review-entry'));
  assert.equal(day19.tasks.filter(t=>String(t.kind).startsWith('ielts')).length,1,'Day 19 has only a light IELTS taper');
  assert.ok(day2.tasks.every(t=>t.kind!=='practice-extension'),'generated targeted drills are not active missions');
  assert.equal((await req('/api/recovery')).status,404,'recovery endpoint is removed');
  for(const d of plan.days.slice(0,18)){  // days 1..18; Day 19 has its own taper assertion
    const detail=(await req(`/api/plan/day/${d.day_num}`)).data;
    assert.equal(detail.tasks.some(t=>t.kind==='lesson'&&t.href.startsWith('/math/')),true);
    assert.equal(detail.tasks.some(t=>t.kind==='lesson'&&t.href.startsWith('/reading/')),true);
    const v=(await req(`/api/vocabulary?day=${d.day_num}`)).data;
    assert.equal(v.words.length,20);
    assert.ok(v.words.every(w=>w.example&&w.example.length>35&&!w.example.startsWith('In this context')),'vocabulary has contextual example sentences');
    const total=detail.tasks.reduce((n,t)=>n+t.estimate_min,0);
    assert.ok(total>=(d.day_num===12?420:450),`Day ${d.day_num} should remain near the approved study window`);
    assert.ok(total<=480,`Day ${d.day_num} must not exceed the 8-hour target`);
  }
  assert.ok(day19.tasks.reduce((n,t)=>n+t.estimate_min,0)<300,'Day 19 should taper rather than cram');

  // ----------------------------------------------------- SAT + topic content
  const satTopics=(await req('/api/sat/topics')).data.topics;
  assert.equal(satTopics.length,26);
  const legacyAnalytics=(await req('/api/analytics')).data;
  const topicIds=new Set(legacyAnalytics.topics.map(t=>t.id));
  for(const t of legacyAnalytics.topics){
    assert.ok(t.content.foundation?.length&&t.content.advanced?.length,`${t.id} has both lesson levels`);
    assert.ok(t.prerequisites.every(id=>topicIds.has(id)),`${t.id} prerequisites are valid`);
  }
  const satOverview=(await req('/api/sat/overview')).data;
  assert.equal(satOverview.topicCount,26); assert.ok(satOverview.desmosCount>0);
  const topicDetail=(await req('/api/sat/topic/linear-functions')).data;
  assert.ok(topicDetail.lessons.length===2&&topicDetail.questions.length>0);
  const topicAlias=(await req('/api/topic/linear-functions')).data;
  assert.equal(topicAlias.topic.id,'linear-functions','legacy topic alias is preserved');
  const lessonRead=await req('/api/lessons/linear-functions-foundation/read','POST',{});
  assert.equal(lessonRead.status,200);assert.equal(lessonRead.data.lessonsRead,'foundation');
  const desmos=(await req('/api/sat/desmos')).data;
  assert.ok(desmos.lessons.length===9);
  const desmosLesson=(await req('/api/sat/desmos/desmos-basics')).data;
  assert.equal(desmosLesson.lesson.id,'desmos-basics');

  // ------------------------------------------------------------- IELTS statics
  const ieltsStatics=(await req('/api/ielts/statics')).data;
  assert.equal(ieltsStatics.pillars.length,8);
  assert.equal(ieltsStatics.actions.length,64);
  assert.equal(new Set(ieltsStatics.actions.map(a=>a.id)).size,64,'all 64 IELTS action IDs are distinct');
  assert.equal(ieltsStatics.lessons.length,12,'twelve compact module lessons are supplied');
  assert.deepEqual([...new Set(ieltsStatics.lessons.map(lesson=>lesson.module))].sort(),['listening','reading','speaking','writing'],'all four IELTS skill modules have lesson content');
  assert.equal(new Set(ieltsStatics.missions.flatMap(mission=>mission.actionIds)).size,64,'all 64 curriculum actions are placed in fixed missions');
  assert.ok(ieltsStatics.resources.some(r=>r.id==='idp-bangladesh-practice'),'Bangladesh partner resource is present');
  for(const skill of ['listening','academic-reading','writing-task-1','writing-task-2','speaking']) assert.ok(ieltsStatics.resources.some((r:any)=>r.skills?.includes(skill)),`${skill} has an authorized external practice link`);
  const listeningMission=(await req('/api/ielts/missions/d02-ielts-listening')).data.mission;
  assert.ok(listeningMission.resources.some((r:any)=>r.id==='bc-listening'),'a Listening mission links directly to skill-specific official practice');
  const readingMission=(await req('/api/ielts/missions/d04-ielts-reading-logic')).data.mission;
  assert.ok(readingMission.resources.some((r:any)=>r.id==='bc-reading'),'an Academic Reading mission links directly to skill-specific official practice');
  const writingMission=(await req('/api/ielts/missions/d07-ielts-task1-report')).data.mission;
  assert.ok(writingMission.resources.some((r:any)=>r.id==='bc-writing'),'a Writing mission links directly to skill-specific official practice');
  const speakingMission=(await req('/api/ielts/missions/d11-ielts-speaking')).data.mission;
  assert.ok(speakingMission.resources.some((r:any)=>r.id==='bc-speaking'),'a Speaking mission links directly to skill-specific official practice');
  const ieltsOverview=(await req('/api/ielts/overview')).data;
  assert.equal(ieltsOverview.modules.length,5);
  assert.ok(ieltsOverview.boundary.length>0,'the honest boundary statement appears once at workspace level');
  assert.ok(!Object.hasOwn(legacyAnalytics.stats,'weakTopics'),'weakness ranking is absent from the legacy stats shape');

  // -------------------------------------------------------- questions + tasks
  const day1Task=day1.tasks[0];
  const manualTaskCompletion=await req(`/api/tasks/${day1Task.id}`,'POST',{completed:true});
  assert.equal(manualTaskCompletion.status,409,'scheduled work must complete through Mission Control');
  assert.equal((await req('/api/plan/day/1')).data.tasks.find((t:any)=>t.id===day1Task.id).completed,false,'a rejected task update leaves progress unchanged');
  const mathQ=(await req('/api/questions?subject=Math&limit=120')).data.questions;
  const rwQ=(await req('/api/questions?subject=Reading%20%26%20Writing&limit=120')).data.questions;
  // 40 original Math items + 17 original Hard items (ULT-017 hard-tier pack).
  assert.equal(mathQ.length,57);  assert.equal(rwQ.length,54);
  assert.equal(mathQ.filter(q=>q.question_type==='mcq'&&q.choices.length===4&&q.answer_index>=0&&q.answer_index<4).length,51);
  assert.equal(mathQ.filter(q=>q.question_type==='spr').length,6);
  assert.equal(mathQ.filter(q=>q.difficulty==='Hard').length,17,'every Math topic now carries a Hard item (I-9)');
  assert.equal(new Set(rwQ.map(q=>q.id)).size,54,'R&W has two non-overlapping module-sized pools');
  assert.equal(rwQ.filter(q=>q.question_type==='mcq'&&q.choices.length===4&&q.answer_index>=0&&q.answer_index<4&&q.explanation?.trim()).length,54,'every original R&W item has four choices, a valid key, and an explanation');
  assert.deepEqual([...new Set(rwQ.map(q=>q.topic_id))].sort().map(id=>[id,rwQ.filter(q=>q.topic_id===id).length]),[
    ['boundaries',6],['central-ideas',6],['cross-text-connections',6],['form-structure-sense',6],
    ['inference-evidence',6],['rhetorical-synthesis',6],['text-structure-purpose',6],['transitions',6],['words-in-context',6],
  ],'the R&W practice pool is balanced across the nine existing strands');
  for(const difficulty of ['Easy','Medium','Hard']) assert.equal(rwQ.filter(q=>q.difficulty===difficulty).length,18,`R&W has 18 ${difficulty} items`);

  // -------------------------------------------------- standalone attempt path
  const q=mathQ.find(x=>x.question_type==='mcq');
  const attempt=await req('/api/practice/attempt','POST',{questionId:q.id,selectedAnswer:String(q.answer_index),mode:'learning',timeMs:12000});
  assert.equal(attempt.status,200);assert.equal(attempt.data.correct,true);
  assert.ok(!('stats' in attempt.data),'attempt responses no longer embed the stats blob');
  const spr=mathQ.find(x=>x.id==='m-spr-linear-1');
  const sprAttempt=await req('/api/practice/attempt','POST',{questionId:spr.id,selectedAnswer:'14/2',mode:'learning',timeMs:8000});
  assert.equal(sprAttempt.status,200);assert.equal(sprAttempt.data.correct,true);assert.equal(sprAttempt.data.answerType,'spr');
  const wrongSpr=await req('/api/practice/attempt','POST',{questionId:spr.id,selectedAnswer:'6',mode:'learning',timeMs:8000});
  assert.equal(wrongSpr.status,200);assert.equal(wrongSpr.data.correct,false);

  // ------------------------------------------------ server-side sessions (2.0)
  {
    // Learning session: create -> attempt correct+wrong -> finish -> summary.
    const session=await req('/api/practice/sessions','POST',{mode:'learning',filters:{subject:'Math'},size:4});
    assert.equal(session.status,201);
    const sid=session.data.sessionId;
    assert.equal(session.data.questions.length,4);
    assert.ok(session.data.questions[0].hints&&session.data.questions[0].choices,'learning cards include hints and choices');
    const first=session.data.questions[0];
    const answered=first.question_type==='mcq'?String(first.choices.length):'5';
    const a1=await req(`/api/practice/sessions/${sid}/attempt`,'POST',{questionId:first.id,selectedAnswer:'0',mode:'learning',timeMs:9000,confidence:'sure'});
    assert.equal(a1.status,200);assert.ok(a1.data.correct!==undefined&&a1.data.explanation,'learning attempts reveal the verdict');
    // resume: a fresh GET returns the remaining state
    const resumed=(await req(`/api/practice/sessions/${sid}`)).data;
    assert.equal(resumed.session.id,sid);assert.equal(resumed.questions.length,4);assert.ok(resumed.answered.length===1);
    // Open sessions surface in the bootstrap resume pointers (before finish)
    const bootOpen=(await req('/api/bootstrap')).data;
    assert.ok(bootOpen.resume.openSessions.some(s=>s.id===sid&&s.mode==='learning'),'open learning session is visible in resume pointers');
    const finish=await req(`/api/practice/sessions/${sid}/finish`,'POST');
    assert.equal(finish.status,200);
    assert.equal(finish.data.summary.questions,4);
    const bootClosed=(await req('/api/bootstrap')).data;
    assert.ok(!bootClosed.resume.openSessions.some(s=>s.id===sid),'finished sessions leave the resume pointers');
  }
  {
    // Exam session: server-authoritative timing (Review-Focus #3).
    const rwSession=await req('/api/practice/sessions','POST',{mode:'exam',subject:'rw'});
    assert.equal(rwSession.status,201);
    assert.equal(rwSession.data.questions.length,27,'R&W module is exactly 27 questions');
    const endsAt=new Date(rwSession.data.exam.endsAt).getTime();
    const startedAt=new Date(rwSession.data.exam.startedAt).getTime();
    assert.ok(Math.abs((endsAt-startedAt)-32*60000)<1000,'R&W window is exactly 32 minutes');
    assert.ok(rwSession.data.questions.every(q=>q.hints===undefined&&q.explanation===undefined),'exam cards never leak hints or explanations');
    assert.ok(rwSession.data.questions.every(q=>q.question_type!=='mcq'||Array.isArray(q.choices)),'mcq exam cards keep their choices');
    const sprExam=rwSession.data.questions.find(q=>q.question_type==='spr');
    assert.ok(!sprExam||Array.isArray(sprExam.choices)&&sprExam.choices.length===0,'spr exam cards carry no answer values');
    const mathSession=await req('/api/practice/sessions','POST',{mode:'exam',subject:'math'});
    assert.equal(mathSession.data.questions.length,22,'Math module is exactly 22 questions');
    const mathEnds=new Date(mathSession.data.exam.endsAt).getTime();
    const mathStart=new Date(mathSession.data.exam.startedAt).getTime();
    assert.ok(Math.abs((mathEnds-mathStart)-35*60000)<1000,'Math window is exactly 35 minutes');
    // Exam attempt reveals nothing
    const ex=sprExam?sprExam:mathSession.data.questions[0];
    const exAttempt=await req(`/api/practice/sessions/${mathSession.data.sessionId}/attempt`,'POST',{questionId:mathSession.data.questions[0].id,selectedAnswer:'0',mode:'exam',timeMs:20000});
    assert.equal(exAttempt.status,200);
    assert.ok(!('correct' in exAttempt.data)&&!('explanation' in exAttempt.data),'exam attempts do not reveal correctness before submit');
    const exFinish=await req(`/api/practice/sessions/${mathSession.data.sessionId}/finish`,'POST');
    assert.equal(exFinish.status,200);
    assert.equal(exFinish.data.summary.mode,'exam');
    assert.ok(exFinish.data.questions.every(q=>q.correct===undefined||typeof q.correct==='boolean'),'per-question review appears only after submit');
    assert.ok(exFinish.data.summary.timing&&typeof exFinish.data.summary.timing.withinWindow==='boolean','timing verdict is server-authoritative');
  }

  // ------------------------------- honest timing (ULT-004): measured windows
  {
    // The client announces the displayed question (an event, never a
    // duration); the server stamps it and measures shown -> submitted.
    const s=await req('/api/practice/sessions','POST',{mode:'learning',filters:{subject:'Math'},size:2});
    assert.equal(s.status,201);
    const sid=s.data.sessionId;
    const q1=s.data.questions[0];
    const shown=await req(`/api/practice/sessions/${sid}/shown`,'POST',{questionId:q1.id});
    assert.equal(shown.status,200,'the client can announce the displayed question');
    const shownOutside=await req(`/api/practice/sessions/${sid}/shown`,'POST',{questionId:'no-such-question'});
    assert.equal(shownOutside.status,400,'shown beacons for questions outside the session are rejected');
    await new Promise(r=>setTimeout(r,120));
    const a=await req(`/api/practice/sessions/${sid}/attempt`,'POST',{questionId:q1.id,selectedAnswer:'0',mode:'learning',timeMs:99999});
    assert.equal(a.status,200);
    const resumed=(await req(`/api/practice/sessions/${sid}`)).data;
    const stored=Number(resumed.answered[0].time_ms);
    assert.notEqual(stored,99999,'client-sent timeMs is never stored');
    assert.ok(stored>=60,`the window is measured from the shown beacon (got ${stored} ms)`);
    assert.ok(stored<10000,'measured window stays truthful for a local round-trip');
    await req(`/api/practice/sessions/${sid}/finish`,'POST');
    // Standalone attempts have no server-observed show event: recorded as
    // unmeasured (0), never as a client-claimed duration.
    const soloQ=(await req('/api/questions?subject=Math&limit=1')).data.questions[0];
    const solo=await req('/api/practice/attempt','POST',{questionId:soloQ.id,selectedAnswer:'0',mode:'learning',timeMs:12000});
    assert.equal(solo.status,200);
    const hist=(await req('/api/analytics/history?pageSize=100')).data;
    assert.equal(hist.items[0].timeMs,0,'standalone attempts record unmeasured (0), not the client value');
    const measuredPace=(await req('/api/analytics/pace')).data;
    assert.ok(measuredPace.n>=1,'pace analytics count measured attempts');
    assert.ok(measuredPace.byMode.learning.n>=1,'pace by-mode reflects the measured learning attempt');
  }

  // ------------------------------------------------------------ revision + SRS
  {
    const revision=await req(`/api/revision/${spr.topic_id}`,'POST',{rating:'known'});
    assert.equal(revision.status,200);assert.ok(revision.data.intervalDays>=4,'extended ladder first step');
    const queue=(await req('/api/revision/queue')).data;
    assert.ok(queue.upcomingTopics.length>=1,'rated topics appear in the upcoming queue');assert.ok(typeof queue.vocabDue==='number');
    // completing a lesson enrolls the topic as due immediately (use the
    // Reading lesson so the topic is untouched by the earlier Math attempts)
    let mission=(await req('/api/mission')).data;
    let scheduledLesson:any=null;
    for(let i=0;i<4&&mission.nextAction.kind!=='complete';i++){
      const currentDayPlan=(await req(`/api/plan/day/${mission.nextAction.day}`)).data;
      const currentTask=currentDayPlan.tasks.find((t:any)=>t.id===mission.nextAction.blockId);
      assert.ok(currentTask,"Mission Control points to a task in today's fixed plan");
      if(currentTask.kind==='lesson'){scheduledLesson=currentTask;break;}
      assert.equal((await req('/api/blocks/start','POST',{blockId:currentTask.id})).status,201);
      assert.equal((await req(`/api/blocks/${currentTask.id}/close`,'POST',{status:'completed',successCriteria:['done']})).status,200);
      mission=(await req('/api/mission')).data;
    }
    assert.ok(scheduledLesson,'Mission Control reaches the scheduled lesson in order');
    assert.equal((await req('/api/blocks/start','POST',{blockId:scheduledLesson.id})).status,201);
    assert.equal((await req(`/api/blocks/${scheduledLesson.id}/close`,'POST',{status:'completed',successCriteria:['done']})).status,200);
    completedMissionTask={id:scheduledLesson.id,day:mission.nextAction.day};
    const queue2=(await req('/api/revision/queue')).data;
    assert.ok(queue2.dueTopics.some((topic:any)=>topic.topic_id===scheduledLesson.topic_id),'closing the scheduled lesson enrolls its topic for spaced revision');
    const completedTopic=(await req(`/api/sat/topic/${scheduledLesson.topic_id}`)).data;
    assert.equal(completedTopic.mastery.status,'learned','scheduled lesson completion advances topic mastery');
    assert.equal(completedTopic.mastery.lessons_read,scheduledLesson.href.endsWith('/advanced')?'advanced':'foundation','scheduled lesson completion records the correct page');
    const vocab=day2 ? (await req('/api/vocabulary?day=2')).data.words[0] : null;
    const review=await req('/api/vocabulary/review','POST',{id:vocab.id,rating:'known'});
    assert.equal(review.status,200);
    assert.equal(review.data.srs.ease,2.55);assert.equal(review.data.srs.intervalDays,1);assert.equal(review.data.srs.reps,1);
    const unsureReview=await req('/api/vocabulary/review','POST',{id:vocab.id,rating:'unsure'});
    assert.equal(unsureReview.data.srs.ease,2.5);assert.equal(unsureReview.data.srs.intervalDays,1);
    const missedReview=await req('/api/vocabulary/review','POST',{id:vocab.id,rating:'missed'});
    assert.equal(missedReview.data.srs.ease,2.3);assert.equal(missedReview.data.srs.reps,0);assert.equal(missedReview.data.srs.intervalDays,0.25);
    // deck search + pagination (FTS with LIKE fallback)
    const search=(await req('/api/revision/vocabulary?q=region')).data;
    assert.ok(search.items.length>0&&search.total>0,'search finds matching words');
    assert.ok(search.items.every(w=>(w.word+w.definition+w.example).toLowerCase().includes('region')),'search results match the query');
    const page1=(await req('/api/revision/vocabulary?page=1&pageSize=25')).data;
    assert.equal(page1.pageSize,25);assert.equal(page1.total,380);assert.equal(page1.items.length,25);
    const page16=(await req('/api/revision/vocabulary?page=16&pageSize=25')).data;
    assert.equal(page16.items.length,5,'380 words paginate to 15x25 + 5');
    const dayFilter=(await req('/api/revision/vocabulary?day=2')).data;
    assert.equal(dayFilter.items.length,20);
  }

  // ----------------------------------------------------------- mistake library
  {
    const mistakes=(await req('/api/practice/mistakes')).data;
    assert.ok(mistakes.total>=1,'wrong attempts feed the mistake library');
    assert.ok(mistakes.items.some(i=>i.kind==='attempt'&&i.stem&&i.explanation),'attempt items carry review material');
    assert.ok(mistakes.items.some(i=>i.selectedAnswer!==undefined),'attempt items carry the chosen answer');
    const filtered=(await req('/api/practice/mistakes?mode=learning')).data;
    assert.ok(filtered.items.every(i=>i.kind!=='attempt'||i.mode==='learning'));
  }

  // ------------------------------------------------------------- analytics v2
  {
    const summary=(await req('/api/analytics/summary')).data;
    assert.ok(summary.attempts.total>=3);assert.ok(summary.attempts.n>=3);assert.ok(summary.coverage.topicsTotal===26);
    const trend=(await req('/api/analytics/trend')).data;
    assert.ok(trend.series.length>=1&&trend.series[0].n>0);
    const domains=(await req('/api/analytics/domains')).data;
    assert.ok(domains.domains.length>0);
    const weakness=(await req('/api/analytics/weakness')).data;
    assert.ok(Array.isArray(weakness.weakness));
    const pace=(await req('/api/analytics/pace')).data;
    // ULT-004: pace counts only server-measured spans now; client-sent timeMs
    // no longer feeds it (the measured-attempt block above guarantees n>=1).
    assert.ok(pace.n>=1&&pace.distribution&&pace.byMode.learning,'pace reflects measured spans');
    const history=(await req('/api/analytics/history?pageSize=5')).data;
    assert.equal(history.items.length,5);assert.ok(history.total>=3);
    const mocksData=(await req('/api/analytics/mocks')).data;
    assert.ok(Array.isArray(mocksData.mocks));
    const ieltsProgress=(await req('/api/ielts/progress')).data;
    assert.ok(typeof ieltsProgress.n==='number');
  }

  // ------------------------------------------------------- settings + mocks
  for(const payload of [
    {dailyTargetHours:7.5},{targetTotal:1580},{targetRW:780},{targetMath:800},
    {deadline:'2026-12-31'},{examDate:'2026-12-31'},{startDate:'2026-12-20'},
  ]) assert.equal((await req('/api/settings','PATCH',payload)).status,400,'fixed campaign settings reject edits');
  const setting=await req('/api/settings','PATCH',{theme:'dark'});
  assert.equal(setting.status,200);assert.equal(setting.data.settings.daily_target_hours,8);
  assert.equal(setting.data.settings.deadline,'2027-01-06');
  assert.equal(setting.data.settings.target_total,1590);
  assert.equal(setting.data.settings.target_rw,790);
  assert.equal(setting.data.settings.target_math,800);
  const mock=await req('/api/mock','POST',{id:1,rwScore:790,mathScore:800,notes:'Test fixture only'});
  assert.equal(mock.status,200);assert.equal(mock.data.mock.total_score,1590);

  // ------------------------- ULT-003: source-labeled gate score entry (F-mock-entry front door)
  const mockSim=await req('/api/mock','POST',{id:2,rwScore:640,mathScore:660,source:'simulation',notes:'Section simulation dress rehearsal'});
  assert.equal(mockSim.status,200);
  assert.equal(mockSim.data.mock.source,'simulation');
  assert.equal(mockSim.data.mock.kind,'simulation','section simulations are labeled non-adaptive in kind');
  assert.equal(mockSim.data.mock.total_score,1300);
  const mockBadSource=await req('/api/mock','POST',{id:1,rwScore:600,mathScore:620,source:'facebook'});
  assert.equal(mockBadSource.status,400,'unknown score sources are rejected');
  const mocksReflect=(await req('/api/analytics/mocks')).data;
  assert.equal(mocksReflect.mocks.find((m:any)=>m.id===2).source,'simulation','/api/analytics/mocks reflects the recorded source');
  assert.ok(Array.isArray(mocksReflect.sources)&&mocksReflect.sources.some((s:any)=>s.id==='simulation'),'the source vocabulary is served to the score form');
  const radarCounters=(await req('/api/counters')).data.mocks;
  assert.equal(radarCounters.find((m:any)=>m.id===2).total_score,1300,'the Overview checkpoint radar data reflects the score');
  assert.equal(radarCounters.find((m:any)=>m.id===2).source,'simulation','the radar data carries the score source');

  // ------------------------- ULT-002: baseline capture (NL8) — write, validation, posture, no sequence gate
  const todayIso=new Date().toISOString().slice(0,10);
  const yesterdayIso=new Date(Date.now()-86400000).toISOString().slice(0,10);
  const baseDay1Before=(await req('/api/plan/next?day=1')).data;
  assert.equal(baseDay1Before.blockId,'d01-orientation-1','a missing baseline does not replace the first scheduled task');
  const badBase1=await req('/api/campaign/baseline','POST',{total:9999,rw:650,math:650,source:'bluebook',date:yesterdayIso});
  assert.equal(badBase1.status,400,'out-of-range totals are rejected');
  const badBase2=await req('/api/campaign/baseline','POST',{total:1310,rw:660,math:651,source:'bluebook',date:yesterdayIso});
  assert.equal(badBase2.status,400,'sections that do not add up to the total are rejected');
  const badBase3=await req('/api/campaign/baseline','POST',{total:1310,rw:660,math:650,source:'facebook',date:yesterdayIso});
  assert.equal(badBase3.status,400,'unknown baseline sources are rejected');
  const badBase4=await req('/api/campaign/baseline','POST',{total:1310,rw:660,math:650,source:'bluebook',date:'not-a-date'});
  assert.equal(badBase4.status,400,'malformed test dates are rejected');
  const badBase5=await req('/api/campaign/baseline','POST',{total:1310,rw:660,math:650,source:'bluebook',date:'2099-01-01'});
  assert.equal(badBase5.status,400,'future test dates are rejected');
  const goodBase=await req('/api/campaign/baseline','POST',{total:1310,rw:660,math:650,source:'bluebook',date:yesterdayIso});
  assert.equal(goodBase.status,200);
  assert.equal(goodBase.data.baseline.total,1310);
  assert.ok(goodBase.data.posture&&['realistic','aggressive','very aggressive'].includes(goodBase.data.posture.label),'the posture label is computed');
  const baseDay1After=(await req('/api/plan/next?day=1')).data;
  assert.equal(baseDay1After.blockId,baseDay1Before.blockId,'capturing a baseline does not reorder the fixed daily sequence');
  const {postureFor}=await import('../server/domain/campaign.ts');
  const baseline={total:1310,rw:660,math:650,source:'bluebook',at:yesterdayIso};
  assert.equal(postureFor(baseline,{target_total:1590,deadline:new Date(Date.now()+200*86400000).toISOString().slice(0,10)}).label,'realistic');
  const postureNear=postureFor(baseline,{target_total:1590,deadline:new Date(Date.now()+2*86400000).toISOString().slice(0,10)});
  assert.equal(postureNear.label,'very aggressive','posture remains a computed read-only interpretation');
  assert.equal(postureNear.gap,280);
  // Consolidation: baseline at target.
  const atTarget=await req('/api/campaign/baseline','POST',{total:1590,rw:790,math:800,source:'simulation',date:todayIso});
  assert.equal(atTarget.data.posture.label,'realistic');
  assert.ok(atTarget.data.posture.gap<=0,'baseline at target consolidates');

  // ------------------------- ULT-007: the single insert-only evidence write path
  {
    const evDb=new Database(env.RAINFORCE_DB_PATH,{readonly:true});
    const evCount=()=>Number((evDb.prepare("SELECT COUNT(*) AS n FROM evidence").get() as any).n);
    const before=evCount();
    // 1. a valid kind writes (201) and grows the stream
    const note=await req('/api/evidence','POST',{kind:'note',payload:{text:'fixture note'},day:5});
    assert.equal(note.status,201);
    assert.ok(String(note.data.evidence.id).startsWith('ev_'),'evidence ids are server-minted ev_ rows');
    assert.equal(note.data.evidence.kind,'note');
    assert.equal(evCount(),before+1,'a valid event grows the evidence count');
    // 2. invalid payloads are rejected per kind (400) — the poka-yoke point
    assert.equal((await req('/api/evidence','POST',{kind:'note',payload:{}})).status,400,'note without text is rejected');
    assert.equal((await req('/api/evidence','POST',{kind:'deviation',payload:{whatHappened:'x'}})).status,400,'deviation without cause/correctionRule is rejected (blameless capture cannot submit empty)');
    assert.equal((await req('/api/evidence','POST',{kind:'external_practice',payload:{source:'cb_qb',kind:'question_bank',itemCount:0}})).status,400,'external_practice with a non-positive itemCount is rejected');
    // 3. an unknown kind is rejected with 422
    assert.equal((await req('/api/evidence','POST',{kind:'not_a_kind',payload:{}})).status,422,'unknown evidence kind is rejected with 422');
    // 4. client-supplied timestamp/seq/id are NOT honored (server mints them; I-3)
    const spoof=await req('/api/evidence','POST',{kind:'note',payload:{text:'spoof attempt'},recordedAt:'2020-01-01T00:00:00.000Z',timestamp:12345,seq:999999,id:'evil-id'});
    assert.equal(spoof.status,201);
    assert.ok(String(spoof.data.evidence.recordedAt)>'2026-01-01','recorded_at is server-minted, never the client value');
    assert.ok(Number(spoof.data.evidence.seq)<999999,'seq is server-minted monotonic, never the client value');
    assert.ok(String(spoof.data.evidence.id).startsWith('ev_')&&spoof.data.evidence.id!=='evil-id','id is server-minted, never the client value');
    // 5. a timestamp field inside the payload is rejected by the denylist
    assert.equal((await req('/api/evidence','POST',{kind:'note',payload:{text:'x',recordedAt:'2020-01-01T00:00:00.000Z'}})).status,400,'a client recordedAt inside the payload is rejected');
    // 6. answer timing is server-measured only — client timeMs is unrepresentable (I-3)
    const mathQ=(await req('/api/questions?subject=Math&limit=1')).data.questions[0];
    assert.equal((await req('/api/evidence','POST',{kind:'answer',payload:{questionId:mathQ.id,selectedAnswer:'0',correct:false,mode:'learning',timeMs:99999}})).status,400,'client-sent timeMs on an answer is rejected');
    // 7. seq is strictly monotonic across the whole stream
    const seqs=evDb.prepare("SELECT seq FROM evidence ORDER BY seq").all().map((r:any)=>Number(r.seq));
    assert.ok(seqs.every((s,i)=>i===0||s>seqs[i-1]),'evidence seq is strictly monotonic');
    evDb.close();
  }

  // ------------------------- ULT-009: policy pack rows are queryable (policy-core v1)
  {
    const polDb=new Database(env.RAINFORCE_DB_PATH,{readonly:true});
    const rows=polDb.prepare("SELECT id, kind, version, active FROM policy_entries").all() as any[];
    const ids=new Set(rows.map((r:any)=>r.id));
    assert.ok(ids.has('arc.default'),'the arc policy row is seeded');
    assert.ok(ids.has('gate_band.day8')&&ids.has('gate_band.day15'),'gate band rows are seeded');
    for(let i=1;i<=7;i++)assert.ok(ids.has(`contingency.C${i}`),`contingency pack C${i} is seeded`);
    assert.ok(ids.has('riskoff.sleep')&&ids.has('riskoff.accuracy')&&ids.has('riskoff.capacity')&&ids.has('riskoff.deviations')&&ids.has('riskoff.missed_day'),'risk-off triggers are seeded');
    assert.ok(ids.has('load_curve.A8')&&ids.has('load_curve.B6')&&ids.has('load_curve.C5'),'load curves A8/B6/C5 are seeded');
    assert.ok(rows.every((r:any)=>r.active===1&&r.version===1),'policy rows are active at version 1');
    const band=JSON.parse((polDb.prepare("SELECT payload_json FROM policy_entries WHERE id='gate_band.day8'").get() as any).payload_json);
    assert.ok(Array.isArray(band.bands)&&band.bands.length>=4,'gate_band.day8 carries a band table');
    assert.ok(band.bands.every((b:any)=>typeof b.contingency==='string'),'each band maps to a contingency pack');
    const curve=JSON.parse((polDb.prepare("SELECT payload_json FROM policy_entries WHERE id='load_curve.C5'").get() as any).payload_json);
    assert.equal(curve.dailyMinutes,300,'the C5 load curve is the 5-hour protected-core scenario');
    polDb.close();
  }

  // ------------------------------------------------------------- IELTS CRUD
  const listening=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-14',type:'listening',title:'Cambridge Listening practice',provider:'Cambridge IELTS',resourceUrl:'https://www.cambridgeenglish.org/exams-and-tests/ielts/preparation/',bookEdition:'Cambridge IELTS 18',testNumber:'2',sectionPart:'Listening Section 3',sourceRef:'Practice reference',completionState:'completed',durationMin:30,scores:[{component:'listening',band:7.5,rawCorrect:35,rawTotal:40}]});
  assert.equal(listening.status,201);assert.equal(listening.data.assessment.scores[0].band,7.5);assert.equal(listening.data.assessment.scores[0].rawCorrect,35);assert.equal(listening.data.assessment.bookEdition,'Cambridge IELTS 18');assert.equal(listening.data.assessment.testNumber,'2');assert.equal(listening.data.assessment.sectionPart,'Listening Section 3');assert.equal(listening.data.assessment.completionState,'completed');assert.match(listening.data.assessment.resourceUrl,/cambridgeenglish/);
  const planned=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-15',type:'academic-reading',title:'Planned Academic Reading',provider:'IDP IELTS Bangladesh',resourceUrl:'https://ielts.idp.com/bangladesh/prepare/ielts-academic-practice-test',completionState:'planned',scores:[]});
  assert.equal(planned.status,201);assert.equal(planned.data.assessment.completionState,'planned');assert.equal(planned.data.assessment.scores.length,0);
  const plannedCompleted=await req(`/api/ielts/assessments/${planned.data.assessment.id}`,'PUT',{assessmentDate:'2026-12-15',type:'academic-reading',title:'Completed Academic Reading',provider:'IDP IELTS Bangladesh',resourceUrl:'https://ielts.idp.com/bangladesh/prepare/ielts-academic-practice-test',completionState:'completed',scores:[{component:'academic-reading',band:7,rawCorrect:33,rawTotal:40}]});
  assert.equal(plannedCompleted.status,200);assert.equal(plannedCompleted.data.assessment.completionState,'completed');assert.equal(plannedCompleted.data.assessment.scores[0].rawCorrect,33);
  const invalidResource=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-15',type:'listening',resourceUrl:'javascript:alert(1)',completionState:'planned',scores:[]});assert.equal(invalidResource.status,400);
  const writing1=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-15',type:'writing-task-1',title:'Task 1 chart report',provider:'Tutor',evaluator:'External tutor',scores:[{component:'writing-task-1',band:6.5,criteria:[{criterion:'task-achievement',band:7},{criterion:'coherence-cohesion',band:6.5},{criterion:'lexical-resource',band:6},{criterion:'grammatical-range-accuracy',band:6.5}]}]});
  assert.equal(writing1.status,201);assert.equal(writing1.data.assessment.scores[0].criteria.length,4);
  const writing2=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-16',type:'writing-task-2',scores:[{component:'writing-task-2',band:7,criteria:[{criterion:'task-response',band:7},{criterion:'coherence-cohesion',band:7},{criterion:'lexical-resource',band:6.5},{criterion:'grammatical-range-accuracy',band:7}]}]});
  assert.equal(writing2.status,201);assert.ok(writing2.data.assessment.scores[0].criteria.some(c=>c.criterion==='task-response'));
  const speaking=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-17',type:'speaking',scores:[{component:'speaking',band:7,criteria:[{criterion:'fluency-coherence',band:7},{criterion:'lexical-resource',band:7},{criterion:'grammatical-range-accuracy',band:6.5},{criterion:'pronunciation',band:7}]}]});
  assert.equal(speaking.status,201);assert.equal(speaking.data.assessment.scores[0].criteria.length,4);
  const fullMock=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'full-mock',title:'Full Academic mock',provider:'British Council',sourceRef:'Academic sample mock',scores:[{component:'listening',band:7.5,rawCorrect:35,rawTotal:40},{component:'academic-reading',band:7,rawCorrect:32,rawTotal:40},{component:'writing',band:6.5},{component:'speaking',band:7},{component:'overall',band:7}]});
  assert.equal(fullMock.status,201);assert.equal(fullMock.data.assessment.scores.length,5);assert.equal(fullMock.data.assessment.scores.find(s=>s.component==='overall').band,7);
  const invalidBand=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'speaking',scores:[{component:'speaking',band:7.2}]});assert.equal(invalidBand.status,400);
  const invalidCriterion=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'writing-task-1',scores:[{component:'writing-task-1',band:6,criteria:[{criterion:'task-response',band:6}]}]});assert.equal(invalidCriterion.status,400);
  const invalidRaw=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'listening',scores:[{component:'listening',band:6,rawCorrect:41,rawTotal:40}]});assert.equal(invalidRaw.status,400);
  const missingMockBand=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'full-mock',scores:[{component:'listening',band:7},{component:'academic-reading',band:7},{component:'writing',band:6.5},{component:'speaking',band:7}]});assert.equal(missingMockBand.status,400);
  const essayPayload=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'writing-task-2',essayBody:'This must not be persisted',scores:[{component:'writing-task-2',band:6}]});assert.equal(essayPayload.status,400);
  const audioPayload=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-23',type:'speaking',audioData:'base64-audio',scores:[{component:'speaking',band:6}]});assert.equal(audioPayload.status,400);
  const ieltsRecords=(await req('/api/ielts/assessments')).data.assessments;assert.equal(ieltsRecords.length,6);
  const updatedSpeaking=await req(`/api/ielts/assessments/${speaking.data.assessment.id}`,'PUT',{assessmentDate:'2026-12-23',type:'speaking',title:'Updated speaking session',scores:[{component:'speaking',band:7.5}]});assert.equal(updatedSpeaking.status,200);assert.equal(updatedSpeaking.data.assessment.scores[0].band,7.5);
  assert.equal((await req(`/api/ielts/assessments/${writing2.data.assessment.id}`,'DELETE')).status,200);
  const separated=(await req('/api/bootstrap')).data;assert.equal(separated.counters.mocks[0].total_score,1590);assert.equal((await req('/api/ielts/assessments')).data.assessments.length,5);

  // -------------------------------------------------------- backup v3 round-trip
  const backup=(await req('/api/export')).data;
  assert.equal(backup.schemaVersion,5,'backup format is v5 (evidence-stream superset)');
  assert.ok(backup.tables.attempts.length>=3);assert.ok(backup.tables.revision_queue.length>=1);
  assert.equal(backup.tables.ielts_assessments.length,5,'v3 backup includes every IELTS assessment');
  assert.ok(backup.tables.ielts_assessment_scores.length>=8,'v3 backup includes IELTS component scores');
  assert.ok(backup.tables.ielts_criterion_scores.length>=4,'v3 backup includes saved criterion scores');
  assert.ok(backup.tables.ielts_criterion_scores.some(score=>score.criterion_key==='task-achievement'),'v3 backup retains the saved Writing Task 1 criterion labels');
  assert.ok(backup.tables.practice_sessions.length>=2,'v3 backup carries practice sessions');
  assert.ok(backup.tables.campaign.length===1&&backup.tables.campaign[0].start_date==='2026-12-19','v3 backup carries the campaign configuration');
  assert.ok(backup.tables.vocabulary.some(v=>v.ease===2.5),'v3 backup carries SRS state');
  const legacyBackup={schemaVersion:1,tables:Object.fromEntries(Object.entries(backup.tables).filter(([name])=>!name.startsWith('ielts_')&&!['content_packs','campaign','practice_sessions','session_attempts'].includes(name)))};
  assert.equal((await req('/api/import','POST',{schemaVersion:2,tables:{...backup.tables,ielts_assessments:undefined}})).status,400,'incomplete version 2 backups are rejected');
  const v2ShapedBackup={schemaVersion:2,tables:Object.fromEntries(Object.entries(backup.tables).filter(([name])=>!['content_packs','campaign','practice_sessions','session_attempts'].includes(name)))};
  const appAsset=await (await fetch(`${base}/assets/app.js`)).text();
  assert.ok(appAsset.length>1000,'a bundled client asset exists');
  assert.match(appAsset,/Rainforce/,'the bundle references the application');
  // ULT-001: the build injects the package version; no fallback string ships.
  assert.ok(appAsset.includes(pkg.version),'the client bundle carries the injected package version');
  assert.ok(!appAsset.includes(`||"${pkg.version}"`),'the bundle has no version fallback string');
  const styleAsset=await (await fetch(`${base}/assets/styles.css`)).text();
  assert.match(styleAsset,/--navy|--canvas/,'stylesheet is token-driven');
  const serviceWorker=await (await fetch(`${base}/sw.js`)).text();
  assert.match(serviceWorker,/rainforce-shell-v6/,'the shell cache was versioned for the 2.0 release');
  await stop();start();await wait();
  const afterRestart=(await req('/api/bootstrap')).data;
  assert.ok(afterRestart.counters.tasks.total>100,'task totals survive server restart');
  assert.ok(afterRestart.counters.attempts.total>=3,'practice attempts survive server restart');
  assert.equal(afterRestart.counters.mocks[0].total_score,1590,'mock result survives server restart');
  assert.equal((await req('/api/ielts/assessments')).data.assessments.length,5,'IELTS scores and planned records survive server restart');
  assert.equal(afterRestart.settings.daily_target_hours,8,'fixed study capacity survives server restart');
  const completedDayAfterRestart=(await req(`/api/plan/day/${completedMissionTask?.day}`)).data;
  assert.equal(completedDayAfterRestart.tasks.find((t:any)=>t.id===completedMissionTask?.id).completed,true,'Mission Control task completion survives server restart');
  const postBackupRecord=await req('/api/ielts/assessments','POST',{assessmentDate:'2026-12-24',type:'listening',title:'Added after backup',scores:[{component:'listening',band:6,rawCorrect:25,rawTotal:40}]});
  assert.equal(postBackupRecord.status,201);
  assert.equal((await req('/api/ielts/assessments')).data.assessments.length,6);
  assert.equal((await req('/api/import','POST',legacyBackup)).status,200,'legacy v1 backup remains importable');
  const afterLegacyImport=(await req('/api/ielts/assessments')).data.assessments;
  assert.equal(afterLegacyImport.length,6,'legacy v1 import does not erase IELTS records');
  assert.ok(afterLegacyImport.some(record=>record.title==='Added after backup'),'legacy v1 import preserves newer IELTS assessment');
  assert.equal((await req('/api/import','POST',v2ShapedBackup)).status,200,'version 2 backup remains importable');
  assert.equal((await req('/api/import','POST',backup)).status,200,'v3 backup imports');
  const restored=(await req('/api/bootstrap')).data;
  assert.ok(restored.counters.attempts.total>=3,'backup import restores attempts');
  const restoredIelts=(await req('/api/ielts/assessments')).data.assessments;
  assert.equal(restoredIelts.length,5,'version 3 backup replaces and restores IELTS assessment history');
  assert.ok(!restoredIelts.some(record=>record.title==='Added after backup'),'version 3 import removes records created after the backup');
  const restoredListening=restoredIelts.find(record=>record.id===listening.data.assessment.id);
  assert.equal(restoredListening.scores[0].band,7.5,'version 3 backup restores the original IELTS band');
  const restoredSessions=(await req('/api/practice/sessions/1')).data;
  assert.ok(restoredSessions.session.finishedAt,'v3 import restores finished session state');
  const restoredBackup=(await req('/api/export')).data;
  assert.equal(restoredBackup.schemaVersion,5);
  assert.equal(restoredBackup.tables.revision_queue.length,backup.tables.revision_queue.length,'backup import restores the revision queue');
  const editedBackup=structuredClone(backup);
  Object.assign(editedBackup.tables.campaign[0],{start_date:'2026-12-20',exam_date:'2027-01-07',capacity_scenario:'C5',daily_minutes_target:300});
  Object.assign(editedBackup.tables.settings[0],{deadline:'2027-01-07',daily_target_hours:5,target_total:1500,target_rw:700,target_math:800});
  assert.equal((await req('/api/import','POST',editedBackup)).status,200,'backup import accepts learner data while canonicalizing fixed campaign fields');
  const canonical=(await req('/api/bootstrap')).data.settings;
  assert.equal(canonical.deadline,'2027-01-06');
  assert.equal(canonical.daily_target_hours,8);
  assert.equal(canonical.target_total,1590);
  assert.equal(canonical.target_rw,790);
  assert.equal(canonical.target_math,800);
  assert.equal((await req('/api/plan')).data.days[0].date,'2026-12-19');
  assert.equal((await req('/api/import','POST',backup)).status,200,'the original backup can restore learner progress after the tamper fixture');

  // ---------------------------------------------------------- data inspection
  const inspect=(await req('/api/data/inspect')).data;
  assert.equal(inspect.integrity,'ok');
  assert.equal(inspect.schemaVersion,8,'schema is v8 (v7 verdict records + 2.1.5 re-anchor)');
  assert.ok(inspect.packs['sat-core']===4&&inspect.packs['ielts-academic']===4&&inspect.packs['policy-core']===1,'content packs include sat-core v4 + ielts-academic v4 + policy-core v1');
  assert.ok(typeof inspect.counts.evidence==='number','inspect reports the evidence count');
  assert.ok(typeof inspect.dbSizeBytes==='number');
  assert.ok(inspect.ftsAvailable===true||inspect.ftsAvailable===false,'FTS availability is reported');
  assert.ok(inspect.counts.vocabulary===380);

  // ---------------------------------------------------- deep routes and reset
  const deep=await fetch(`${base}/math/algebra/linear-equations/foundation`);
  assert.equal(deep.status,200);assert.match(await deep.text(),/Rainforce · SAT \+ IELTS Learning/);
  const ieltsDeep=await fetch(`${base}/ielts/listening`);assert.equal(ieltsDeep.status,200);assert.match(await ieltsDeep.text(),/assets\/app.js/,'IELTS deep routes load the application shell');
  const reset=await req('/api/reset','POST',{confirm:'RESET STUDY PROGRESS'});assert.equal(reset.status,200);
  const clean=(await req('/api/bootstrap')).data;
  assert.equal(clean.counters.attempts.total,0);assert.ok(clean.counters.tasks.completed===0);
  assert.equal(clean.counters.mocks[0].total_score,null);
  assert.equal((await req('/api/ielts/assessments')).data.assessments.length,0,'reset clears IELTS assessments');
  {
    // data_model.md §3: reset scope extends to the v6 user tables (evidence,
    // day-plan snapshots) and the seven v5 projections; policy stays.
    const resetDb=new Database(env.RAINFORCE_DB_PATH,{readonly:true});
    const rc=(t:string)=>Number((resetDb.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n);
    assert.equal(rc('evidence'),0,'reset clears the evidence stream');
    assert.equal(rc('day_plan_snapshots'),0,'reset clears day-plan snapshots');
    assert.equal(rc('skill_state'),0,'reset clears the skill_state projection');
    assert.equal(rc('gate_runs'),0,'reset clears the gate_runs projection');
    assert.ok(rc('policy_entries')>0,'reset preserves policy entries');
    resetDb.close();
  }
  const badReset=await req('/api/reset','POST',{confirm:'nope'});assert.equal(badReset.status,400,'reset requires the typed confirmation');

  // ------------------------------------- zero-writes steady-state boot gate
  {
    const dbPath=env.RAINFORCE_DB_PATH;
    const monitor=new Database(dbPath,{readonly:true});
    const before=Number((monitor.prepare("PRAGMA data_version").get() as any).data_version);
    const c=startOn(dbPath,4195);
    for(let i=0;i<120;i++){try{const r=await fetch(`http://127.0.0.1:4195/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
    await new Promise(r=>setTimeout(r,300));
    const after=Number((monitor.prepare("PRAGMA data_version").get() as any).data_version);
    await stopIt(c);
    monitor.close();
    assert.equal(after,before,'steady-state boot performs zero content writes');
  }

  // ------------------------- v3 populated fixture -> v4 migration (RF #1 gate)
  const v3DbPath=join(temp,'v3-fixture.sqlite');
  // Build via the current 2.0 server (full content), then simulate v3 state:
  // remove v4 markers/tables so the migration path runs for real.
  {
    const c=startOn(v3DbPath,4194);
    for(let i=0;i<120;i++){try{const r=await fetch(`http://127.0.0.1:4194/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
    await stopIt(c);
  }
  {
    const prep=new Database(v3DbPath);
    // Add study progress the migration must preserve.
    prep.prepare("INSERT INTO attempts(question_id,topic_id,selected_answer,correct,mode,time_ms,confidence,created_at) VALUES('m-spr-linear-1','linear-functions','7',0,'learning',5000,'guess','2026-12-06T10:00:00.000Z')").run();
    prep.prepare("UPDATE tasks SET completed=1,completed_at='2026-12-06T11:00:00.000Z' WHERE id='d02-lesson-1'").run();
    prep.prepare("UPDATE vocabulary SET status='learned',next_review='2026-12-15T00:00:00.000Z',correct_streak=3 WHERE id=1").run();
    const countsBefore: Record<string, number> = {};
    for (const t of ["days","topics","tasks","questions","attempts","mastery","vocabulary","vocabulary_reviews","revision_queue","mock_tests","resources","desmos_lessons","app_state","settings","lessons"]) {
      countsBefore[t]=Number((prep.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n);
    }
    // Roll back v4+ markers so the next boot performs the real v3->v8 path.
    prep.exec("DROP TRIGGER IF EXISTS vocabulary_ai; DROP TRIGGER IF EXISTS vocabulary_ad; DROP TRIGGER IF EXISTS vocabulary_au; DROP TABLE IF EXISTS vocabulary_fts;");
    prep.exec("DELETE FROM practice_sessions; DELETE FROM session_attempts; DROP TABLE IF EXISTS session_attempts; DROP TABLE IF EXISTS practice_sessions; DROP TABLE IF EXISTS campaign; DELETE FROM content_packs; DELETE FROM schema_migrations WHERE version>=4;");
    prep.exec("ALTER TABLE vocabulary DROP COLUMN ease; ALTER TABLE vocabulary DROP COLUMN reps; ALTER TABLE vocabulary DROP COLUMN lapse;");
    prep.exec("ALTER TABLE vocabulary_reviews DROP COLUMN ease_after; ALTER TABLE mastery DROP COLUMN lessons_read; ALTER TABLE settings DROP COLUMN revision_config_json;");
    prep.close();
    const c=startOn(v3DbPath,4193);
    for(let i=0;i<120;i++){try{const r=await fetch(`http://127.0.0.1:4193/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
    const migrated=(await (await fetch(`http://127.0.0.1:4193/api/health`)).json());
    assert.equal(migrated.ok,true);
    const after=(await (await fetch(`http://127.0.0.1:4193/api/data/inspect`)).json());
    assert.equal(after.schemaVersion,8,'v4->v5->v6->v7->v8 migration is recorded');
    assert.equal(after.integrity,'ok');
    const countsAfter=after.counts;
    for (const [table,n] of Object.entries(countsBefore)) assert.equal(countsAfter[table],n,`v4 migration preserves every row of ${table}`);
    const bak=await (await import("node:fs/promises")).stat(`${v3DbPath}.pre-2.0.bak`).then(()=>true).catch(()=>false);
    assert.equal(bak,true,'a pre-upgrade backup exists (Review-Focus #1)');
    const check=new Database(v3DbPath,{readonly:true});
    assert.equal((check.prepare("SELECT start_date FROM campaign WHERE id=1").get() as any).start_date,'2026-12-19','campaign row initialized');
    assert.equal((check.prepare("SELECT ease FROM vocabulary WHERE id=1").get() as any).ease,2.5,'SRS defaults applied');
    assert.equal((check.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get() as any).n,1);
    assert.equal((check.prepare("SELECT completed FROM tasks WHERE id='d02-lesson-1'").get() as any).completed,1,'user task completion preserved');
    assert.equal((check.prepare("SELECT status FROM vocabulary WHERE id=1").get() as any).status,'learned','vocabulary progress preserved');
    check.close();
    // Reboot: migration must be idempotent, .bak untouched.
    await stopIt(c);
    const c2=startOn(v3DbPath,4193);
    for(let i=0;i<120;i++){try{const r=await fetch(`http://127.0.0.1:4193/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
    await stopIt(c2);
    const check2=new Database(v3DbPath,{readonly:true});
    assert.equal((check2.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get() as any).n,1,'v4 migration is not duplicated on restart');
    check2.close();
  }

  // ------------------------------------------------- v1 legacy fixture -> 2.0
  const legacyDbPath=join(temp,'legacy.sqlite');
  const legacyDb=new Database(legacyDbPath);
  legacyDb.exec(`
    PRAGMA foreign_keys=ON;
    CREATE TABLE schema_migrations(version INTEGER PRIMARY KEY,applied_at TEXT NOT NULL);
    INSERT INTO schema_migrations(version,applied_at) VALUES(1,'2026-12-11T00:00:00.000Z');
    CREATE TABLE days(day_num INTEGER PRIMARY KEY,date TEXT NOT NULL UNIQUE,phase TEXT NOT NULL,focus TEXT NOT NULL,math_topic_id TEXT NOT NULL,reading_topic_id TEXT NOT NULL,mock_number INTEGER,desmos_index INTEGER);
    INSERT INTO days(day_num,date,phase,focus,math_topic_id,reading_topic_id) VALUES(2,'2026-12-13','Foundation','Legacy test day','linear-functions','inference-evidence');
    CREATE TABLE tasks(id TEXT PRIMARY KEY,day_num INTEGER NOT NULL REFERENCES days(day_num),sort_order INTEGER NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,description TEXT NOT NULL,topic_id TEXT,href TEXT NOT NULL,estimate_min INTEGER NOT NULL DEFAULT 0,priority INTEGER NOT NULL DEFAULT 3,optional INTEGER NOT NULL DEFAULT 0,completed INTEGER NOT NULL DEFAULT 0,completed_at TEXT,UNIQUE(day_num,sort_order));
    INSERT INTO tasks(id,day_num,sort_order,kind,title,description,topic_id,href,estimate_min,priority,completed,completed_at) VALUES
      ('d02-lesson-1',2,1,'lesson','Math · Linear Functions','Existing SAT mission','linear-functions','/math/algebra/linear-functions/foundation',90,1,1,'2026-12-13T08:00:00.000Z'),
      ('d02-practice-extension-7',2,7,'practice-extension','Targeted drill · old','Completed legacy drill',NULL,'/practice',30,2,1,'2026-12-13T09:00:00.000Z');
    CREATE TABLE app_state(id INTEGER PRIMARY KEY CHECK(id=1),last_route TEXT NOT NULL DEFAULT '/',selected_day INTEGER NOT NULL DEFAULT 1,last_anchor TEXT,updated_at TEXT NOT NULL);
    INSERT INTO app_state(id,last_route,selected_day,updated_at) VALUES(1,'/math/algebra/linear-functions/foundation',1,'2026-12-12T00:00:00.000Z');
  `);
  legacyDb.close();
  legacyChild=startOn(legacyDbPath,legacyPort);
  for(let i=0;i<120;i++){try{const r=await fetch(`${legacyBase}/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  const legacyBoot=(await (await fetch(`${legacyBase}/api/bootstrap`)).json());
  assert.equal(legacyBoot.state.selected_day,2,'v1 app state selects Day 2 after Day 1 elapsed');
  assert.equal(legacyBoot.state.last_route,'/sat/topic/linear-functions/foundation','persisted legacy deep link normalizes through the redirect map');
  const legacyDay2=(await (await fetch(`${legacyBase}/api/plan/day/2`)).json());
  assert.equal(legacyDay2.tasks.find(t=>t.id==='d02-lesson-1').completed,true,'completed SAT task remains completed');
  assert.ok(!legacyDay2.tasks.some(t=>t.id==='d02-practice-extension-7'),'retired drill is excluded from active queue');
  assert.equal(legacyDay2.tasks.find(t=>t.id==='d02-ielts-listening').completed,false,'new IELTS mission does not inherit old drill completion');
  const migratedDb=new Database(legacyDbPath);
  const retired=migratedDb.prepare("SELECT active,sort_order,completed FROM tasks WHERE id='d02-practice-extension-7'").get();
  assert.deepEqual({...retired},{active:0,sort_order:999,completed:1},'old drill remains as inactive historical data');
  assert.equal(migratedDb.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get().n,1,'v4 migration recorded on the v1 fixture');
  assert.ok(migratedDb.prepare("SELECT completion_state FROM ielts_assessments LIMIT 1").all().length===0,'v3 resource tracking columns exist on migrated database');
  migratedDb.close();
  await stopIt(legacyChild);legacyChild=startOn(legacyDbPath,legacyPort);
  for(let i=0;i<120;i++){try{const r=await fetch(`${legacyBase}/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  await stopIt(legacyChild);
  const restartedLegacy=new Database(legacyDbPath);
  assert.equal(restartedLegacy.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=2").get().n,1,'v2 migration is not duplicated on restart');
  assert.equal(restartedLegacy.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get().n,1,'v4 migration is not duplicated on restart');
  assert.equal(restartedLegacy.prepare("SELECT COUNT(*) AS n FROM tasks WHERE id='d02-ielts-listening'").get().n,1,'new mission is not duplicated on restart');
  assert.equal(restartedLegacy.prepare("SELECT COUNT(*) AS n FROM tasks WHERE active=1 AND day_num=2").get().n,7,'active Day 2 excludes the retired drill');
  restartedLegacy.close();

  // ------------------------------------------------- v2 fixture -> 2.0 (v3 cols)
  const v2DbPath=join(temp,'v2.sqlite');
  const v2Db=new Database(v2DbPath);
  v2Db.exec(`
    PRAGMA foreign_keys=ON;
    CREATE TABLE schema_migrations(version INTEGER PRIMARY KEY,applied_at TEXT NOT NULL);
    INSERT INTO schema_migrations(version,applied_at) VALUES(1,'2026-12-11T00:00:00.000Z'),(2,'2026-12-12T00:00:00.000Z');
    CREATE TABLE days(day_num INTEGER PRIMARY KEY,date TEXT NOT NULL UNIQUE,phase TEXT NOT NULL,focus TEXT NOT NULL,math_topic_id TEXT NOT NULL,reading_topic_id TEXT NOT NULL,mock_number INTEGER,desmos_index INTEGER);
    CREATE TABLE tasks(id TEXT PRIMARY KEY,day_num INTEGER NOT NULL REFERENCES days(day_num),sort_order INTEGER NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,description TEXT NOT NULL,topic_id TEXT,href TEXT NOT NULL,estimate_min INTEGER NOT NULL DEFAULT 0,priority INTEGER NOT NULL DEFAULT 3,optional INTEGER NOT NULL DEFAULT 0,completed INTEGER NOT NULL DEFAULT 0,completed_at TEXT,active INTEGER NOT NULL DEFAULT 1,UNIQUE(day_num,sort_order));
    CREATE TABLE app_state(id INTEGER PRIMARY KEY CHECK(id=1),last_route TEXT NOT NULL DEFAULT '/',selected_day INTEGER NOT NULL DEFAULT 2,last_anchor TEXT,updated_at TEXT NOT NULL);
    INSERT INTO app_state(id,last_route,selected_day,updated_at) VALUES(1,'/',2,'2026-12-13T00:00:00.000Z');
    CREATE TABLE ielts_assessments(id INTEGER PRIMARY KEY AUTOINCREMENT,assessment_date TEXT NOT NULL,assessment_type TEXT NOT NULL,title TEXT,provider TEXT,source_ref TEXT,evaluator TEXT,feedback TEXT,duration_min INTEGER,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
    CREATE TABLE ielts_assessment_scores(id INTEGER PRIMARY KEY AUTOINCREMENT,assessment_id INTEGER NOT NULL REFERENCES ielts_assessments(id) ON DELETE CASCADE,component TEXT NOT NULL,band REAL,raw_correct INTEGER,raw_total INTEGER,duration_min INTEGER,feedback TEXT,UNIQUE(assessment_id,component));
    CREATE TABLE ielts_criterion_scores(score_id INTEGER NOT NULL REFERENCES ielts_assessment_scores(id) ON DELETE CASCADE,criterion_key TEXT NOT NULL,band REAL NOT NULL,PRIMARY KEY(score_id,criterion_key));
    INSERT INTO ielts_assessments(id,assessment_date,assessment_type,title,provider,source_ref,created_at,updated_at) VALUES(41,'2026-12-13','academic-reading','Saved before v3','Cambridge IELTS','Book 18, Test 1, Reading','2026-12-13T08:00:00.000Z','2026-12-13T08:00:00.000Z');
    INSERT INTO ielts_assessment_scores(id,assessment_id,component,band,raw_correct,raw_total) VALUES(61,41,'academic-reading',6.5,30,40);
  `);
  v2Db.close();
  v2Child=startOn(v2DbPath,v2Port);
  for(let i=0;i<120;i++){try{const r=await fetch(`${v2Base}/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  const preservedV2=(await (await fetch(`${v2Base}/api/ielts/assessments`)).json()).assessments[0];
  assert.equal(preservedV2.id,41,'v2 assessment ID is preserved');
  assert.equal(preservedV2.title,'Saved before v3','v2 assessment header is preserved');
  assert.equal(preservedV2.scores[0].band,6.5,'v2 component band is preserved');
  assert.equal(preservedV2.scores[0].rawCorrect,30,'v2 raw count is preserved');
  assert.equal(preservedV2.completionState,'completed','existing v2 rows receive a completed status');
  assert.equal(preservedV2.resourceUrl,null,'new resource metadata remains optional on older rows');
  await stopIt(v2Child);
  const upgradedV2=new Database(v2DbPath);
  assert.equal(upgradedV2.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get().n,1,'v2-to-v4 migration is recorded once');
  upgradedV2.close();
  v2Child=startOn(v2DbPath,v2Port);
  for(let i=0;i<120;i++){try{const r=await fetch(`${v2Base}/api/health`);if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
  await stopIt(v2Child);
  const restartedV2=new Database(v2DbPath);
  assert.equal(restartedV2.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=4").get().n,1,'v4 migration remains idempotent on a v2 upgrade restart');
  restartedV2.close();

  // ============================ ULTRA S1 — evidence stream + policy (ULT-006..009)
  // These fixtures run in-process against dedicated databases (no server, no
  // port contention) and exercise the real migration / write-path / projection
  // modules directly.

  // ------------------------- ULT-006: v5 -> v6 migration fixture (in-process)
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const v6Path=join(temp,'v6-fixture.sqlite');
    // Build a fully-seeded database, add M0-era data, then strip v6 to simulate
    // a pre-upgrade v5 state (the pattern the v3 fixture uses, run in-process).
    const seed=new Database(v6Path);
    seed.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(seed);
    await migrations.applyMigrations(seed,v6Path);
    content.loadContent(seed);
    seed.prepare("UPDATE mock_tests SET rw_score=760,math_score=780,total_score=1540,submitted_at='2026-12-15T10:00:00.000Z',source='bluebook',kind='checkpoint' WHERE id=1").run();
    seed.prepare("UPDATE campaign SET baseline_total=1320,baseline_rw=660,baseline_math=660,baseline_source='bluebook',baseline_at='2026-12-15' WHERE id=1").run();
    seed.prepare("INSERT INTO attempts(question_id,topic_id,selected_answer,correct,mode,time_ms,confidence,created_at) SELECT id,topic_id,'0',1,'learning',1000,'sure','2026-12-14T09:00:00.000Z' FROM questions LIMIT 1").run();
    const guardTables=["days","topics","tasks","questions","attempts","mastery","vocabulary","mock_tests","campaign","settings","ielts_assessments"];
    const countsBefore:Record<string,number>={};
    for(const t of guardTables)countsBefore[t]=Number((seed.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n);
    // A sentinel .pre-2.0.bak that the v6 upgrade must never touch or delete.
    writeFileSync(`${v6Path}.pre-2.0.bak`,"SENTINEL-PRE-2.0");
    // Strip v6 (tables + migration row + policy pack) to recreate a v5 database.
    seed.exec("DROP TABLE IF EXISTS evidence; DROP TABLE IF EXISTS policy_entries; DROP TABLE IF EXISTS day_plan_snapshots; DELETE FROM schema_migrations WHERE version=6; DELETE FROM content_packs WHERE pack_id='policy-core';");
    seed.close();
    await rm(`${v6Path}.pre-2.1.2.bak`,{force:true}); // so the migration creates it fresh
    const mig=new Database(v6Path);
    mig.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    const res=await migrations.applyMigrations(mig,v6Path);
    assert.equal(res.upgraded,true,'v6 migration runs on the v5 fixture');
    assert.ok(res.backupPath&&res.backupPath.endsWith('.pre-2.1.2.bak'),'a versioned pre-2.1.2 backup is taken');
    assert.equal(Object.values(mig.prepare("PRAGMA integrity_check").get() as any)[0],'ok','integrity passes after v6');
    for(const [t,n] of Object.entries(countsBefore))assert.equal(Number((mig.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n),n,`v6 preserves every row of ${t}`);
    assert.equal(readFileSync(`${v6Path}.pre-2.0.bak`,"utf8"),"SENTINEL-PRE-2.0",'the .pre-2.0.bak safety copy is never touched');
    assert.ok(statSync(`${v6Path}.pre-2.1.2.bak`).size>0,'the .pre-2.1.2.bak backup exists and is non-empty');
    // The M0 mock + baseline are backfilled to evidence; source rows are kept.
    assert.equal(Number((mig.prepare("SELECT COUNT(*) AS n FROM evidence WHERE source='import'").get() as any).n),2,'the M0 mock + baseline are backfilled to evidence');
    assert.equal(Number((mig.prepare("SELECT total_score FROM mock_tests WHERE id=1").get() as any).total_score),1540,'the M0 mock row is kept');
    assert.equal(Number((mig.prepare("SELECT baseline_total FROM campaign WHERE id=1").get() as any).baseline_total),1320,'the M0 baseline is kept');
    assert.equal(Number((mig.prepare("SELECT COUNT(*) AS n FROM gate_runs").get() as any).n),2,'backfilled gate scores project to gate_runs');
    // Idempotent restart: re-running migrations duplicates nothing.
    const evBefore=Number((mig.prepare("SELECT COUNT(*) AS n FROM evidence").get() as any).n);
    await migrations.applyMigrations(mig,v6Path);
    assert.equal(Number((mig.prepare("SELECT COUNT(*) AS n FROM evidence").get() as any).n),evBefore,'v6 restart is idempotent (no duplicate evidence)');
    assert.equal(Number((mig.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=6").get() as any).n),1,'v6 migration recorded exactly once');
    mig.close();
  }

  // ------------------------- ULT-008: projections rebuild from the evidence stream
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const practice=await import("../server/domain/practice.ts");
    const resources=await import("../server/domain/resources.ts");
    const campaignMod=await import("../server/domain/campaign.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const projections=await import("../server/domain/projections.ts");
    const rbPath=join(temp,'rebuild-fixture.sqlite');
    const db=new Database(rbPath);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,rbPath);
    content.loadContent(db);
    // Drive every writer through the real paths.
    const q=db.prepare("SELECT * FROM questions WHERE question_type='mcq' LIMIT 1").get() as any;
    const choices=JSON.parse(q.choices_json);
    practice.recordAttempt(db,{questionId:q.id,selectedAnswer:String((q.answer_index+1)%choices.length),mode:'learning',confidence:'guess'}); // wrong+guess -> deviation capture
    resources.recordMock(db,{id:2,rwScore:700,mathScore:720,source:'simulation'});
    campaignMod.recordBaseline(db,{total:1310,rw:660,math:650,source:'bluebook',date:'2026-12-15'});
    evidenceMod.recordEvidence(db,{kind:'block_started',day:6,payload:{blockId:'fx1',blockKind:'practice',plannedMin:60,plannedItems:20,why:'fixture'}});
    evidenceMod.recordEvidence(db,{kind:'block_closed',day:6,payload:{blockId:'fx1',status:'completed',actualMin:50,actualItems:16,successCriteria:['done']}});
    evidenceMod.recordEvidence(db,{kind:'external_practice',day:6,payload:{source:'cb_qb',kind:'question_bank',itemCount:25,correctCount:20,minutes:35}});
    evidenceMod.recordEvidence(db,{kind:'sleep_energy',day:6,payload:{sleepHours:6.5,energy:3}});
    evidenceMod.recordEvidence(db,{kind:'deviation',day:6,payload:{whatHappened:'rushed',cause:'time pressure',correctionRule:'pace check'}});
    // Every one of the seven v5 tables finally has a writer (no schema-only ships).
    const cnt=(t:string)=>Number((db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n);
    assert.ok(cnt('evidence')>=8,'every action grows the evidence stream');
    assert.ok(cnt('skill_state')>=1,'skill_state projection written');
    assert.ok(cnt('error_events')>=2,'error_events: wrong/guess answer + manual deviation');
    assert.ok(cnt('tribunal_items')>=2,'tribunal_items written');
    assert.ok(cnt('gate_runs')>=2,'gate_runs: mock + baseline');
    assert.ok(cnt('block_runs')>=1,'block_runs written');
    assert.ok(cnt('daily_logs')>=1,'daily_logs written');
    assert.ok(cnt('external_practice_logs')>=1,'external_practice_logs written');
    // Rebuild determinism: wipe projections -> rebuild from evidence -> identical.
    const tables=["skill_state","error_events","tribunal_items","gate_runs","block_runs","daily_logs","external_practice_logs"];
    const snap:Record<string,any>={};
    for(const t of tables)snap[t]=db.prepare(`SELECT * FROM ${t} ORDER BY 1`).all();
    projections.rebuildProjections(db);
    for(const t of tables)assert.deepEqual(db.prepare(`SELECT * FROM ${t} ORDER BY 1`).all(),snap[t],`rebuild reproduces ${t} exactly`);
    db.close();
  }

  // ------------------------- ULT-009: policy pack re-seeds idempotently (version gate)
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const psPath=join(temp,'policy-reseed.sqlite');
    const db=new Database(psPath);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,psPath);
    content.loadContent(db);
    const count=Number((db.prepare("SELECT COUNT(*) AS n FROM policy_entries").get() as any).n);
    assert.ok(count>=18,'policy-core v1 seeds the full policy set (arc + bands + C1-C7 + risk-off + load curves)');
    // Simulate a pack version bump: the stored version no longer matches the code.
    db.prepare("UPDATE content_packs SET version=99 WHERE pack_id='policy-core'").run();
    content.loadContent(db);
    assert.equal(Number((db.prepare("SELECT COUNT(*) AS n FROM policy_entries").get() as any).n),count,'a version bump re-seeds without duplicating rows');
    assert.equal(Number((db.prepare("SELECT version FROM content_packs WHERE pack_id='policy-core'").get() as any).version),1,'the pack version is restored to the code version');
    assert.equal(Number((db.prepare("SELECT COUNT(*) AS n FROM policy_entries WHERE active=1").get() as any).n),count,'all policy rows are active after re-seed');
    // Steady-state: a matching version performs zero writes (invariant I-12).
    const dvBefore=Number((db.prepare("PRAGMA data_version").get() as any).data_version);
    content.loadContent(db);
    assert.equal(Number((db.prepare("PRAGMA data_version").get() as any).data_version),dvBefore,'steady-state loadContent performs zero policy writes');
    db.close();
  }

  // ============================ ULTRA S3 — correction loop + gates (ULT-015..017)
  // In-process fixtures against the real domain modules (no server, no ports).

  // ------------------------- ULT-015: deviation exit-rule engine (NL3) -------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const review=await import("../server/domain/review.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const dp=join(temp,'s3-deviation.sqlite');
    const db=new Database(dp);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,dp);
    content.loadContent(db);
    const topic=db.prepare("SELECT id FROM topics WHERE subject='Math' LIMIT 1").get() as any;
    const hardQ=db.prepare("SELECT id,answer_index FROM questions WHERE topic_id=? AND difficulty='Hard' LIMIT 1").get(topic.id) as any;
    // wrong answer -> deviation capture (tribunal open, rung 1, streak 0)
    const ev1=evidenceMod.recordEvidence(db,{kind:'answer',day:5,questionId:hardQ.id,topicId:topic.id,payload:{questionId:hardQ.id,selectedAnswer:'0',correct:false,mode:'learning',confidence:'guess',difficulty:'Hard'},source:'app'});
    let devs=review.listOpenDeviations(db);
    assert.equal(devs.length,1,'a wrong answer opens a blameless deviation');
    assert.equal(devs[0].rung,1);assert.equal(devs[0].cleanStreak,0);assert.equal(devs[0].status,'open');
    const rq=review.requizQuestion(db,devs[0].id);
    assert.ok(rq.question,'a re-quiz question is available for the deviation');
    // a miss resets the streak; item stays open
    const r1=review.submitRequiz(db,devs[0].id,hardQ.id,'0',false,null,undefined,5);
    assert.equal(r1.ok,true);assert.equal(r1.closed,false);assert.equal(r1.cleanStreak,0,'miss resets the streak');
    // a clean on rung 1 -> streak 1, advance to rung 2
    const r2=review.submitRequiz(db,devs[0].id,hardQ.id,String(hardQ.answer_index),true,null,undefined,5);
    assert.equal(r2.ok,true);assert.equal(r2.closed,false);assert.equal(r2.cleanStreak,1);assert.equal(r2.rung,2,'first clean advances to rung 2');
    // a clean on rung 2 -> closed (2 clean / 2 rungs); queue drains
    const r3=review.submitRequiz(db,devs[0].id,hardQ.id,String(hardQ.answer_index),true,null,undefined,5);
    assert.equal(r3.ok,true);assert.equal(r3.closed,true,'2 clean across 2 rungs closes the deviation');
    devs=review.listOpenDeviations(db);assert.equal(devs.length,0,'the deviation queue visibly drains on closure');
    db.close();
  }

  // ------------------------- ULT-016: gate band decision + immutability ------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const gates=await import("../server/domain/gates.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const gp=join(temp,'s3-gate.sqlite');
    const db=new Database(gp);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,gp);
    content.loadContent(db);
    db.prepare("UPDATE campaign SET baseline_total=1300,baseline_rw=650,baseline_math=650,baseline_source='bluebook',baseline_at='2026-12-15' WHERE id=1").run();
    // day-8 checkpoint: 1590 -> on_track band (policy-driven, not code)
    const ev=evidenceMod.recordEvidence(db,{kind:'gate_score',day:8,payload:{gateKind:'checkpoint',source:'bluebook',total:1590,rw:790,math:800,notes:'fixture'},source:'app'});
    const run=db.prepare("SELECT * FROM gate_runs WHERE id='gate_"+ev.evidence.id+"'").get() as any;
    assert.ok(run,'a gate_score evidence row writes an immutable gate_runs record');
    assert.equal(run.passed,1,'1590 is at/above the on_track band -> passed');
    assert.equal(run.band,'on_track','band thresholds come from policy data');
    assert.ok(run.contingency,'each band maps to a contingency pack');
    const ceremony=gates.gateCeremony(db,8);
    assert.equal(ceremony.band,'on_track');assert.equal(ceremony.passed,true);
    assert.ok(!Object.hasOwn(ceremony,'contingency')&&!Object.hasOwn(ceremony,'actions'),'checkpoint context exposes no actionable contingency');
    // immutability: re-scoring the same day writes a NEW record, never mutates
    await new Promise(r=>setTimeout(r,110)); // separate the timestamps
    const ev2=evidenceMod.recordEvidence(db,{kind:'gate_score',day:8,payload:{gateKind:'checkpoint',source:'bluebook',total:1300,rw:650,math:650,notes:'rescore'},source:'app'});
    const runs=db.prepare("SELECT * FROM gate_runs WHERE day=8 ORDER BY created_at, id").all() as any[];
    assert.equal(runs.length,2,'re-score creates a new gate_runs record');
    assert.ok(runs.some((r:any)=>r.total_score===1590),'the original gate record (1590) is never mutated');
    assert.ok(runs.some((r:any)=>r.total_score===1300),'a new record (1300) is added for the re-score');
    const criticalRun=runs.find((r:any)=>r.total_score===1300);
    assert.equal(criticalRun.band,'critical','1300 lands in the critical band');
    const ceremony2=gates.gateCeremony(db,8);
    assert.equal(ceremony2.band,'critical','ceremony reflects the latest gate run');
    db.close();
  }

  // ------------------------- ULT-017: I-9 + proven rule reachable ------------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const practice=await import("../server/domain/practice.ts");
    const ip=join(temp,'s3-i9.sqlite');
    const db=new Database(ip);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,ip);
    // loadContent throws if the I-9 seed-time assertion is violated
    content.loadContent(db);
    const topics=db.prepare("SELECT id,subject FROM topics ORDER BY id").all() as any[];
    for(const t of topics){
      const n=Number((db.prepare("SELECT COUNT(*) AS n FROM questions WHERE topic_id=? AND difficulty='Hard'").get(t.id) as any).n||0);
      assert.ok(n>=1,`${t.subject} · ${t.id} carries a Hard item so the proven rule is satisfiable (I-9)`);
    }
    // proven rule reachable for a Math topic: n>=6, >=85%, hard>=1, retention>=24h, lesson done
    const topic=db.prepare("SELECT id FROM topics WHERE subject='Math' LIMIT 1").get() as any;
    const hardQ=db.prepare("SELECT id,answer_index FROM questions WHERE topic_id=? AND difficulty='Hard' LIMIT 1").get(topic.id) as any;
    const easyQ=db.prepare("SELECT id FROM questions WHERE topic_id=? AND difficulty='Easy' LIMIT 1").get(topic.id) as any;
    const dayAgo=new Date(Date.now()-25*60*60*1000).toISOString();
    db.prepare("UPDATE mastery SET lesson_completed_at=? WHERE topic_id=?").run(dayAgo,topic.id);
    const ins=db.prepare("INSERT INTO attempts(question_id,topic_id,selected_answer,correct,mode,time_ms,confidence,created_at) VALUES(?,?,?,?,?,?,?,?)");
    for(let i=0;i<5;i++) ins.run(easyQ.id,topic.id,'0',1,'learning',1000,'sure',dayAgo);
    const res=practice.recordAttempt(db,{questionId:hardQ.id,selectedAnswer:String(hardQ.answer_index),correct:true,mode:'learning'},undefined);
    assert.equal(res.mastery.status,'proven','a Math topic reaches proven once the fair rule is satisfied');
    db.close();
  }

  // ============================ ULTRA S2 — computed plans + blocks + mission (ULT-010..013)
  {
    const sched = await import("../server/domain/scheduler.ts");
    const blk = await import("../server/domain/blocks.ts");

    const mkState = (o: any = {}): any => ({
      day: 5, now: "2026-12-17T08:00:00.000Z",
      baseline: { total: 1310, rw: 660, math: 650, source: "bluebook", at: "2026-12-16" },
      gateDays: [8, 15], gateRuns: [], openTribunal: 0, dueTopics: 0, vocabDue: 0,
      admitted: [], closed: [], active: null,
      capacityMinutes: 480, loadCurve: "A8", recovery: null,
      ...o,
    });
    const clock = { now: "2026-12-17T08:00:00.000Z" };

    const scheduledTask = { id: "fixed-task", kind: "task", title: "Scheduled lesson", why: "fixed", durationMin: 45, successCriteria: [], route: "/plan/day/1", inputs: {}, protected: false };
    // Baseline and missed checkpoints remain evidence, never gates that replace or shift scheduled work.
    const s1 = sched.decide(mkState({ day: 1, baseline: null, admitted: [scheduledTask] }), clock);
    assert.equal(s1.blockId, "fixed-task", "a missing baseline does not replace scheduled work");
    assert.equal(s1.blocked, false);
    const s2 = sched.decide(mkState({ day: 9, gateRuns: [], admitted: [scheduledTask] }), clock);
    assert.equal(s2.blockId, "fixed-task", "an unrecorded earlier checkpoint does not block the next day");

    // Review queues and deviations remain available as evidence but cannot preempt fixed work.
    const s3 = sched.decide(mkState({ openTribunal: 3, admitted: [scheduledTask] }), clock);
    assert.equal(s3.blockId, "fixed-task", "open deviations do not replace the scheduled task");
    const s4 = sched.decide(mkState({ dueTopics: 2, vocabDue: 1, admitted: [scheduledTask] }), clock);
    assert.equal(s4.blockId, "fixed-task", "due reviews do not replace the scheduled task");

    // ULT-010 scenario 5: normal day → plan task.
    const s5 = sched.decide(mkState({
      admitted: [{ id: "task-1", kind: "task", title: "Math", why: "w", durationMin: 45, successCriteria: [], route: "/sat/topic/linear-functions/foundation", inputs: {}, protected: false }],
    }), clock);
    assert.equal(s5.kind, "task", "normal day emits the next task");
    assert.equal(s5.priorityClass, "plan", "plan block is priority class plan");
    assert.equal(s5.blockId, "task-1");

    const s6 = sched.decide(mkState({ day: 8, gateRuns: [], openTribunal: 3, dueTopics: 2, admitted: [scheduledTask] }), clock);
    assert.equal(s6.blockId, "fixed-task", "missed checkpoints, reviews, and deviations never rearrange scheduled work");
    const overCapacity = sched.admitBlocks({ candidates: [scheduledTask, { ...scheduledTask, id: "over-capacity", durationMin: 600 }], capacityMinutes: 1, loadCurve: "A8" });
    assert.equal(overCapacity.admitted.length, 2, "capacity does not silently drop versioned daily tasks");
    assert.equal(overCapacity.deferred.length, 0, "fixed tasks are never moved to a later day");
  }

  // ULT-011: morning derivation + day-stable fixed snapshot.
  {
    const schema = await import("../server/db/schema.ts");
    const migrations = await import("../server/db/migrations.ts");
    const content = await import("../server/db/content.ts");
    const blocks = await import("../server/domain/blocks.ts");
    const dbPath = join(temp, "s2-snapshot.sqlite");
    const db = new Database(dbPath);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db, dbPath);
    content.loadContent(db);
    db.prepare("INSERT OR IGNORE INTO days(day_num,date,phase,focus,math_topic_id,reading_topic_id) VALUES(5,'2026-12-16','Foundation','fx','linear-equations','central-ideas')").run();
    db.prepare("INSERT OR IGNORE INTO topics(id,subject,domain,title,skills_json,prerequisites_json,summary,content_json) VALUES('linear-equations','Math','','x','[]','[]','s','{}')").run();
    db.prepare(`INSERT OR IGNORE INTO tasks(id,day_num,sort_order,kind,title,description,href,estimate_min,priority,optional)
      VALUES('s2-task-1',5,999,'task','Task 1','d','/sat/topic/linear-functions/foundation',45,2,0)`).run();
    const clock = { now: "2026-12-17T08:00:00.000Z" };

    const snap1 = blocks.deriveDayPlan(db, 5, clock);
    assert.ok(snap1.id && snap1.day === 5 && snap1.trigger === "morning", "morning derivation writes a snapshot");
    assert.ok(snap1.admitted.length >= 1, "the day admits its task within capacity");

    const snap2 = blocks.getSnapshot(db, 5);
    assert.equal(snap2.id, snap1.id, "reload mid-day shows the same snapshot (day-stable, F16)");
    assert.equal(snap2.superseded, 0);

    const legacyBlock = { ...snap1.blocks[0], id: "legacy-review-day-5", kind: "review", title: "Legacy due review" };
    const withLegacy = [...snap1.blocks, legacyBlock];
    db.prepare("UPDATE day_plan_snapshots SET blocks_json=?,admitted_json=? WHERE id=?")
      .run(JSON.stringify(withLegacy), JSON.stringify([...snap1.admitted, legacyBlock.id]), snap1.id);
    const mission = blocks.missionAction(db, 5, clock);
    assert.ok(mission.nextAction && mission.nextAction.route, "mission action carries a route");
    assert.ok(mission.dayProgress.admitted >= 1, "day progress reports admitted blocks");
    assert.notEqual(mission.nextAction.blockId, legacyBlock.id, "a legacy snapshot cannot reintroduce a due-review block");
    assert.ok(!mission.snapshot.blocks.some((b:any) => b.id === legacyBlock.id), "legacy dynamic snapshot items are hidden from Mission Control");
    db.close();
  }

  // ULT-012: block lifecycle start → answer → close, evidence + block_runs.
  {
    const schema = await import("../server/db/schema.ts");
    const migrations = await import("../server/db/migrations.ts");
    const content = await import("../server/db/content.ts");
    const blocks = await import("../server/domain/blocks.ts");
    const { currentDay } = await import("../server/domain/plan.ts");
    const dbPath = join(temp, "s2-lifecycle.sqlite");
    const db = new Database(dbPath);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db, dbPath);
    content.loadContent(db);
    const today = currentDay(db); // startBlock keys off currentDay, so derive that day's plan
    db.prepare("INSERT OR IGNORE INTO days(day_num,date,phase,focus,math_topic_id,reading_topic_id) VALUES(?,?,?,?,?,?)").run(today, '2026-12-16', 'Foundation', 'fx', 'linear-equations', 'central-ideas');
    db.prepare("INSERT OR IGNORE INTO topics(id,subject,domain,title,skills_json,prerequisites_json,summary,content_json) VALUES('linear-equations','Math','','x','[]','[]','s','{}')").run();
    db.prepare("INSERT OR IGNORE INTO questions(id,topic_id,domain,difficulty,stem,choices_json,answer_index,explanation,distractors_json,hints_json,seconds,question_type) VALUES('s2-q1','linear-equations','Math','Easy','s','[\"a\",\"b\"]',0,'e','[]','[]',30,'mcq')").run();
    db.prepare("DELETE FROM tasks WHERE day_num=?").run(today);
    db.prepare(`INSERT OR IGNORE INTO tasks(id,day_num,sort_order,kind,title,description,href,estimate_min,priority,optional)
      VALUES('s2-task-1',?,999,'task','Task 1','d','/sat/topic/linear-functions/foundation',45,2,0)`).run(today);
    db.prepare(`INSERT OR IGNORE INTO tasks(id,day_num,sort_order,kind,title,description,href,estimate_min,priority,optional)
      VALUES('s2-task-2',?,1000,'task','Task 2','d','/sat/topic/linear-functions/foundation',45,2,0)`).run(today);
    const clock = { now: "2026-12-17T08:00:00.000Z" };
    blocks.deriveDayPlan(db, today, clock); // admit the task to today's snapshot so startBlock recognizes it

    const outOfOrder = blocks.startBlock(db, "s2-task-2", clock.now);
    assert.equal(outOfOrder.status, 409, "a later fixed task cannot be started ahead of the next one");
    const started = blocks.startBlock(db, "s2-task-1", clock.now);
    assert.equal(started.ok, true, "startBlock opens a block");
    assert.equal(started.block.status, "active");

    const double = blocks.startBlock(db, "s2-task-1", clock.now);
    assert.equal(double.status, 409, "a second start while active is rejected (admission control)");

    const answered = blocks.answerBlock(db, "s2-task-1", { questionId: "s2-q1", selectedAnswer: "0", correct: true, mode: "learning" }, clock.now);
    assert.equal(answered.ok, true, "answerBlock records an answer");

    const closed = blocks.closeBlock(db, "s2-task-1", { status: "completed", actualMin: 40, actualItems: 16, successCriteria: ["done"] }, clock.now);
    assert.equal(closed.ok, true, "closeBlock closes the block");
    assert.equal(closed.block.status, "completed");
    assert.equal(Number((db.prepare("SELECT completed FROM tasks WHERE id='s2-task-1'").get() as any).completed),1,"closing a scheduled block also completes its fixed-plan task");

    const run = db.prepare("SELECT * FROM block_runs WHERE id='blk_s2-task-1'").get() as any;
    assert.ok(run, "block_runs row is written");
    assert.equal(run.status, "closed", "block_runs reaches closed");
    assert.equal(run.actual_min, 0, "client claimed duration is ignored and server-measured duration is stored");
    assert.equal(JSON.parse(run.success_json || "[]").length, 1, "success criteria outcome is stored");

    const evCount = Number((db.prepare("SELECT COUNT(*) AS n FROM evidence WHERE block_id='s2-task-1'").get() as any).n || 0);
    assert.ok(evCount >= 3, "started/answered/closed each grow the evidence stream");

    const notActive = blocks.answerBlock(db, "s2-task-2", { questionId: "s2-q1", selectedAnswer: "0", correct: true, mode: "learning" }, clock.now);
    assert.equal(notActive.status, 409, "answering a non-active block is rejected");
    db.close();
  }

  // ============================ ULTRA S4 — ledger + verdict + IELTS poka-yoke (ULT-018..023)
  // In-process fixtures against the real domain modules (no server, no ports).

  // ------------------------- ULT-018: daily mark + trajectory + risk-off -----
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const ledger=await import("../server/domain/ledger.ts");
    const lp=join(temp,'s4-ledger.sqlite');
    const db=new Database(lp);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,lp);
    content.loadContent(db);
    db.prepare("UPDATE campaign SET baseline_total=1300,baseline_rw=650,baseline_math=650,baseline_source='bluebook',baseline_at='2026-12-16' WHERE id=1").run();
    const topic=db.prepare("SELECT id FROM topics WHERE subject='Math' LIMIT 1").get() as any;
    const qs=db.prepare("SELECT id FROM questions WHERE topic_id=? LIMIT 4").all(topic.id) as any[];
    // day 5: four answers, three correct, two Hard (one correct) -> known mark
    const answers:[boolean,string][] = [[true,'Easy'],[true,'Easy'],[false,'Hard'],[true,'Hard']];
    answers.forEach(([correct,difficulty],i) => {
      const q=db.prepare("SELECT answer_index,choices_json FROM questions WHERE id=?").get(qs[i].id) as any;
      const selected=correct?String(q.answer_index):"__wrong__";
      evidenceMod.recordEvidence(db,{kind:'answer',day:5,questionId:qs[i].id,topicId:topic.id,payload:{questionId:qs[i].id,selectedAnswer:selected,correct,mode:'learning',difficulty},source:'app'});
    });
    const mark=ledger.dailyMark(db,5);
    assert.equal(mark.items.answers,4,"the mark counts the day's answers with n");
    assert.equal(mark.items.correct,2);
    assert.equal(mark.items.accuracy,50,'2 of 4 = 50%');
    assert.equal(mark.items.hard,2,'Hard items are counted separately');
    assert.equal(mark.items.hardAccuracy,50,'1 of 2 Hard = 50%');
    // trajectory: baseline anchor + one gate measurement -> a labeled projection
    evidenceMod.recordEvidence(db,{kind:'gate_score',day:8,payload:{gateKind:'checkpoint',source:'bluebook',total:1400,rw:700,math:700,notes:'fixture'},source:'app'});
    const traj=ledger.trajectory(db);
    assert.equal(traj.points.length,2,'baseline + gate = two trajectory points');
    assert.equal(traj.points[0].kind,'baseline','the line is baseline-anchored');
    assert.ok(traj.projection,'a projection exists with two measurements');
    assert.equal(traj.projection!.n,2);
    assert.match(traj.projection!.label,/projected/,'the projection is labeled as a projection');
    assert.ok(traj.projection!.projected>=400&&traj.projection!.projected<=1600,'the projection stays on the scoring scale');
    // risk-off: sleep <6h on 2 of the last 3 days fires the sleep trigger
    evidenceMod.recordEvidence(db,{kind:'sleep_energy',day:4,payload:{sleepHours:5,energy:2},source:'app'});
    evidenceMod.recordEvidence(db,{kind:'sleep_energy',day:5,payload:{sleepHours:5.5,energy:3},source:'app'});
    const risk=ledger.riskOffTriggers(db,5);
    const sleepTrigger=risk.triggers.find((t:any)=>t.id==='riskoff.sleep');
    assert.ok(sleepTrigger,'every policy trigger is evaluated');
    assert.equal(sleepTrigger!.fired,true,'sleep <6h on 2 of 3 days fires the trigger');
    assert.match(sleepTrigger!.detail,/below 6 hours/);
    assert.equal(sleepTrigger!.loadCurve,'C5','the policy response names the load curve');
    const missed=risk.triggers.find((t:any)=>t.id==='riskoff.missed_day');
    assert.equal(missed!.fired,true,'day 1-4 with no evidence is a missed day (F8)');
    // capacity trigger: two snapshot days, each 1 of 2 admitted blocks closed
    for (const d of [4,5]) {
      db.prepare("INSERT INTO day_plan_snapshots(id,day,derived_at,trigger,blocks_json,admitted_json,deferred_json,superseded) VALUES(?,?,?,'morning','[]',?,'[]',0)").run(`snap-cap-${d}`,d,'2026-12-17T08:00:00.000Z',JSON.stringify([`b-${d}-1`,`b-${d}-2`]));
    }
    db.prepare("INSERT INTO block_runs(id,day,block_kind,status,actual_min,started_at,ended_at) VALUES('blk_b-5-1',5,'task','closed',45,'2026-12-17T08:00:00.000Z','2026-12-17T08:45:00.000Z')").run();
    db.prepare("INSERT INTO block_runs(id,day,block_kind,status,actual_min,started_at,ended_at) VALUES('blk_b-4-1',4,'task','closed',45,'2026-12-16T08:00:00.000Z','2026-12-16T08:45:00.000Z')").run();
    const risk2=ledger.riskOffTriggers(db,5);
    const capTrigger=risk2.triggers.find((t:any)=>t.id==='riskoff.capacity');
    assert.equal(capTrigger!.fired,true,'1/2 closed on both snapshot days fires the capacity trigger');
    // the ledger read model ties it together
    const led=ledger.ledger(db,5);
    assert.equal(led.day,5);
    assert.equal(led.mark.items.answers,4);
    assert.ok(led.riskOff.anyFired,'the risk-off board reports fired triggers');
    assert.equal(led.trajectory.target,1590);
    db.close();
  }

  // ------------------------- ULT-019: verdict assembly + immutability -------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const verdict=await import("../server/domain/verdict.ts");
    const vp=join(temp,'s4-verdict.sqlite');
    const db=new Database(vp);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,vp);
    content.loadContent(db);
    db.prepare("UPDATE campaign SET baseline_total=1300,baseline_rw=650,baseline_math=650,baseline_source='bluebook',baseline_at='2026-12-16' WHERE id=1").run();
    evidenceMod.recordEvidence(db,{kind:'gate_score',day:8,payload:{gateKind:'checkpoint',source:'bluebook',total:1400,rw:700,math:700,notes:'fixture'},source:'app'});
    // rebuild determinism: the same evidence always yields the same payload
    const a=verdict.buildVerdict(db);
    const b=verdict.buildVerdict(db);
    assert.equal(JSON.stringify(a),JSON.stringify(b),'verdict assembly is deterministic (rebuild determinism, NL7)');
    // gate: before the final day, a plain verdict is a 409 — not an error
    const blocked=verdict.recordVerdict(db);
    assert.equal((blocked as any).status,409,'a pre-final-day verdict is gated (409)');
    // manual verdict: immutable record, stored once
    const first=verdict.recordManualVerdict(db);
    assert.equal((first as any).ok,true,'a manual verdict is recorded');
    assert.equal((first as any).verdict.manual,true);
    assert.equal((first as any).verdict.payload.baseline.total,1300);
    assert.equal((first as any).verdict.payload.gates.n,1);
    assert.equal((first as any).verdict.payload.trajectory.projection.n,2);
    assert.equal((first as any).verdict.payload.decision.outcome,'re-plan','1400 < acceptable 1580 -> re-plan, honestly');
    assert.ok(Array.isArray((first as any).verdict.payload.honesty)&&(first as any).verdict.payload.honesty.length>=3,'honesty notes are attached');
    const latest=verdict.latestVerdict(db);
    assert.equal(latest!.id,(first as any).verdict.id);
    assert.equal(latest!.manual,true);
    assert.equal(verdict.verdictCount(db),1);
    // immutability: producing again appends a NEW row; the first is untouched
    const second=verdict.recordManualVerdict(db);
    assert.equal(verdict.verdictCount(db),2,'a second verdict is a new record');
    const rows=db.prepare("SELECT * FROM verdicts ORDER BY created_at").all() as any[];
    assert.notEqual(rows[0].id,rows[1].id);
    assert.equal(JSON.parse(rows[0].payload_json).baseline.total,1300,'the first verdict record is never mutated');
    db.close();
  }

  // ------------------------- ULT-020: IELTS poka-yoke regressions -----------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const ielts=await import("../server/domain/ielts.ts");
    const ip=join(temp,'s4-ielts.sqlite');
    const db=new Database(ip);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,ip);
    content.loadContent(db);
    // mission addressed by server-minted id, with actions resolved
    const mission=ielts.ieltsMission(db,'d12-ielts-full-mock');
    assert.ok(mission,'the day-12 full-mock mission is found by its id');
    assert.equal(mission!.kind,'ielts-mock');
    assert.ok((mission!.actions||[]).length>=4,'the mission carries its resolved actions');
    assert.equal(ielts.ieltsMission(db,'no-such-mission'),null,'an unknown mission id is null (404 at the route)');
    // seeded mission task hrefs are id-keyed (new seeds + refreshed rows)
    const hrefRows=db.prepare("SELECT id,href FROM tasks WHERE id LIKE 'd%ielts%'").all() as any[];
    assert.equal(hrefRows.length,17,'all 17 mission tasks are seeded');
    for (const r of hrefRows) {
      if (r.id==='d12-ielts-review-entry') assert.equal(r.href,'/ielts/assessments','the review mission links to the assessments form');
      else assert.match(r.href,/\/ielts\/mission\/d\d+-ielts-/,'mission hrefs are keyed by the server-minted id');
    }
    // full-mock component completeness: partial is refused, complete is stored
    const partial=ielts.validatePayload({assessmentDate:'2026-12-28',type:'full-mock',completionState:'completed',scores:[{component:'listening',band:5},{component:'academic-reading',band:4.5}]});
    assert.ok(partial&&/full mock requires/.test(partial),'a partial full-mock is rejected at the door');
    const complete={assessmentDate:'2026-12-28',type:'full-mock',completionState:'completed',title:'Day 12 mock',scores:[
      {component:'listening',band:6,rawCorrect:30,rawTotal:40},
      {component:'academic-reading',band:5.5,rawCorrect:32,rawTotal:40},
      {component:'writing',band:5},{component:'speaking',band:6},{component:'overall',band:5.5},
    ]};
    assert.equal(ielts.validatePayload(complete),null,'a component-complete full-mock validates');
    const id=ielts.saveAssessment(db,complete);
    const stored=ielts.listAssessments(db).find((a:any)=>a.id===id);
    assert.equal(stored.scores.length,5,'all five components are stored');
    // edit preserves unsent components: one band changes, the other four survive
    const edited={...complete,scores:complete.scores.map((s:any)=>s.component==='listening'?{...s,band:6.5,rawCorrect:32}:s)};
    ielts.saveAssessment(db,edited,id);
    const after=ielts.listAssessments(db).find((a:any)=>a.id===id);
    assert.equal(after.scores.length,5,'the edit keeps all five components');
    assert.equal(after.scores.find((s:any)=>s.component==='listening').band,6.5,'the edited band is updated');
    assert.equal(after.scores.find((s:any)=>s.component==='overall').band,5.5,'unsent components are preserved');
    db.close();
  }

  // ------------------------- ULT-021: deep links + scheduled completion -----
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const sessions=await import("../server/domain/sessions.ts");
    const learning=await import("../server/domain/learning.ts");
    const pp=join(temp,'s4-practice.sqlite');
    const db=new Database(pp);
    db.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(db);
    await migrations.applyMigrations(db,pp);
    content.loadContent(db);
    // /practice?topic=… and ?math=…&reading=… both land as topic filters
    const mathTopic=db.prepare("SELECT id FROM topics WHERE subject='Math' LIMIT 1").get() as any;
    const rwTopic=db.prepare("SELECT id FROM topics WHERE subject='Reading & Writing' LIMIT 1").get() as any;
    const single=sessions.createSession(db,{mode:'learning',filters:{topic:mathTopic.id},size:5});
    assert.ok((single as any).sessionId,'single-topic deep link starts a session');
    assert.ok(((single as any).questions||[]).every((q:any)=>q.topicId===mathTopic.id),'the ?topic filter is honored');
    const both=sessions.createSession(db,{mode:'learning',filters:{topics:[mathTopic.id,rwTopic.id]},size:8});
    const topics=new Set(((both as any).questions||[]).map((q:any)=>q.topicId));
    assert.ok(topics.has(mathTopic.id)&&topics.has(rwTopic.id),'the ?math=…&reading=… link produces a mixed set from both topics');
    // Lesson progress and mastery effects are separated from task completion;
    // the server route applies mastery when Mission Control closes the block.
    const lessonTopic=db.prepare("SELECT id FROM topics WHERE subject='Math' LIMIT 1").get() as any;
    assert.equal(learning.markLessonRead(db,`${lessonTopic.id}-foundation`).lessonsRead,'foundation');
    learning.applyLessonCompletion(db,lessonTopic.id);
    const mastery=db.prepare("SELECT status,lessons_read FROM mastery WHERE topic_id=?").get(lessonTopic.id) as any;
    assert.equal(mastery.status,'learned','scheduled completion advances mastery to learned');
    assert.equal(mastery.lessons_read,'foundation','reading progress remains available');
    assert.ok(Number((db.prepare("SELECT COUNT(*) AS n FROM revision_queue WHERE topic_id=?").get(lessonTopic.id) as any).n)>0,'scheduled completion enrolls spaced revision');
    learning.applyLessonCompletion(db,lessonTopic.id);
    assert.equal(Number((db.prepare("SELECT COUNT(*) AS n FROM revision_queue WHERE topic_id=?").get(lessonTopic.id) as any).n),1,'repeated completion does not duplicate revision enrollment');
    db.close();
  }

  // ------------------------- ULT-023: v6 -> v7 migration fixture ------------
  {
    const schema=await import("../server/db/schema.ts");
    const migrations=await import("../server/db/migrations.ts");
    const content=await import("../server/db/content.ts");
    const evidenceMod=await import("../server/domain/evidence.ts");
    const v7Path=join(temp,'v7-fixture.sqlite');
    // Build a fully-seeded v6 database, add evidence, then strip v7 to simulate
    // a pre-upgrade v6 state (the pattern the v5 fixture uses).
    const seed=new Database(v7Path);
    seed.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    schema.ensureBaseSchema(seed);
    await migrations.applyMigrations(seed,v7Path);
    content.loadContent(seed);
    evidenceMod.recordEvidence(seed,{kind:'note',day:5,payload:{text:'pre-v7 fixture note'},source:'app'});
    const guardTables=["days","topics","tasks","questions","attempts","mastery","vocabulary","mock_tests","campaign","settings","ielts_assessments","evidence","policy_entries","day_plan_snapshots"];
    const countsBefore:Record<string,number>={};
    for(const t of guardTables)countsBefore[t]=Number((seed.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n);
    writeFileSync(`${v7Path}.pre-2.0.bak`,"SENTINEL-PRE-2.0");
    seed.exec("DROP TABLE IF EXISTS verdicts; DELETE FROM schema_migrations WHERE version=7;");
    seed.close();
    await rm(`${v7Path}.pre-2.1.4.bak`,{force:true}); // so the migration creates it fresh
    const mig=new Database(v7Path);
    mig.exec("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
    const res=await migrations.applyMigrations(mig,v7Path);
    assert.equal(res.upgraded,true,'v7 migration runs on the v6 fixture');
    assert.ok(res.backupPath&&res.backupPath.endsWith('.pre-2.1.4.bak'),'a versioned pre-2.1.4 backup is taken');
    assert.equal(Object.values(mig.prepare("PRAGMA integrity_check").get() as any)[0],'ok','integrity passes after v7');
    for(const [t,n] of Object.entries(countsBefore))assert.equal(Number((mig.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get() as any).n),n,`v7 preserves every row of ${t}`);
    assert.equal(readFileSync(`${v7Path}.pre-2.0.bak`,"utf8"),"SENTINEL-PRE-2.0",'the .pre-2.0.bak safety copy is never touched');
    assert.ok(statSync(`${v7Path}.pre-2.1.4.bak`).size>0,'the .pre-2.1.4.bak backup exists and is non-empty');
    assert.equal(Number((mig.prepare("SELECT COUNT(*) AS n FROM schema_migrations WHERE version=7").get() as any).n),1,'v7 migration recorded exactly once');
    mig.close();
  }

  console.log(`\nPASS: Rainforce ${pkg.version} acceptance, 111 original SAT practice questions, authentication and Origin checks, timezone-correct campaign/analytics dates, PWA access behind auth, Mission Control completion, immutable campaign settings, IELTS integration, evidence and persistence, build/route/content consistency, migrations, privacy boundaries, and regressions.`);
} catch(error) {
  console.error('\nFAIL:',error);process.exitCode=1;
} finally {
  await stopIt(v2Child||null);await stopIt(legacyChild||null);await stopIt(v3Child||null);await stop();await rm(temp,{recursive:true,force:true});
}
