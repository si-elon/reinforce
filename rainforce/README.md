# Rainforce Unified Study System

A private, single-user Rainforce SAT + IELTS Academic learning application. It keeps SAT and IELTS Academic in one application, with guided IELTS lessons, fixed missions, official/partner external practice links, resource references, and manual assessment tracking alongside the existing SAT curriculum, vocabulary, revision, analytics, and persistent storage. The 2.x engine line (the Mission Control re-conception build) has landed real learner-facing capability across its slices — score entry, baseline capture, honest timing, the daily ledger, the campaign verdict, and IELTS poka-yoke — with every existing study record preserved. The current package version is single-sourced in [`package.json`](package.json).

## What is new in 2.1.6.7

- **Cloudflare Workers hosting:** Cloudflare serves the same-origin frontend and API; the synchronous domain layer runs against a single SQLite-backed Durable Object. Cloudflare Workers uses Node.js, not Bun.
- **Private by default:** HTTP Basic auth protects pages, PWA assets, and APIs; only `GET /api/health` is public. Write requests require a matching Origin host. The public Worker domain is disabled until you intentionally configure a route.
- **Durable backups:** a scheduled Worker exports a daily JSON backup into a private R2 bucket and writes an additional weekly snapshot on Sundays.
- **Local-to-cloud migration:** export a JSON backup from the current app, then import it from Data after the protected Cloudflare app is available.

- **Single-user hosting:** `HOST` defaults to `127.0.0.1`; non-loopback binds require `APP_PASSWORD`. Basic auth protects the app and APIs, with only `GET /api/health` public. State-changing requests also require a matching `Origin` host; `http` and `https` are treated equivalently for TLS-terminating proxies.
- **Timezone-correct campaign dates:** campaign day, baseline dates, analytics day grouping, and Plan missed/today badges follow the configured timezone.
- **PWA behind auth:** the same-origin manifest and service worker are served through Basic auth; authenticated app requests continue to use the existing offline shell/cache behavior.
- **Hosted health privacy:** the public health response omits the database path and bind host.

- **Fixed daily loop:** Mission Control starts only the next scheduled block; closing it records task completion. Due reviews, open deviations, missed checkpoints, and recovery signals no longer preempt or re-derive the fixed sequence. Older snapshots are filtered so stale adaptive blocks cannot return after upgrade or backup restore.
- **Missed work stays missed:** the calendar continues on its original day; missed tasks are marked on the Plan timeline and are never carried forward. Campaign dates, daily target, score goals, and checkpoint positions are locked to the versioned campaign.
- **Checkpoint results are evidence:** band decisions remain visible, but applying a contingency or re-deriving a plan is rejected. Baselines and review queues remain available as context without blocking scheduled work.
- **Simpler Mission Control:** one next scheduled action, compact day progress, and a ledger link replace defer/recovery controls and due-work glances.
- **Original R&W practice:** the app-authored SAT Reading & Writing question pool is expanded to 54 items, balanced across nine strands and three difficulty levels, with answer explanations.
- **IELTS integration:** each daily IELTS mission links to skill-matched authorized external practice. The local app continues to store only progress references and learner-entered assessment evidence.

## What is new in 2.1.5

- **Ledger — the daily mark (NL5):** a `/ledger` screen computes the day's mark from the evidence stream (minutes planned/actual, items by difficulty, accuracy with n, capacity spent, sleep/energy), charts the baseline-anchored trajectory vs goal (labeled projected, confidence by n), and evaluates the policy-driven risk-off triggers (sleep, accuracy, capacity, deviation backlog, missed day) against recorded evidence.
- **Verdict report (NL7):** a `/verdict` screen assembles the campaign's whole story — baseline → gates → trajectory → clear-rate → capacity → IELTS coverage → honest projection → cycle decision — as an immutable, exportable record; assembly is deterministic and evidence-only.
- **IELTS poka-yoke:** missions are addressed by server-minted id (legacy day links still resolve); the assessment form is component-complete — a full mock requires all five component bands, and editing preserves unsent components; module pages resolve lessons and actions correctly. The day-12 external mock is recordable end-to-end.
- **Deep links + polish:** `/practice` honors `?topic`/`?subject` (and the seeded mixed-practice link); lesson completion is a single request; the Settings save fires no stray dead POST.
- **CI consistency gates:** registry diff, inventory count re-derivation, version single-source, and the WCAG 2.2 AA token contrast check — each self-tested against intentional drift; the zero-write steady-state boot gate now covers the v6/v7 tables and runs in CI. The light-theme accent is darkened to `#3565c0` (AA-compliant) with success/warning darkened one step for badge contrast.
- **Schema v7 (additive):** the immutable `verdicts` table, with a versioned `pre-2.1.4.bak` pre-upgrade backup; backups export it; the typed reset clears it.

## What is new in 2.1.3

- **Checkpoint score entry (the first engine capability):** mock and checkpoint scores — Bluebook, paper, Question Bank, or section simulation — can finally be recorded in the app from the Analytics/Mocks screen with their source labeled; Analytics and the Overview checkpoint radar reflect them immediately. Before this, no screen could store a mock score at all.
- **Baseline capture:** the Settings baseline form records a source-labeled SAT baseline (total / R&W / Math, with date), server-validated; it informs the progress posture label but never changes or gates scheduled work.
- **Honest timing:** attempt windows are now measured server-side (question shown → submitted); the old client-declared 30-second constant is rejected, and pace analytics reflect measured work.
- **Route registry + single version source:** all routes live in one registry that CI diffs against what the app can emit (drift fails the build), and the version is injected from package.json at build time — the "22 routes" / version-string fiction is gone.

## What is new in 2.1.2

- **Unified version strings:** package.json, both READMEs, the bootstrap payload, and the UI fallbacks now all report one version, fixing the 2.0.0/2.1.0/2.1.1 disagreement.
- **Runtime unchanged:** application behavior is identical to 2.1.1; the engine build (baseline capture, honest timing, scored gates, computed plans) follows the landed roadmap.

## What is included (2.0 highlights first)

- **Multi-page application:** Overview, Plan (timeline + day detail + task drawer), SAT workspace (topic grids, lessons with on-page completion, Desmos mini-course, progress), IELTS workspace (modules, missions, assessment tracker, band history), Practice (library + session runner), Examination Center, Revision (hub, vocabulary deck, mistake library), Analytics (trend, weakness, pace, mocks, attempt history), Resources, Data, and Settings. Command palette: Ctrl+K. Light and dark themes.
- **Server-side sessions:** practice and exam sessions persist on the server — a reload resumes where you stopped; examination timing is validated server-side; results reveal only after submit.
- **Performance:** versioned content packs make steady-state boots write-free; the application shell loads a ~5 KB bootstrap instead of the former 211 KB payload.
- **Data architecture:** SQLite schema v4 (additive) with a pre-upgrade safety copy `rainforce.sqlite.pre-2.0.bak`; backup format v3 (superset; imports v1/v2/v3).
- **19-day plan:** two section anchors every day, 20 new vocabulary words daily, revision, and no clock-based appointments.
- **Two lesson pages per topic:** Foundation + Intermediate, then Advanced + Complete Revision. All four official Math and all four Reading & Writing domains are represented.
- **Desmos mini-course:** nine small lessons from interface basics to functions, intersections, inequalities, transformations, regression, and calculator decisions.
- **Practice:** Learning Mode with staged hints and feedback; Examination Mode with one original-question module at a time. The module simulator uses 27 R&W questions / 32 minutes or 22 Math questions / 35 minutes, allows flagging and returning within the module, and reveals answers only after submission. It is not a replacement for Bluebook and does not model adaptive routing.
- **SAT mock checkpoints:** Day 8 and Day 15 link to College Board's Bluebook practice; the app stores section scores entered from the official report.
- **IELTS Academic integration:** Listening, Academic Reading, Writing Task 1/2, and Speaking lessons are shown inside Rainforce. Authentic test responses happen on approved external resources, Cambridge material, paper, or with an assessor. The app stores only source references, manually entered bands, optional criteria, raw Listening/Reading correct counts, and feedback.
- **Separate score scales:** SAT mock records remain on the 200–800 section scale; IELTS records remain on the 0–9 band scale. They are never combined.
- **One fixed calendar:** the campaign runs December 19, 2026–January 6, 2027. Day 8 and Day 15 are SAT checkpoints, Day 12 is the IELTS full mock, and Day 19 is the taper. Daily work totals 8 hours/480 minutes, with a 1590 SAT target (790 R&W + 800 Math), 1580 acceptable, and 1600 stretch. Past missions are not carried forward.
- **Progress:** task completion, question attempts, topic status, spaced-revision queue, vocabulary retrieval, and mock history.
- **Persistence:** SQLite is the source of truth. Local installs store it on disk; Cloudflare stores it in the private SQLite Durable Object. Browser storage is not used as the primary database.
- **Privacy:** no analytics trackers, ads, or third-party runtime APIs. Cloudflare R2 backups are private; external learning resources open only when selected.

## Important date note

The learner reports **December 31, 2026** as the SAT appointment and **January 4, 2027** as the IELTS Academic appointment. These dates are not independently verified. The immutable campaign ends January 6, 2027, so its Day 15 SAT checkpoint (January 2) falls after the reported SAT date, and its deadline falls after the reported IELTS date. This is a known plan/date conflict; the application preserves the fixed campaign and does not silently move work or targets. Confirm the special appointments with the responsible test authorities.

The app does not claim that College Board's public 2026–27 weekend calendar verifies the reported December 31 date.

## Requirements

- Omarchy Linux / Arch-based Linux, or another Linux desktop.
- Bun 1.2 or newer for the existing local desktop server and acceptance suite.
- Node.js 22.19 or newer and npm for builds, Cloudflare Workers development, and deployment.
- systemd user session.
- A modern desktop browser.

The local desktop server still binds to `127.0.0.1` by default on port `4173`. For a private Cloudflare deployment, follow the instructions below; `HOST` is not used by Workers.

## Cloudflare Workers deployment

The Cloudflare deployment uses one Worker, one named SQLite-backed Durable Object (`primary`), and a private R2 bucket. Pages and APIs share one origin, and the same Worker enforces password auth before forwarding API requests or serving static assets. Workers Static Assets are used instead of Pages so authentication and SPA fallback stay in the same request path. The Durable Object was chosen over D1 because Rainforce's domain layer relies on synchronous SQLite queries and transactions; the single-user workload also fits one strongly consistent object. It is designed for one user, not multiple accounts or high concurrency. Workers Paid is required for the configured 30-second CPU allowance and Durable Object SQLite usage; check current Cloudflare pricing before deploying.

1. Create the private R2 bucket and install the app's build tools:

   ```sh
   cd rainforce
   npm ci
   npx wrangler r2 bucket create rainforce-backups
   ```

2. Set `TZ` in `wrangler.toml` to the learner's IANA timezone. Store the password as a Worker secret; do not put it in `wrangler.toml` or commit it:

   ```sh
   npx wrangler secret put APP_PASSWORD
   ```

   Wrangler prompts for the value without requiring it to be placed in shell history. Local `wrangler dev` uses a private, ignored `.dev.vars` file containing `APP_PASSWORD=<your-password>`.

3. Build and deploy the Worker. `workers_dev = false` prevents a public `workers.dev` route from being created automatically:

   ```sh
   npm run build:cloudflare
   npx wrangler deploy
   ```

   The deploy provisions the SQLite Durable Object namespace and binds the private R2 bucket. The first request initializes the schema and seeds the bundled content. `APP_PASSWORD` must be set or the Worker returns `503`, including for health checks. `GET /api/health` is public once the secret is configured; all pages, PWA assets, and other APIs require Basic auth.

4. Before adding a custom domain or route, run `npm run test:worker`, then use `npx wrangler dev --remote` for a private preview of the deployed Worker. Check that unauthenticated access returns `401` and that the authenticated request succeeds:

   ```sh
   curl -i http://localhost:8787/
   curl -i --user rainforce http://localhost:8787/
   ```

   The second command prompts for the password. Only after verifying these responses should you add a public Cloudflare route/domain in the dashboard.

5. To migrate existing progress, use **Data → Export backup** in the current app. After the Cloudflare app is reachable behind auth, open **Data → Import** and select that JSON file. The Worker seeds its content automatically; import restores learner progress.

Daily backups are written at 02:00 UTC to `daily/YYYY-MM-DD.json`; a second `weekly/YYYY-MM-DD.json` snapshot is written on Sundays. The bucket remains private. To expire daily copies after 35 days and weekly copies after a year, configure R2 lifecycle policies:

```sh
npx wrangler r2 bucket lifecycle add rainforce-backups daily-35-days daily/ --expire-days 35
npx wrangler r2 bucket lifecycle add rainforce-backups weekly-365-days weekly/ --expire-days 365
```

Inspect and restore backups from R2 with Wrangler and **Data → Import**. The Data inspector reports database size from Durable Object storage and correctly indicates that raw SQLite integrity checks are managed by Cloudflare rather than exposed by the Worker SQL API.

## One-command install on supported Linux desktops

Run this single command from a terminal in your logged-in Omarchy desktop session:

```bash
curl -fsSL https://raw.githubusercontent.com/si-priam/reinforce/main/scripts/install.sh | bash
```

The release installer at `scripts/install.sh` downloads and verifies the latest Rainforce archive from `si-priam/reinforce`, builds the app, installs and enables a user-level systemd service, starts it, checks the local health endpoint, and opens the app in your browser when `xdg-open` is available. It installs Bun into your user account when needed. It does not use `sudo`, create a cloud account, or expose the app outside `127.0.0.1`.

Open **http://127.0.0.1:4173**. Add the address as a bookmark or New Tab shortcut. The same command can be rerun later to update the application; your SQLite database is stored separately and is not reset. To completely remove Rainforce and its stored study data, use the repository-level uninstaller shown in the root README.

For a local/source install from a cloned repository, install Bun and run `./scripts/install-from-source.sh` from the `rainforce/` directory.

The service starts automatically when your user session starts. The installer does not enable lingering or expose the app to the network. The installed application is at `~/.local/opt/rainforce`; the SQLite database is at `~/.local/share/rainforce/rainforce.sqlite`. The installer detects and migrates the database from the previous application installation, verifies the copied database, and keeps the original file as a backup.

## Service controls

Run from `~/.local/opt/rainforce`:

```bash
./scripts/rainforce start
./scripts/rainforce stop
./scripts/rainforce restart
./scripts/rainforce status
./scripts/rainforce logs
./scripts/rainforce update
```

`update` copies the current browser source/assets and restarts the service. It does not delete or recreate the SQLite database.

## Database and backups

Default database path:

```text
~/.local/share/rainforce/rainforce.sqlite
```

You can override the data root with `XDG_DATA_HOME` or set an exact path with `RAINFORCE_DB_PATH` for testing. `SAT_DB_PATH` remains a compatibility alias for existing local setups. SQLite write-ahead logging (WAL) and foreign-key enforcement are enabled by the Bun SQLite driver. Database migrations are versioned in `schema_migrations` — the current schema version is reported by Data → Inspect (single source; v7 as of 2.1.4 adds the immutable verdict records). JSON backup format is independently versioned: the export container is `schemaVersion: 4` with `payload.schema.version` 5, now carrying the verdict records too. Version 2 added inactive-task history and typed IELTS assessment tables; version 3 added resource references and planned/completed/reviewed activity state. Version 4 (Rainforce 2.0) adds content packs, the campaign table, practice/exam sessions, SRS vocabulary columns, lesson-read tracking, FTS search, and supporting indexes — all additive. Before major upgrades (v4, the v6 evidence stream, the v7 verdict records) the installer/migrator takes a one-time WAL-checkpointed copy of the database (`rainforce.sqlite.pre-2.0.bak`, `rainforce.sqlite.pre-2.1.2.bak`, `rainforce.sqlite.pre-2.1.4.bak` — never auto-deleted) and verifies it with `integrity_check`. Existing SAT/IELTS progress is fully retained.

Use **Data → Export backup** to download a JSON backup (container format v4). It includes task completion, attempts, vocabulary review status and SRS state, revision queue, SAT mock scores, settings, resume position, practice/exam session history, all IELTS assessment records (component bands, criterion bands, source references, feedback), and the verdict records. Importing a backup replaces the saved study progress with the data in that file. Legacy version 1 (SAT-only), version 2 (SAT + IELTS), and version 3 backups remain importable; older imports leave the newer tables and columns at their defaults. Keep one backup outside the project folder. Backups are local and are never uploaded.

The HTML, JavaScript, CSS, and lesson source are application files. Checking a task only updates SQLite rows; it does not rewrite the source code.

## Recovery

- Check the service: `./scripts/rainforce status`
- Inspect logs: `./scripts/rainforce logs`
- Restart: `./scripts/rainforce restart`
- If progress looks missing, stop before resetting anything. Confirm the database path and restore the latest JSON backup from Settings.
- Never delete `rainforce.sqlite` as a troubleshooting shortcut. That would erase the progress you are trying to recover.

To remove only the service unit while preserving study data, run `./scripts/uninstall.sh` from the `rainforce/` directory. This internal maintenance script deliberately leaves the database intact. For a complete removal, use `scripts/uninstall.sh` from the repository root.

## Local development and tests

Build browser assets:

```bash
bun run build
```

Run directly:

```bash
bun run server/index.ts
```

Build and validate the Cloudflare Worker without Bun:

```bash
npm run build:cloudflare
```

Run Cloudflare Worker runtime/auth tests:

```bash
npm run test:worker
```

Run the local desktop migration and acceptance suite (Bun 1.2+):

```bash
./scripts/test.sh
```

The Cloudflare runtime and its build use Workers, Durable Object SQLite, Node.js, and npm, with no Bun runtime. Bun remains only for the existing standalone desktop server and its migration/acceptance tooling.

## Limitations stated plainly

- Bluebook itself must be launched separately for official full-length adaptive practice. This web app does not reproduce College Board's secure test environment, adaptive routing algorithm, official question bank, or scaled-score conversion.
- Its 111 practice questions (including six numeric-response Math items) are original SAT-style learning items, not official questions. Official items are linked through College Board's Student Question Bank and Bluebook; copyrighted official questions are not copied into the app.
- The timed module simulator uses the official question count and module time, but its questions are app-authored and fixed-pool. It is not an adaptive second module.
- The supplied Google Drive folder could not be opened through available browser access. No claims are made about its contents. A ZIP export or the relevant files are needed to inspect it.
- The sample HTML described in the prompt was not attached. The build therefore uses the master prompt and the verified resource links, not an absent sample design.
- Legacy version 1 JSON backups do not contain IELTS records. Version 2 backups include the complete SAT + IELTS study record; version 3 additionally carries practice sessions and SRS state. Local backups remain on disk; Cloudflare backups are stored in the private R2 bucket.
- Offline service-worker caching keeps the application shell and previously loaded GET content available where the browser supports it. Hosted static assets and API requests remain protected by Basic auth; failed writes are displayed rather than silently accepted.
- Application startup and the systemd unit are documented and generated by the installer, but this build environment is not the learner's Omarchy machine. The service must be installed and smoke-tested on that machine once copied there.

## Architecture

- TypeScript sources; Cloudflare Workers runtime for hosted deployments and Bun runtime for the local desktop server.
- Hosted requests run through a Cloudflare Worker and one SQLite-backed Durable Object; local requests use `Bun.serve` and `bun:sqlite`.
- No third-party runtime API dependencies; Cloudflare hosting uses platform Workers, Durable Objects, and R2 bindings.
- History API routing with direct deep-link fallback to `index.html`.
- Normalized SQLite tables for settings, days, topics, lessons, tasks, questions, attempts, mastery evidence, vocabulary, review history, revision queue, SAT mock results, IELTS assessment headers/component bands/criterion bands, resources, and app state.
- Static IELTS curriculum source data in `data/ielts.ts`: eight pillars, 64 mapped reference actions, concise module lessons, fixed mission references, and a curated resource catalogue.
- Service worker caches app shell and successful GET responses. Authenticated app requests are same-origin.
