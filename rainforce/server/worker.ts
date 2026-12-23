import { DurableObject } from "cloudflare:workers";
import { buildRouter, normalizeLegacyRouteState } from "./routes.ts";
import { CloudflareSqlDatabase } from "./db/cloudflare-sql.ts";
import { ensureBaseSchema } from "./db/schema.ts";
import { applyMigrations } from "./db/migrations.ts";
import { loadContent } from "./db/content.ts";
import { ensureSessionLinks } from "./domain/sessions.ts";
import { setConfiguredTimeZone } from "./domain/dates.ts";
import { exportBackup } from "./domain/backup.ts";
import { writeScheduledBackup } from "./scheduled-backup.ts";

interface Env {
  APP_PASSWORD: string;
  TZ?: string;
  RAINFORCE_DB: DurableObjectNamespace<RainforceDatabase>;
  ASSETS: Fetcher;
  BACKUPS: R2Bucket;
}

const SECURITY_HEADERS: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "content-security-policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
};

const unauthorized = () => new Response("Authentication required.", {
  status: 401,
  headers: {
    "www-authenticate": 'Basic realm="Rainforce", charset="UTF-8"',
    "cache-control": "no-store",
    ...SECURITY_HEADERS,
  },
});

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (!env.APP_PASSWORD) {
      return new Response("APP_PASSWORD must be configured before Rainforce can be served.", {
        status: 503,
        headers: { "cache-control": "no-store", ...SECURITY_HEADERS },
      });
    }

    const url = new URL(request.url);
    const isHealthCheck = request.method === "GET" && url.pathname === "/api/health";
    if (!isHealthCheck && !isAuthorized(request, env.APP_PASSWORD)) return unauthorized();

    if (["POST", "PATCH", "PUT", "DELETE"].includes(request.method) && !hasMatchingOrigin(request)) {
      return new Response("Origin does not match the request host.", {
        status: 403,
        headers: { "cache-control": "no-store", ...SECURITY_HEADERS },
      });
    }

    const response = url.pathname.startsWith("/api/")
      ? await env.RAINFORCE_DB.get(env.RAINFORCE_DB.idFromName("primary")).fetch(request)
      : await env.ASSETS.fetch(request);
    return withSecurityHeaders(response);
  },

  scheduled(controller: ScheduledController, env: Env, context: ExecutionContext): void {
    if (!env.APP_PASSWORD) throw new Error("APP_PASSWORD must be configured before scheduled backups can run.");
    const stub = env.RAINFORCE_DB.get(env.RAINFORCE_DB.idFromName("primary"));
    context.waitUntil(writeScheduledBackup(
      controller.scheduledTime,
      () => stub.fetch("https://rainforce.internal/__internal/export", { method: "POST" }),
      env.BACKUPS,
    ));
  },
};

export class RainforceDatabase extends DurableObject<Env> {
  private readonly db: CloudflareSqlDatabase;
  private readonly ready: Promise<void>;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.db = new CloudflareSqlDatabase(ctx.storage);
    setConfiguredTimeZone(env.TZ || "UTC");
    this.ready = ctx.blockConcurrencyWhile(async () => {
      ensureBaseSchema(this.db);
      await applyMigrations(this.db, "", { createBackups: false });
      ensureSessionLinks(this.db);
      loadContent(this.db);
      normalizeLegacyRouteState(this.db);
    });
  }

  async fetch(request: Request): Promise<Response> {
    await this.ready;
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/__internal/export") {
      return exportBackup(this.db);
    }
    try {
      const router = buildRouter(this.db, "", true);
      const matched = router.match(request.method, url.pathname);
      if ("status" in matched) {
        if (matched.status === 404) return apiNotFound();
        return jsonResponse({ error: "Method not allowed." }, 405);
      }
      return await matched.handler({ req: request, url, params: matched.params });
    } catch (error) {
      console.error("API error:", error);
      return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
    }
  }
}

function isAuthorized(request: Request, expectedPassword: string): boolean {
  const encoded = request.headers.get("authorization")?.match(/^Basic\s+([A-Za-z0-9+/]+={0,2})$/i)?.[1];
  if (!encoded) return false;
  let credentials: string;
  try {
    const binary = atob(encoded);
    credentials = new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
  } catch {
    return false;
  }
  const separator = credentials.indexOf(":");
  if (separator < 0) return false;
  return constantTimeEqual(new TextEncoder().encode(credentials.slice(separator + 1)), new TextEncoder().encode(expectedPassword));
}

function constantTimeEqual(left: Uint8Array, right: Uint8Array): boolean {
  let difference = left.length ^ right.length;
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index++) {
    difference |= (left[index] || 0) ^ (right[index] || 0);
  }
  return difference === 0;
}

function hasMatchingOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const parsedOrigin = new URL(origin);
    const requestUrl = new URL(request.url);
    const requestHost = (request.headers.get("host") || requestUrl.host).toLowerCase();
    return ["http:", "https:"].includes(parsedOrigin.protocol) &&
      parsedOrigin.host.toLowerCase() === requestHost &&
      parsedOrigin.host.toLowerCase() === requestUrl.host.toLowerCase();
  } catch {
    return false;
  }
}

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  headers.set("cache-control", "no-store");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}

function apiNotFound(): Response {
  return jsonResponse({ error: "API endpoint not found." }, 404);
}
