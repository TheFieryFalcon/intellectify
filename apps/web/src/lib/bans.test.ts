import { afterEach, describe, expect, it, vi } from "vitest";
import type { Backend, Ban, PublicProfile } from "./backend";
import { activeBan, banActive, banLabel, bannedUids, endOfYear, forgetBans, loadBans } from "./bans";
import { forgetBoards, loadPublicProfiles } from "./boards";

const ban = (uid: string, until: number | null): Ban => ({ uid, at: 0, until, by: "owner" });
const NOW = Date.UTC(2026, 11, 7, 2); // 7 Dec 2026, 10 am Perth

afterEach(() => {
  forgetBoards();
  vi.unstubAllGlobals();
});

describe("bans (SPEC §12.2a)", () => {
  it("are in force until their end, or for good with none", () => {
    expect(banActive(ban("a", null), NOW)).toBe(true);
    expect(banActive(ban("a", NOW + 1), NOW)).toBe(true);
    expect(banActive(ban("a", NOW), NOW)).toBe(false);
    expect([...bannedUids([ban("a", null), ban("b", NOW - 1), ban("c", NOW + 1)], NOW)]).toEqual(["a", "c"]);
    expect(activeBan([ban("b", NOW - 1)], "b", NOW)).toBeNull();
  });

  it("run to the end of the Perth year by default", () => {
    expect(endOfYear(NOW)).toBe(Date.UTC(2027, 0, 1) - 8 * 3600_000);
    // Already 2027 in Perth on the evening of 31 Dec UTC.
    expect(endOfYear(Date.UTC(2026, 11, 31, 17))).toBe(Date.UTC(2028, 0, 1) - 8 * 3600_000);
  });

  it("are labeled by their last day", () => {
    expect(banLabel(ban("a", endOfYear(NOW)), "monthly problems")).toBe("Banned from monthly problems until 31 Dec 2026");
    expect(banLabel(ban("a", null))).toBe("Banned");
  });

  it("mark banned students in the shared boards read, and a failed bans read bans no one", async () => {
    vi.stubGlobal("sessionStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} });
    const profile = (uid: string) => ({ uid, displayName: uid, xp: 1, stats: null, daily: null, achievements: {}, courses: {}, updatedAt: 0 }) as PublicProfile;
    const backend = { listPublic: async () => [profile("a"), profile("b")], listBans: async () => [ban("b", null)] } as unknown as Backend;
    expect((await loadPublicProfiles(backend, true)).map((p) => [p.uid, p.banned])).toEqual([["a", false], ["b", true]]);
    forgetBans();
    const refused = { ...backend, listBans: async () => Promise.reject(new Error("permission-denied")) } as unknown as Backend;
    expect(await loadBans(refused, true)).toEqual([]);
    expect((await loadPublicProfiles(refused, true)).every((p) => !p.banned)).toBe(true);
  });
});
