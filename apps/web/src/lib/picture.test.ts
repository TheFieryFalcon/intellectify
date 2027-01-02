/** Profile pictures in the app (docs/change-of-state.md §11.1): cropping, and what a save or load shows. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Backend } from "./backend";
import { centered, clampCrop, cropSide, loadPicture, pictureOf, removePicture, savePicture } from "./picture.svelte";

const backend = { idToken: async () => "t" } as unknown as Backend;
const image = () => new Blob(["x"], { type: "image/webp" });
const found = () => new Response("x", { headers: { "content-type": "image/webp" } });
let n = 0;
beforeEach(() => {
  vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: () => `blob:${++n}`, revokeObjectURL: () => {} }));
});
afterEach(() => vi.unstubAllGlobals());

describe("cropping", () => {
  it("starts on the largest square, in the middle", () => {
    expect(centered(800, 600)).toEqual({ x: 400, y: 300, zoom: 1 });
    expect(cropSide(800, 600, centered(800, 600))).toBe(600);
  });
  it("never leaves the image", () => {
    expect(clampCrop(800, 600, { x: -50, y: 900, zoom: 1 })).toEqual({ x: 300, y: 300, zoom: 1 });
    expect(clampCrop(800, 600, { x: 0, y: 0, zoom: 2 })).toEqual({ x: 150, y: 150, zoom: 2 });
    expect(clampCrop(800, 600, { x: 0, y: 0, zoom: 99 }).zoom).toBe(4);
  });
});

describe("saving and loading", () => {
  it("shows a picture only once it passes, and says why it didn't", async () => {
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 422 }));
    expect(await savePicture(backend, "a", image())).toBe("Picture not allowed");
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 503 }));
    expect(await savePicture(backend, "a", image())).toBe("Couldn't check the picture, try again later");
    expect(pictureOf("a")).toBeNull();
    vi.stubGlobal("fetch", async () => new Response("{}"));
    expect(await savePicture(backend, "a", image())).toBeNull();
    expect(pictureOf("a")).toMatch(/^blob:/);
  });
  it("keeps the shown picture when a load or a removal fails", async () => {
    vi.stubGlobal("fetch", async () => found());
    await loadPicture(backend, "b");
    const shown = pictureOf("b");
    vi.stubGlobal("fetch", async () => new Response("<html>", { status: 500 }));
    await loadPicture(backend, "b");
    expect(await removePicture(backend, "b")).toBe(false);
    expect(pictureOf("b")).toBe(shown);
  });
  it("a load that started before a removal doesn't bring the picture back", async () => {
    let answer!: (r: Response) => void;
    vi.stubGlobal("fetch", () => new Promise<Response>((ok) => (answer = ok)));
    const load = loadPicture(backend, "c");
    await new Promise((r) => setTimeout(r));
    const late = answer;
    vi.stubGlobal("fetch", async () => new Response("{}"));
    await removePicture(backend, "c");
    late(found());
    await load;
    expect(pictureOf("c")).toBeNull();
  });
});
