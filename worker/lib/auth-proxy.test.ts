import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import worker, { type Env } from "../index";
import { FIREBASE_AUTH_HOST } from "./auth-proxy";

const env = (): Env => ({ ASSETS: { fetch: vi.fn(async () => new Response("<html>app</html>", { headers: { "content-type": "text/html" } })) } });

afterEach(() => vi.unstubAllGlobals());

describe("Firebase Auth proxy", () => {
  it("passes /__/auth and /__/firebase through to firebaseapp.com, query and method intact", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => (calls.push({ url, init }), new Response("handler", { status: 200 })));
    const e = env();
    const res = await worker.fetch(new Request("https://intellectify.net/__/auth/handler?apiKey=k&authType=signInViaPopup"), e);
    expect(await res.text()).toBe("handler");
    await worker.fetch(new Request("https://intellectify.net/__/firebase/init.json"), e);
    await worker.fetch(new Request("https://intellectify.net/__/auth/handler", { method: "POST", body: "state=x" }), e);
    expect(calls.map((c) => c.url)).toEqual([
      `https://${FIREBASE_AUTH_HOST}/__/auth/handler?apiKey=k&authType=signInViaPopup`,
      `https://${FIREBASE_AUTH_HOST}/__/firebase/init.json`,
      `https://${FIREBASE_AUTH_HOST}/__/auth/handler`,
    ]);
    expect(calls[2]!.init.method).toBe("POST");
    expect(calls[2]!.init.body).toBeTruthy();
    expect(calls.every((c) => c.init.redirect === "manual")).toBe(true);
    expect(e.ASSETS.fetch).not.toHaveBeenCalled();
  });

  it("hands Firebase's redirects back to the browser rather than following them", async () => {
    vi.stubGlobal("fetch", async () => new Response(null, { status: 302, headers: { Location: "https://accounts.google.com/o/oauth2/auth" } }));
    const res = await worker.fetch(new Request("https://intellectify.net/__/auth/handler?x=1"), env());
    expect(res.status).toBe(302);
    expect(res.headers.get("Location")).toBe("https://accounts.google.com/o/oauth2/auth");
  });

  it("is reachable: wrangler sends the auth paths to the Worker", () => {
    // Without run_worker_first, these paths would get the app's index.html and sign-in would break.
    const config = JSON.parse(readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, ""));
    expect(config.assets.run_worker_first).toEqual(expect.arrayContaining(["/__/auth/*", "/__/firebase/*"]));
  });
});
