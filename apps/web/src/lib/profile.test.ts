// @vitest-environment jsdom
// jsdom compiles the stores as client code, so their deriveds and effects really run.
import { describe, expect, it } from "vitest";
import { flushSync } from "svelte";
import type { Backend, User } from "./backend/types";
import { headerReader } from "./header.fixture.svelte";
import { profileFor } from "./profile.svelte";
import { sameUser } from "./session.svelte";

describe("profileFor", () => {
  it("keeps the header updating after the session reports the same user again", () => {
    // Loads never finish: this is about reactivity, not loading.
    const backend = new Proxy({}, { get: () => () => new Promise(() => {}) }) as unknown as Backend;
    const user: User = { uid: "u1", displayName: "A", email: null, local: false };
    const header = headerReader(backend, user);
    flushSync();
    const store = profileFor(backend, user)!;
    expect(header.seen.level).toBe(store.progress.level);

    // Firebase reports the signed-in user twice at startup, each time as a new object.
    header.setUser({ ...user });
    flushSync();

    store.profile.xp = 50_000;
    store.economy.state = { ...store.economy.state, lemmasEarned: 2250 };
    flushSync();
    expect(header.seen.level).toBeGreaterThan(1);
    expect(header.seen.level).toBe(store.progress.level);
    expect(header.seen.balance).toBe(2250);
  });
});

describe("sameUser", () => {
  const u: User = { uid: "u1", displayName: "A", email: null, local: false };
  it("treats a fresh but equal user as the same, and any change as different", () => {
    expect(sameUser(u, { ...u })).toBe(true);
    expect(sameUser(u, { ...u, displayName: "B" })).toBe(false);
    expect(sameUser(u, { ...u, google: true })).toBe(false);
    expect(sameUser(null, u)).toBe(false);
    expect(sameUser(null, null)).toBe(true);
  });
});

describe("hub notes", () => {
  it("a dismissed note is saved to the account once", async () => {
    const { ProfileStore } = await import("./profile.svelte");
    const { vi } = await import("vitest");
    const dismissHubNote = vi.fn().mockResolvedValue(undefined);
    const backend = { dismissHubNote } as unknown as Backend;
    const s = new ProfileStore(backend, { uid: "u2", displayName: "B", email: null, local: false });
    s.loaded = true;
    s.dismissHubNote("theorems");
    s.dismissHubNote("theorems");
    expect(s.profile.hubNotes).toEqual(["theorems"]);
    expect(dismissHubNote).toHaveBeenCalledTimes(1);
    expect(dismissHubNote).toHaveBeenCalledWith("u2", "theorems");
  });
});
