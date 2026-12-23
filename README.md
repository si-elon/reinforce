# Rainforce

Rainforce is a local-first SAT + IELTS Academic learning system for Linux desktops. Both learning tracks run in one application and one local database. The current package version is single-sourced in [`rainforce/package.json`](rainforce/package.json) — the build injects it into the app, and the CI consistency gate fails any doc that claims a different one.

## Current release: Rainforce 2.1.6.7

- Adds a Cloudflare Workers deployment with protected static pages/APIs, SQLite-backed Durable Object persistence, and scheduled private R2 backups.
- Keeps Cloudflare's public Worker route disabled by default until the password-protected deployment has been verified.
- Supports single-user hosting with HTTP Basic authentication, same-host Origin checks for writes, and a public, minimal health endpoint.
- Keeps local installs loopback-only by default; binding to a non-loopback address requires `APP_PASSWORD`.
- Uses the configured timezone consistently for campaign days, Plan status, and analytics.
- Keeps the PWA manifest and service worker available through the authenticated same-origin app.
- CI verifies the Worker build, authentication, Origin validation, timezone boundaries, Durable Object persistence, content consistency, accessibility, and write-free steady-state startup.

Update this section in the same change as `rainforce/package.json` for each
release. GitHub Releases retain their individual version archives and notes;
this README describes only the current release.

## Install or update

Run this single command in a terminal on Omarchy or another Linux desktop with a logged-in systemd user session:

```bash
curl -fsSL https://raw.githubusercontent.com/si-priam/reinforce/main/scripts/install.sh | bash
```

The installer:
- Uses your existing Bun installation when available, or installs Bun in your user account if it is missing.
- Downloads the latest versioned GitHub Release archive and verifies its SHA-256 checksum.
- Builds Rainforce and installs or updates its user-level systemd service.
- Starts the app, checks its health endpoint, and opens your browser.

Bun is a shared development runtime. Rainforce does not claim ownership of it and its uninstaller never removes or modifies Bun.

## Completely uninstall Rainforce

Run this command and confirm when prompted:

```bash
curl -fsSL https://raw.githubusercontent.com/si-priam/reinforce/main/scripts/uninstall.sh | bash
```

This removes the Rainforce application and its service, plus both the current study database and the preserved legacy database backup. **Bun is always kept**, whether it was already installed or Rainforce installed it. Other applications and development tools are not touched.

**Warning:** Uninstalling deletes all locally stored Rainforce study progress and database contents. Back up the database first if you may want it later.

## Local paths

- **App:** http://127.0.0.1:4173
- **Application source:** ~/.local/opt/rainforce
- **SQLite study data:** ~/.local/share/rainforce/rainforce.sqlite
- **Service:** rainforce.service

On the first update from an earlier installation, the installer checkpoints and copies the old SQLite database into Rainforce, verifies the copy, and retains the original database as a backup. Study data is stored separately from application source and is preserved during updates. Local installs bind to loopback by default. A self-hosted Bun deployment must set a non-loopback `HOST` and a non-empty `APP_PASSWORD`; Cloudflare Workers instead uses an `APP_PASSWORD` secret and a private Durable Object database. Only `GET /api/health` is public.

See [the application README](rainforce/README.md) for the study plan, controls, backup and recovery, and known limitations.

See [Cloudflare deployment instructions](rainforce/README.md#cloudflare-workers-deployment) to create the private Worker, its SQLite Durable Object, and its R2 backup bucket.
