import {
  evictDurableObject,
  SELF,
} from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { writeScheduledBackup } from "./scheduled-backup.ts";

const auth = `Basic ${btoa("rainforce:worker-test-password")}`;

describe("Cloudflare Worker hosting", () => {
  it("requires Basic auth for pages and protected APIs while exposing health", async () => {
    const page = await SELF.fetch("https://rainforce.test/");
    expect(page.status).toBe(401);
    expect(page.headers.get("www-authenticate")).toContain("Basic");

    const api = await SELF.fetch("https://rainforce.test/api/bootstrap");
    expect(api.status).toBe(401);

    const health = await SELF.fetch("https://rainforce.test/api/health");
    expect(health.status).toBe(200);
    const healthBody = await health.json() as Record<string, unknown>;
    expect(healthBody).toMatchObject({ ok: true, runtime: "cloudflare-workers" });
    expect(healthBody).not.toHaveProperty("host");
    expect(healthBody).not.toHaveProperty("dbPath");
  });

  it("serves the authenticated SPA and PWA assets", async () => {
    for (const path of ["/", "/manifest.webmanifest", "/sw.js"]) {
      expect((await SELF.fetch(`https://rainforce.test${path}`)).status, `unauthenticated ${path}`).toBe(401);
      const response = await SELF.fetch(`https://rainforce.test${path}`, {
        headers: { authorization: auth },
      });
      expect(response.status, path).toBe(200);
    }
  });

  it("initializes and preserves the SQLite-backed app state across requests", async () => {
    const createSession = await SELF.fetch("https://rainforce.test/api/practice/sessions", {
      method: "POST",
      headers: {
        authorization: auth,
        origin: "https://rainforce.test",
        "content-type": "application/json",
      },
      body: JSON.stringify({ mode: "learning", filters: { topic: "linear-equations" } }),
    });
    expect(createSession.status).toBe(201);
    const session = await createSession.json() as { sessionId: number };
    expect(session.sessionId).toBeGreaterThan(0);

    const namespace = env.RAINFORCE_DB;
    await evictDurableObject(namespace.get(namespace.idFromName("primary")));
    const persistedSession = await SELF.fetch(`https://rainforce.test/api/practice/sessions/${session.sessionId}`, {
      headers: { authorization: auth },
    });
    expect(persistedSession.status).toBe(200);
    expect(await persistedSession.json()).toMatchObject({ session: { id: session.sessionId } });
  });

  it("supports synchronous SQL transactions and Node-compatible crypto in API writes", async () => {
    const response = await SELF.fetch("https://rainforce.test/api/evidence", {
      method: "POST",
      headers: {
        authorization: auth,
        origin: "https://rainforce.test",
        "content-type": "application/json",
      },
      body: JSON.stringify({ kind: "note", payload: { text: "Worker transaction test" } }),
    });
    expect(response.status).toBe(201);
    const result = await response.json() as { evidence: { id: string } };
    expect(result.evidence.id).toMatch(/^ev_/);
  });

  it("reports Cloudflare storage information without exposing a local path", async () => {
    const response = await SELF.fetch("https://rainforce.test/api/data/inspect", {
      headers: { authorization: auth },
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      integrity: "managed by Cloudflare",
      ftsMode: expect.stringMatching(/^(fts5|like-fallback)$/),
    });
  });

  it("writes scheduled daily and weekly backups to private R2", async () => {
    const exportCalls: number[] = [];
    await writeScheduledBackup(
      Date.parse("2026-03-01T02:00:00Z"),
      async () => {
        exportCalls.push(exportCalls.length + 1);
        return Response.json({ schemaVersion: 5 });
      },
      env.BACKUPS,
    );

    const daily = await env.BACKUPS.get("daily/2026-03-01.json");
    const weekly = await env.BACKUPS.get("weekly/2026-03-01.json");
    expect(daily).not.toBeNull();
    expect(weekly).not.toBeNull();
    expect(JSON.parse(await daily!.text()).schemaVersion).toBe(5);
    expect(exportCalls).toHaveLength(2);
  });

  it("rejects state-changing requests without a matching origin", async () => {
    const response = await SELF.fetch("https://rainforce.test/api/reset", {
      method: "POST",
      headers: { authorization: auth, "content-type": "application/json" },
      body: JSON.stringify({ confirm: "NO" }),
    });
    expect(response.status).toBe(403);

    const crossOrigin = await SELF.fetch("https://rainforce.test/api/reset", {
      method: "POST",
      headers: {
        authorization: auth,
        origin: "https://attacker.example",
        "content-type": "application/json",
      },
      body: JSON.stringify({ confirm: "NO" }),
    });
    expect(crossOrigin.status).toBe(403);
  });

  it("uses the supplied origin host irrespective of HTTP versus HTTPS", async () => {
    const response = await SELF.fetch("https://rainforce.test/api/reset", {
      method: "POST",
      headers: {
        authorization: auth,
        origin: "http://rainforce.test",
        "content-type": "application/json",
      },
      body: JSON.stringify({ confirm: "NO" }),
    });
    expect(response.status).not.toBe(403);
  });
});
