import { afterEach, describe, expect, it, vi } from "vitest";
import { deployContextFromEnv } from "../apps/web/src/lib/backend/deploy-context";
import worker, { readAsset, type Assets, type Env } from "./index";
import { inkDepsFromEnv } from "./lib/ink";
import { depsFromEnv } from "./lib/mark";

const INDEX = "<html><head><title>Intellectify</title></head><body></body></html>";
const HOME = "<html><head><title>Intellectify: WACE ATAR Study App</title></head><body><h1>Maths is for thinking</h1></body></html>";
const html = (body: string) => new Response(body, { headers: { "content-type": "text/html" } });
/** Workers static assets in "none" mode: the app shell is /200 (200.html), and a missing file is a 404. */
function assets(files: Record<string, unknown>): Assets & { seen: string[] } {
  const seen: string[] = [];
  return {
    seen,
    async fetch(input) {
      const path = new URL(typeof input === "string" ? input : input.url).pathname;
      seen.push(path);
      if (path === "/200") return html(INDEX);
      if (path === "/") return html(HOME);
      const file = files[path];
      return file === undefined ? new Response("Not found", { status: 404 }) : Response.json(file);
    },
  };
}
const env = (files: Record<string, unknown> = {}, vars: Record<string, string> = {}): Env => ({ ASSETS: assets(files), ...vars });
const BOT = "Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)";
const BROWSER = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36";

afterEach(() => vi.unstubAllGlobals());

describe("Cloudflare Worker routing", () => {
  it("reads content from the static files, and treats a missing file as missing", async () => {
    const a = assets({ "/content/maths/course.json": { name: "Maths" } });
    expect(await readAsset(a, "maths/course.json")).toEqual({ name: "Maths" });
    expect(await readAsset(a, "maths/missing.json")).toBeNull();
  });

  it("serves the app shell for a page that isn't a file, and a 404 for a missing file (SPEC §17.1a)", async () => {
    // index.html is the prerendered home page, so it can't stand in for other pages.
    const page = await worker.fetch(new Request("https://intellectify.net/specialist/practice/spec.a", { headers: { "user-agent": BROWSER } }), env());
    expect(page.status).toBe(200);
    expect(await page.text()).toBe(INDEX);
    expect(await (await worker.fetch(new Request("https://intellectify.net/leaderboards"), env())).text()).toBe(INDEX);
    for (const path of ["/content/specialist/tutorials/nope.json", "/_app/immutable/old.js", "/mathlive/fonts/x.woff2"])
      expect((await worker.fetch(new Request(`https://intellectify.net${path}`), env())).status).toBe(404);
    expect((await worker.fetch(new Request("https://intellectify.net/nope", { method: "POST" }), env())).status).toBe(404);
  });

  it("answers only POST on the API routes, and 404s unknown ones", async () => {
    const get = await worker.fetch(new Request("https://intellectify.net/api/mark"), env());
    expect(get.status).toBe(405);
    expect(get.headers.get("Allow")).toBe("POST");
    expect((await worker.fetch(new Request("https://intellectify.net/api/nope", { method: "POST" }), env())).status).toBe(404);
  });

  it("sends /api/mark to the marking handler, which needs a sign-in", async () => {
    const res = await worker.fetch(new Request("https://intellectify.net/api/mark", { method: "POST", body: "{}" }), env({}, { GROQ_API_KEY: "g" }));
    expect(res.status).toBe(401);
  });

  it("marks from the question files in the static files, not a request to itself", async () => {
    const e = env({}, { MARK_SKIP_AUTH: "1", GROQ_API_KEY: "g" });
    const body = { course: "maths", skill: "s.k", questionId: "s.k.q1", variant: 0, answers: { a: "1" } };
    const fetches: string[] = [];
    vi.stubGlobal("fetch", async (u: string) => (fetches.push(String(u)), new Response("no", { status: 404 })));
    // The test has no question file, so the worker logs the missing file; keep that expected log out of CI output.
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    await worker.fetch(new Request("https://intellectify.net/api/mark", { method: "POST", body: JSON.stringify(body) }), e);
    expect((e.ASSETS as ReturnType<typeof assets>).seen).toContain("/content/maths/questions/s.k.json");
    expect(errors).toHaveBeenCalledWith("content maths/questions/s.k.json: HTTP 404");
    errors.mockRestore();
  });

  it("gives link-preview crawlers a page's title, and people the app unchanged", async () => {
    const files = {
      "/content/specialist/question-index.json": [{ id: "spec.a", title: "Triangles Between Lines", tier: 3 }],
      "/content/specialist/course.json": { id: "specialist", name: "Mathematics Specialist", units: [] },
    };
    const url = "https://intellectify.net/specialist/problem/spec.a";
    const bot = await (await worker.fetch(new Request(url, { headers: { "user-agent": BOT } }), env(files))).text();
    expect(bot).toContain('<meta property="og:title" content="Triangles Between Lines" />');
    expect(bot).toContain("Tier 3 of 6, Mathematics Specialist");
    expect(await (await worker.fetch(new Request(url, { headers: { "user-agent": BROWSER } }), env(files))).text()).toBe(INDEX);
    // An unknown problem, or a page with nothing to name, gets the site's tags (the shell has no description).
    const other = await (await worker.fetch(new Request("https://intellectify.net/specialist/problem/nope", { headers: { "user-agent": BOT } }), env(files))).text();
    expect(other).toContain("<title>Intellectify</title>");
    expect(other).toContain('<meta property="og:title" content="Intellectify" />');
    expect(other).toContain('<meta name="description" content="Practice WACE ATAR');
    expect(other.match(/<title>/g)).toHaveLength(1);
  });

  it("calls fetch unbound: Workers throw 'Illegal invocation' for fetch called as deps.fetch", async () => {
    vi.stubGlobal("fetch", function (this: unknown) {
      if (this !== undefined && this !== globalThis) throw new TypeError("Illegal invocation");
      return Promise.resolve(new Response("ok"));
    });
    const get = () => undefined;
    expect(await (await depsFromEnv(get).fetch("https://x.test")).text()).toBe("ok");
    expect(await (await inkDepsFromEnv(get).fetch("https://x.test")).text()).toBe("ok");
  });
});

describe("deploy context", () => {
  it("is production for main on Workers Builds, a preview for other branches, and dev elsewhere", () => {
    expect(deployContextFromEnv({ WORKERS_CI: "1", WORKERS_CI_BRANCH: "main" })).toBe("production");
    expect(deployContextFromEnv({ WORKERS_CI: "1", WORKERS_CI_BRANCH: "claude/x" })).toBe("deploy-preview");
    expect(deployContextFromEnv({ CI: "true" })).toBe("dev");
  });
});
