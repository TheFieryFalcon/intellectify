/**
 * The Cloudflare Worker (SPEC §17.1a). Static files (the built app, its prerendered public pages and the content
 * bundles) are served by Workers static assets without running this code. A path that isn't a file comes here,
 * and gets the app shell (200.html) or, under /content/, /_app/ and /mathlive/, a 404. wrangler.jsonc also sends
 * these paths here first:
 * - POST /api/mark, /api/transcribe, /api/ink: marking, photo reading and handwriting (worker/lib).
 * - POST /api/monthly/mark, /follow-up, /solution: monthly problems (worker/lib/monthly.ts).
 * - /api/picture: profile pictures, checked before they're stored (worker/lib/picture.ts).
 * - /<course> and its shareable pages (problem, practice, skill, challenge, quiz, daily, monthly, discussions):
 *   link previews for chat-app crawlers (SPEC §16.4c); everyone else gets the app. The tutorials are
 *   prerendered with their own tags, so they're static files.
 * - /robots.txt, /sitemap.xml: search engines in on production, out on previews (lib/robots, SPEC §16.5b).
 * - /__/auth/*, /__/firebase/*: Firebase Auth's sign-in pages, passed through to firebaseapp.com (lib/auth-proxy).
 */
import { isAuthPath, proxyAuth } from "./lib/auth-proxy";
import { handleInk, inkDepsFromEnv } from "./lib/ink";
import { depsFromEnv, handleMark } from "./lib/mark";
import { handleMonthlyFollowUp, handleMonthlyMark, handleMonthlySolution } from "./lib/monthly";
import { handlePicture, isPicturePath, ProfilePictures, type PictureDeps, type PictureStub } from "./lib/picture";
import { PREVIEW_BOT, SITE_PREVIEW, previewFor, withPreview } from "./lib/share-preview";
import { seoFile } from "./lib/robots";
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
  // A missing file is a 404; the content-type check also guards against an HTML page in its place.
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

/** The Worker's own exports (ctx.exports): the picture store needs no binding, so previews get their own. */
interface Ctx {
  exports: { ProfilePictures: { idFromName(name: string): unknown; get(id: unknown): PictureStub } };
}
const pictureDeps = (env: Env, ctx: Ctx): PictureDeps => {
  const get = envGetter(env);
  return {
    apiUser: get("SIGHTENGINE_API_USER"),
    apiSecret: get("SIGHTENGINE_API_SECRET"),
    firebaseProject: get("MARK_SKIP_AUTH") === "1" ? null : (get("FIREBASE_PROJECT_ID") ?? "intellectify-4357c"),
    store: (uid) => ctx.exports.ProfilePictures.get(ctx.exports.ProfilePictures.idFromName(uid)),
    fetch: (input, init) => fetch(input, init),
  };
};

const envGetter = (env: Env) => (k: string) => (typeof env[k] === "string" ? (env[k] as string) : undefined);

/** Paths that are only ever files: a missing one is a 404, never the app shell. */
const FILES_ONLY = /^\/(content|_app|mathlive)\//;

/**
 * The file at this path, or the app shell (200.html, served as /200) for a page that isn't one, so the app
 * routes it in the browser. Assets run in "none" not-found mode, since index.html is the prerendered home
 * page, not a shell (SPEC §17.1a).
 */
export async function appPage(req: Request, assets: Assets): Promise<Response> {
  const file = await assets.fetch(req);
  const { pathname } = new URL(req.url);
  if (file.status !== 404 || (req.method !== "GET" && req.method !== "HEAD") || FILES_ONLY.test(pathname)) return file;
  return assets.fetch(new Request(new URL("/200", req.url), { method: req.method, headers: req.headers }));
}

/** The page, with Open Graph tags naming it for link-preview crawlers only (SPEC §16.4c). */
async function sharePreview(req: Request, env: Env): Promise<Response> {
  const page = await appPage(req, env.ASSETS);
  if (!PREVIEW_BOT.test(req.headers.get("user-agent") ?? "") || !(page.headers.get("content-type") ?? "").includes("text/html")) return page;
  try {
    // The app shell has no description of its own: a page with nothing to name gets the site's.
    const preview = (await previewFor(new URL(req.url), (p) => readAsset(env.ASSETS, p))) ?? SITE_PREVIEW;
    const headers = new Headers(page.headers);
    headers.delete("content-length");
    return new Response(withPreview(await page.text(), preview, req.url), { status: page.status, headers });
  } catch {
    return page;
  }
}

export { ProfilePictures };

export default {
  async fetch(req: Request, env: Env, ctx?: Ctx): Promise<Response> {
    const { pathname } = new URL(req.url);
    if (isAuthPath(pathname)) return proxyAuth(req);
    const seo = await seoFile(req, (p) => readAsset(env.ASSETS, p));
    if (seo) return seo;
    if (ctx && isPicturePath(pathname)) return handlePicture(req, pictureDeps(env, ctx));
    const api = API[pathname];
    if (api) return req.method === "POST" ? api(req, env) : fail(405, "use POST", { Allow: "POST" });
    if (pathname.startsWith("/api/")) return fail(404, "no such endpoint");
    return sharePreview(req, env);
  },
};
