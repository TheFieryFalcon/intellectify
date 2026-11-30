/**
 * The Cloudflare Worker (SPEC §17.1a). Static files (the built app and its content bundles) are served by
 * Workers static assets without running this code; wrangler.jsonc sends only these paths here first:
 * - POST /api/mark, /api/transcribe, /api/ink: marking, photo reading and handwriting (worker/lib).
 * - POST /api/monthly/mark, /follow-up, /solution: monthly problems (worker/lib/monthly.ts).
 * - /<course>/problem/<id>: link previews for chat-app crawlers (SPEC §16.4c); everyone else gets the app.
 * - /__/auth/*, /__/firebase/*: Firebase Auth's sign-in pages, passed through to firebaseapp.com (lib/auth-proxy).
 */
import { isAuthPath, proxyAuth } from "./lib/auth-proxy";
import { handleInk, inkDepsFromEnv } from "./lib/ink";
import { depsFromEnv, handleMark } from "./lib/mark";
import { handleMonthlyFollowUp, handleMonthlyMark, handleMonthlySolution } from "./lib/monthly";
import { parseProblemPath, PREVIEW_BOT, withPreview } from "./lib/share-preview";
import { handleTranscribe } from "./lib/transcribe";

/** The static-files binding: only the part of Cloudflare's Fetcher this Worker uses. */
export interface Assets {
  fetch(input: Request | string): Promise<Response>;
}
export interface Env {
  ASSETS: Assets;
  [key: string]: unknown;
}

const fail = (status: number, error: string, headers: Record<string, string> = {}) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** A built content file (path under content/) from the static files; null if it's missing or not JSON. */
export async function readAsset(assets: Assets, path: string): Promise<unknown | null> {
  const res = await assets.fetch(new Request(`https://assets.local/content/${path}`));
  // A missing file comes back as the app's index.html (single-page-application mode), not a 404.
  if (!res.ok || !(res.headers.get("content-type") ?? "").includes("json")) return null;
  return res.json().catch(() => null);
}

const API: Record<string, (req: Request, env: Env) => Promise<Response>> = {
  "/api/mark": (req, env) => handleMark(req, depsFromEnv(envGetter(env), (p) => readAsset(env.ASSETS, p))),
  "/api/transcribe": (req, env) => handleTranscribe(req, depsFromEnv(envGetter(env), (p) => readAsset(env.ASSETS, p))),
  "/api/ink": (req, env) => handleInk(req, inkDepsFromEnv(envGetter(env))),
  "/api/monthly/mark": (req, env) => handleMonthlyMark(req, depsFromEnv(envGetter(env), (p) => readAsset(env.ASSETS, p))),
  "/api/monthly/follow-up": (req, env) => handleMonthlyFollowUp(req, depsFromEnv(envGetter(env), (p) => readAsset(env.ASSETS, p))),
  "/api/monthly/solution": (req, env) => handleMonthlySolution(req, depsFromEnv(envGetter(env), (p) => readAsset(env.ASSETS, p))),
};

const envGetter = (env: Env) => (k: string) => (typeof env[k] === "string" ? (env[k] as string) : undefined);

/** index.html with Open Graph tags for a shared problem, for link-preview crawlers only. */
async function sharePreview(req: Request, env: Env): Promise<Response> {
  const page = await env.ASSETS.fetch(req);
  const path = parseProblemPath(new URL(req.url).pathname);
  if (!path || !PREVIEW_BOT.test(req.headers.get("user-agent") ?? "")) return page;
  try {
    const [index, course] = await Promise.all([
      readAsset(env.ASSETS, `${path.course}/question-index.json`) as Promise<{ id: string; title: string; tier: number }[] | null>,
      readAsset(env.ASSETS, `${path.course}/course.json`) as Promise<{ name: string } | null>,
    ]);
    const q = index?.find((e) => e.id === path.id);
    if (!q || !course || !(page.headers.get("content-type") ?? "").includes("text/html")) return page;
    const headers = new Headers(page.headers);
    headers.delete("content-length");
    return new Response(withPreview(await page.text(), { title: q.title, tier: q.tier, course: course.name }, req.url), { status: page.status, headers });
  } catch {
    return page;
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (isAuthPath(pathname)) return proxyAuth(req);
    const api = API[pathname];
    if (api) return req.method === "POST" ? api(req, env) : fail(405, "use POST", { Allow: "POST" });
    if (pathname.startsWith("/api/")) return fail(404, "no such endpoint");
    return sharePreview(req, env);
  },
};
