import { describe, expect, it } from "vitest";
import { isChunkLoadError, shouldReload } from "./stale-chunk";

const store = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
};

describe("stale route code", () => {
  it("recognises failed imports in each browser's wording", () => {
    expect(isChunkLoadError(new TypeError("Failed to fetch dynamically imported module: https://x/_app/immutable/nodes/12.js"))).toBe(true);
    expect(isChunkLoadError(new TypeError("Importing a module script failed."))).toBe(true);
    expect(isChunkLoadError(new TypeError("error loading dynamically imported module: https://x/a.js"))).toBe(true);
    expect(isChunkLoadError(new Error("Cannot read properties of undefined"))).toBe(false);
    expect(isChunkLoadError(null)).toBe(false);
  });

  it("reloads an address once, not in a loop", () => {
    const s = store();
    expect(shouldReload("https://x/settings", 1000, s)).toBe(true);
    expect(shouldReload("https://x/settings", 5000, s)).toBe(false);
    expect(shouldReload("https://x/specialist/marked", 6000, s)).toBe(true);
    expect(shouldReload("https://x/specialist/marked", 40_000, s)).toBe(true);
    expect(shouldReload("https://x/settings", 1000, null)).toBe(true);
  });
});
