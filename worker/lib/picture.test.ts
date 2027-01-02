import { afterEach, describe, expect, it, vi } from "vitest";
import { OWNER_UIDS } from "../../apps/web/src/lib/backend/context";
import { allowed, handlePicture, imageInfo, MAX_PICTURE_BYTES, ProfilePictures, UPLOADS_A_DAY, type PictureDeps } from "./picture";

/** A JPEG header: start, one app segment, then the frame with its size. */
const jpeg = (w = 256, h = 256) => new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 4, 1, 2, 0xff, 0xc0, 0, 17, 8, h >> 8, h & 255, w >> 8, w & 255, 3, ...Array(20).fill(0)]);
const webp = (flags: number) => new Uint8Array([...Buffer.from("RIFF0000WEBPVP8X"), 10, 0, 0, 0, flags, 0, 0, 0, 255, 0, 0, 255, 0, 0, ...Array(10).fill(0)]);

const clean = {
  status: "success",
  request: { operations: 4 },
  nudity: { sexual_activity: 0.01, sexual_display: 0.01, erotica: 0.01, very_suggestive: 0.01, suggestive: 0.9 },
  weapon: { classes: { firearm: 0.01, firearm_toy: 0.9, knife: 0.01 } },
  violence: { prob: 0.01 },
  offensive: { nazi: 0.01, asian_swastika: 0.9, confederate: 0.01, supremacist: 0.01, terrorist: 0.01, middle_finger: 0.01 },
};
function setup(answer: () => Response | Promise<Response> = () => Response.json(clean)) {
  const stores = new Map<string, ProfilePictures>();
  // One request at a time, as a Durable Object's input gate does around storage.
  let turn: Promise<unknown> = Promise.resolve();
  const sent: FormData[] = [];
  const deps: PictureDeps = {
    apiUser: "u",
    apiSecret: "s",
    firebaseProject: "p",
    claims: async (t) => {
      if (t === "bad") throw new Error("expired");
      return { sub: t, firebase: { sign_in_provider: t === "anon" ? "anonymous" : "password" } };
    },
    store: (uid) => {
      if (!stores.has(uid)) {
        const m = new Map<string, unknown>();
        stores.set(uid, new ProfilePictures({ storage: { get: async <T>(k: string) => m.get(k) as T | undefined, put: async (k, v) => void m.set(k, v), delete: async (k) => m.delete(k) } }));
      }
      return { fetch: (url, init) => (turn = turn.then(() => stores.get(uid)!.fetch(new Request(url, init)))) as Promise<Response> };
    },
    fetch: (async (_url: unknown, init: RequestInit) => {
      sent.push(init.body as FormData);
      return answer();
    }) as unknown as typeof fetch,
  };
  const call = (method: string, as: string | null, uid = "", body?: Uint8Array<ArrayBuffer>) =>
    handlePicture(new Request(`https://x.test/api/picture${uid && `/${uid}`}`, { method, body, headers: as ? { Authorization: `Bearer ${as}` } : {} }), deps);
  return { deps, sent, call };
}
afterEach(() => vi.restoreAllMocks());
const quiet = () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  return vi.spyOn(console, "error").mockImplementation(() => {});
};

describe("profile pictures", () => {
  it("stores a picture that passes, and shows it to signed-in people only", async () => {
    quiet();
    const { call, sent } = setup();
    expect((await call("GET", "bo", "ada")).status).toBe(204);
    expect((await call("POST", "ada", "", jpeg())).status).toBe(200);
    expect(sent[0]!.get("models")).toBe("nudity-2.1,weapon,violence,offensive-2.0");
    const got = await call("GET", "bo", "ada");
    expect(got.headers.get("content-type")).toBe("image/jpeg");
    expect(new Uint8Array(await got.arrayBuffer())).toEqual(jpeg());
    expect((await call("GET", null, "ada")).status).toBe(401);
    expect((await call("GET", "bad", "ada")).status).toBe(401);
  });

  it("keeps the old picture when a new one is refused or can't be checked", async () => {
    const logged = quiet();
    let answer = () => Response.json(clean);
    const { call } = setup(() => answer());
    await call("POST", "ada", "", jpeg(200, 200));
    answer = () => Response.json({ ...clean, weapon: { classes: { firearm: 0.97, knife: 0 } } });
    expect((await call("POST", "ada", "", jpeg())).status).toBe(422);
    const broken: (() => Response)[] = [
      () => Response.json({ status: "failure", error: { type: "usage_limit", code: 32 } }, { status: 429 }),
      () => Response.json({ ...clean, offensive: undefined }),
      () => new Response("<html>"),
      () => { throw new Error("timed out"); },
    ];
    for (const b of broken) {
      answer = b;
      expect((await call("POST", "ada", "", jpeg())).status).toBe(503);
    }
    expect(logged).toHaveBeenCalledTimes(broken.length);
    expect(new Uint8Array(await (await call("GET", "ada", "ada")).arrayBuffer())).toEqual(jpeg(200, 200));
  });

  it("allows 5 uploads a day, and a check that couldn't run isn't one", async () => {
    quiet();
    let down = true;
    const { call, sent } = setup(() => (down ? new Response("", { status: 500 }) : Response.json(clean)));
    expect((await call("POST", "ada", "", jpeg())).status).toBe(503);
    down = false;
    const all = await Promise.all(Array.from({ length: UPLOADS_A_DAY + 2 }, () => call("POST", "ada", "", jpeg())));
    expect(all.filter((r) => r.status === 200)).toHaveLength(UPLOADS_A_DAY);
    expect(all.filter((r) => r.status === 429)).toHaveLength(2);
    expect(sent).toHaveLength(1 + UPLOADS_A_DAY);
    expect((await call("POST", "bo", "", jpeg())).status).toBe(200);
  });

  it("sends nothing for an anonymous account, a bad file, or missing keys", async () => {
    const { call, deps, sent } = setup();
    expect((await call("POST", "anon", "", jpeg())).status).toBe(403);
    for (const bad of [new Uint8Array([1, 2, 3]), jpeg(4000, 100), webp(2), new Uint8Array(MAX_PICTURE_BYTES + 1)]) expect((await call("POST", "ada", "", bad)).status).toBe(400);
    delete deps.apiSecret;
    expect((await call("POST", "ada", "", jpeg())).status).toBe(503);
    expect(sent).toHaveLength(0);
  });

  it("lets a student remove their own, and only the owner remove someone else's", async () => {
    quiet();
    const { call } = setup();
    await call("POST", "ada", "", jpeg());
    expect((await call("DELETE", "bo", "ada")).status).toBe(403);
    expect((await call("GET", "bo", "ada")).status).toBe(200);
    expect((await call("DELETE", "ada")).status).toBe(200);
    expect((await call("GET", "bo", "ada")).status).toBe(204);
    await call("POST", "ada", "", jpeg());
    expect((await call("DELETE", OWNER_UIDS[0]!, "ada")).status).toBe(200);
    expect((await call("GET", "bo", "ada")).status).toBe(204);
  });

  it("reads a still image's size and refuses an animation", () => {
    expect(imageInfo(jpeg(300, 200))).toEqual({ type: "image/jpeg", width: 300, height: 200 });
    expect(imageInfo(webp(0))).toEqual({ type: "image/webp", width: 256, height: 256 });
    expect(imageInfo(webp(2))).toBeNull();
  });

  it("refuses each kind of picture, but not toys, swimwear, or a religious symbol", () => {
    expect(allowed(clean as never)).toBe(true);
    expect(allowed({ ...clean, nudity: { ...clean.nudity, erotica: 0.8 } } as never)).toBe(false);
    expect(allowed({ ...clean, violence: { prob: 0.8 } } as never)).toBe(false);
    expect(allowed({ ...clean, offensive: { ...clean.offensive, nazi: 0.8 } } as never)).toBe(false);
  });
});
