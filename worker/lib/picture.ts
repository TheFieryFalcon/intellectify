/**
 * Profile pictures (docs/change-of-state.md §11.1).
 * - POST /api/picture: the signed-in student's own picture, as JPEG or WebP bytes. Sightengine checks it, and
 *   only a pass is stored; if the check can't run, nothing changes.
 * - DELETE /api/picture: takes their own down. DELETE /api/picture/<uid>: the owner takes anyone's down.
 * - GET /api/picture/<uid>: the picture, for signed-in people only; 204 when there's none.
 *
 * Each student's picture and daily upload count are in their own Durable Object, so a new picture shows at
 * once everywhere and two uploads at the same moment can't pass the limit.
 */
import { OWNER_UIDS } from "../../apps/web/src/lib/backend/context";
import { fail, firebaseClaims, json } from "./mark";

export const SIGHTENGINE_ENDPOINT = "https://api.sightengine.com/1.0/check.json";
/** Each is one billed operation a picture. */
export const SIGHTENGINE_MODELS = "nudity-2.1,weapon,violence,offensive-2.0";
export const MAX_PICTURE_BYTES = 150_000;
/** The app sends 256 × 256. */
const MAX_PICTURE_SIDE = 512;
export const UPLOADS_A_DAY = 5;
/** Sightengine scores run 0 to 1; anything this likely is refused. */
const LIMIT = 0.5;

export interface PictureStub {
  fetch(input: string, init?: RequestInit): Promise<Response>;
}
export interface PictureDeps {
  apiUser?: string;
  apiSecret?: string;
  /** Firebase project whose ID tokens are accepted; null skips the check (local testing only). */
  firebaseProject: string | null;
  claims?: (token: string) => Promise<Claims>;
  /** A student's store. */
  store: (uid: string) => PictureStub;
  fetch: typeof fetch;
}
interface Claims {
  sub?: string;
  admin?: unknown;
  firebase?: unknown;
}
interface Who {
  uid: string;
  anonymous: boolean;
  owner: boolean;
}

const UID = /^[A-Za-z0-9_-]{1,128}$/;
const STORE = "https://picture.local/";

/* ───────────────────────── The image ───────────────────────── */

/** A still JPEG or WebP's type and size, read from its own bytes; null for anything else, animations included. */
export function imageInfo(b: Uint8Array): { type: "image/jpeg" | "image/webp"; width: number; height: number } | null {
  const tag = (i: number) => String.fromCharCode(...b.subarray(i, i + 4));
  const le = (i: number, n: number) => Array.from({ length: n }, (_, k) => (b[i + k] ?? 0) * 2 ** (8 * k)).reduce((x, y) => x + y, 0);
  if (b.length > 30 && tag(0) === "RIFF" && tag(8) === "WEBP") {
    const type = "image/webp" as const;
    const kind = tag(12);
    if (kind === "VP8 ") return { type, width: le(26, 2) & 0x3fff, height: le(28, 2) & 0x3fff };
    if (kind === "VP8L") return b[20] === 0x2f ? { type, width: (le(21, 4) % 2 ** 14) + 1, height: (Math.floor(le(21, 4) / 2 ** 14) % 2 ** 14) + 1 } : null;
    // Extended: bit 1 marks an animation, whose later frames a check might never see.
    if (kind === "VP8X") return b[20]! & 2 ? null : { type, width: le(24, 3) + 1, height: le(27, 3) + 1 };
    return null;
  }
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < b.length && b[i] === 0xff; ) {
    const m = b[i + 1]!;
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { type: "image/jpeg", height: b[i + 5]! * 256 + b[i + 6]!, width: b[i + 7]! * 256 + b[i + 8]! };
    i += 2 + b[i + 2]! * 256 + b[i + 3]!;
  }
  return null;
}

/* ───────────────────────── The check ───────────────────────── */

type Scores = Record<string, Record<string, unknown> | undefined>;
/**
 * Whether Sightengine's answer allows the picture. Throws when a score it should hold is missing, so a changed
 * or partial answer counts as no check, never as a pass.
 */
export function allowed(answer: Scores): boolean {
  const num = (v: unknown): number => {
    if (typeof v !== "number" || !Number.isFinite(v)) throw new Error("a score is missing");
    return v;
  };
  const { nudity, weapon, violence, offensive } = answer;
  const classes = weapon?.classes as Record<string, unknown> | undefined;
  const scores = [
    ...["sexual_activity", "sexual_display", "erotica", "very_suggestive"].map((k) => num(nudity?.[k])),
    ...["firearm", "knife"].map((k) => num(classes?.[k])),
    num(violence?.prob),
    // The Asian swastika is a religious symbol, so it isn't here.
    ...["nazi", "confederate", "supremacist", "terrorist", "middle_finger"].map((k) => num(offensive?.[k])),
  ];
  return scores.every((s) => s < LIMIT);
}

async function check(bytes: Uint8Array<ArrayBuffer>, type: string, deps: PictureDeps): Promise<boolean> {
  const form = new FormData();
  form.set("media", new Blob([bytes], { type }), type === "image/webp" ? "picture.webp" : "picture.jpg");
  form.set("models", SIGHTENGINE_MODELS);
  form.set("api_user", deps.apiUser!);
  form.set("api_secret", deps.apiSecret!);
  const res = await deps.fetch(SIGHTENGINE_ENDPOINT, { method: "POST", body: form, signal: AbortSignal.timeout(15_000) });
  const body = (await res.json().catch(() => ({}))) as Scores & { status?: string; error?: { type?: string; code?: number }; request?: { operations?: number } };
  if (!res.ok || (body.status as unknown) !== "success") throw new Error(`HTTP ${res.status} ${body.error?.type ?? ""} ${body.error?.code ?? ""}`.trim());
  console.log(`picture check: ${body.request?.operations} operations`);
  return allowed(body);
}

/* ───────────────────────── The routes ───────────────────────── */

async function who(req: Request, deps: PictureDeps): Promise<Who | null> {
  if (!deps.firebaseProject) return { uid: "guest", anonymous: false, owner: true };
  const token = req.headers.get("Authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return null;
  try {
    const c = await (deps.claims ?? ((t) => firebaseClaims(t, deps.firebaseProject!)))(token);
    if (!c.sub || !UID.test(c.sub)) return null;
    return { uid: c.sub, anonymous: (c.firebase as { sign_in_provider?: string } | undefined)?.sign_in_provider === "anonymous", owner: OWNER_UIDS.includes(c.sub) || c.admin === true };
  } catch {
    return null;
  }
}

/** The body, or null once it passes the limit: nothing larger is held in memory. */
async function readBody(req: Request): Promise<Uint8Array<ArrayBuffer> | null> {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_PICTURE_BYTES) return null;
  const parts: Uint8Array[] = [];
  let size = 0;
  const reader = req.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_PICTURE_BYTES) {
      await reader.cancel().catch(() => {});
      return null;
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

export const isPicturePath = (path: string) => path === "/api/picture" || path.startsWith("/api/picture/");

export async function handlePicture(req: Request, deps: PictureDeps): Promise<Response> {
  const target = new URL(req.url).pathname.slice("/api/picture/".length) || null;
  const methods = target ? ["GET", "DELETE"] : ["POST", "DELETE"];
  if (!methods.includes(req.method)) return fail(405, `use ${methods.join(" or ")}`, { Allow: methods.join(", ") });
  if (target && !UID.test(target)) return fail(404, "no such picture");
  const me = await who(req, deps);
  if (!me) return fail(401, "sign in again");

  if (req.method === "GET") {
    const res = await deps.store(target!).fetch(STORE);
    if (res.status !== 200) return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    return new Response(res.body, { headers: { "Content-Type": res.headers.get("content-type")!, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  }
  if (req.method === "DELETE") {
    if (target && target !== me.uid && !me.owner) return fail(403, "only the owner can do that");
    await deps.store(target ?? me.uid).fetch(STORE, { method: "DELETE" });
    return json({ ok: true });
  }

  if (me.anonymous) return fail(403, "sign up to add a picture");
  if (!deps.apiUser || !deps.apiSecret) return fail(503, "picture checks are not configured");
  const bytes = await readBody(req);
  const info = bytes && imageInfo(bytes);
  if (!bytes || !info || !info.width || !info.height || info.width > MAX_PICTURE_SIDE || info.height > MAX_PICTURE_SIDE) return fail(400, `send a still JPEG or WebP, at most ${MAX_PICTURE_SIDE} pixels a side`);

  const store = deps.store(me.uid);
  if ((await store.fetch(`${STORE}claim`, { method: "POST" })).status !== 200) return fail(429, "daily limit reached");
  let ok: boolean;
  try {
    ok = await check(bytes, info.type, deps);
  } catch (e) {
    console.error("picture check failed:", (e as Error).message);
    // No check happened, so it doesn't count toward the day's uploads.
    await store.fetch(`${STORE}refund`, { method: "POST" }).catch(() => {});
    return fail(503, "couldn't check the picture");
  }
  if (!ok) return fail(422, "picture not allowed");
  await store.fetch(STORE, { method: "PUT", body: bytes, headers: { "Content-Type": info.type } });
  return json({ ok: true });
}

/* ───────────────────────── The store ───────────────────────── */

interface Storage {
  get<T>(key: string): Promise<T | undefined>;
  put(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<boolean>;
}
interface Uploads {
  day: string;
  n: number;
}

/** One student's picture and how many they've uploaded today (UTC): a Durable Object named by their uid. */
export class ProfilePictures {
  private storage: Storage;
  constructor(ctx: { storage: Storage }) {
    this.storage = ctx.storage;
  }
  async fetch(req: Request): Promise<Response> {
    const { pathname } = new URL(req.url);
    const day = new Date().toISOString().slice(0, 10);
    if (pathname === "/claim" || pathname === "/refund") {
      const saved = await this.storage.get<Uploads>("uploads");
      const n = saved?.day === day ? saved.n : 0;
      if (pathname === "/claim" && n >= UPLOADS_A_DAY) return new Response(null, { status: 429 });
      await this.storage.put("uploads", { day, n: pathname === "/claim" ? n + 1 : Math.max(0, n - 1) } satisfies Uploads);
      return new Response(null, { status: 200 });
    }
    if (req.method === "PUT") {
      await this.storage.put("picture", { type: req.headers.get("content-type"), bytes: await req.arrayBuffer() });
      return new Response(null, { status: 200 });
    }
    if (req.method === "DELETE") {
      await this.storage.delete("picture");
      return new Response(null, { status: 200 });
    }
    const picture = await this.storage.get<{ type: string; bytes: ArrayBuffer }>("picture");
    return picture ? new Response(picture.bytes, { headers: { "Content-Type": picture.type } }) : new Response(null, { status: 204 });
  }
}
