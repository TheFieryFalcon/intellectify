/**
 * Profile pictures (docs/change-of-state.md §11.1), from /api/picture. They're kept by the Worker, not in
 * Firestore: only it can store one, after the check. Signed-in people only, so each is fetched with the
 * sign-in and shown from a blob address.
 */
import type { Backend } from "./backend";

export const PICTURE_SIDE = 256;

/** By uid: an image address, or null for none (the letter picture shows). Missing until it has loaded. */
const pictures = $state<Record<string, string | null>>({});
/** Changed by every save and removal, so a load that started before one can't put the old picture back. */
const version = new Map<string, number>();
const loading = new Map<string, Promise<void>>();

export const pictureOf = (uid: string | null | undefined): string | null => (uid ? (pictures[uid] ?? null) : null);

function show(uid: string, image: Blob | null) {
  const old = pictures[uid];
  pictures[uid] = image ? URL.createObjectURL(image) : null;
  if (old) URL.revokeObjectURL(old);
  version.set(uid, (version.get(uid) ?? 0) + 1);
}

async function send(backend: Backend, path: string, init: RequestInit = {}): Promise<Response> {
  const token = await backend.idToken();
  return fetch(`/api/picture${path}`, { ...init, headers: token ? { Authorization: `Bearer ${token}` } : {} });
}

/** Load someone's picture. A failed load shows the letter and is tried again next time. */
export function loadPicture(backend: Backend | null, uid: string | null | undefined): Promise<void> {
  if (!backend || !uid) return Promise.resolve();
  const going = loading.get(uid);
  if (going) return going;
  const started = version.get(uid) ?? 0;
  const p = (async () => {
    try {
      const res = await send(backend, `/${uid}`);
      const image = res.status === 200 && res.headers.get("content-type")?.startsWith("image/") ? await res.blob() : null;
      if ((image || res.status === 204) && (version.get(uid) ?? 0) === started) show(uid, image);
    } catch {
      /* offline: the letter shows */
    } finally {
      loading.delete(uid);
    }
  })();
  loading.set(uid, p);
  return p;
}

const SAVE_ERROR: Record<number, string> = {
  400: "Couldn't read that image, try another",
  401: "Couldn't save, sign in again",
  422: "Picture not allowed",
  429: "5 uploads a day, try again tomorrow",
};

/** Check and save your own picture. Returns what went wrong, or null. */
export async function savePicture(backend: Backend, uid: string, image: Blob): Promise<string | null> {
  try {
    const res = await send(backend, "", { method: "POST", body: image });
    if (res.ok) {
      show(uid, image);
      return null;
    }
    return SAVE_ERROR[res.status] ?? "Couldn't check the picture, try again later";
  } catch {
    return "Couldn't check the picture, try again later";
  }
}

/** Remove a picture: your own, or anyone's as the owner. */
export async function removePicture(backend: Backend, uid: string): Promise<boolean> {
  const ok = await send(backend, `/${uid}`, { method: "DELETE" }).then((r) => r.ok).catch(() => false);
  if (ok) show(uid, null);
  return ok;
}

/* ───────────────────────── Cropping ───────────────────────── */

/** Where the square sits on the image: its center in image pixels, and how far in it's zoomed (1 = the largest square). */
export interface Crop {
  x: number;
  y: number;
  zoom: number;
}
export const MAX_ZOOM = 4;

export const centered = (w: number, h: number): Crop => ({ x: w / 2, y: h / 2, zoom: 1 });
/** The side of the square, in image pixels. */
export const cropSide = (w: number, h: number, c: Crop): number => Math.min(w, h) / c.zoom;

/** The nearest crop that stays on the image. */
export function clampCrop(w: number, h: number, c: Crop): Crop {
  const zoom = Math.min(MAX_ZOOM, Math.max(1, c.zoom));
  const half = Math.min(w, h) / zoom / 2;
  const keep = (v: number, size: number) => Math.min(size - half, Math.max(half, v));
  return { x: keep(c.x, w), y: keep(c.y, h), zoom };
}

/** The crop as a small picture. Drawing it afresh leaves behind the file's location and camera data. */
export async function renderCrop(image: CanvasImageSource & { width: number; height: number }, crop: Crop): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PICTURE_SIDE;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, PICTURE_SIDE, PICTURE_SIDE);
  ctx.imageSmoothingQuality = "high";
  const side = cropSide(image.width, image.height, crop);
  ctx.drawImage(image, crop.x - side / 2, crop.y - side / 2, side, side, 0, 0, PICTURE_SIDE, PICTURE_SIDE);
  const as = (type: string) => new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, 0.85));
  // Safari can't write WebP and hands back a PNG instead.
  const webp = await as("image/webp");
  const out = webp?.type === "image/webp" ? webp : await as("image/jpeg");
  if (!out) throw new Error("no image");
  return out;
}
