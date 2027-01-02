// @vitest-environment jsdom
/** Rolling for who picks first: every roll spins once, yours included, and a tie spins only the new one. */
import { newDraft, type StartDraft } from "@intellectify/game";
import { flushSync, mount, unmount } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PEOPLE, STRAIT } from "$lib/game/sample";

vi.mock("./GameMap.svelte", () => ({ default: () => ({}) }));
const { default: Starts } = await import("./Starts.svelte");

beforeEach(() => vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] }));
let app: ReturnType<typeof mount> | null = null;
afterEach(() => {
  if (app) unmount(app);
  app = null;
  document.body.innerHTML = "";
  vi.useRealTimers();
});

const rolled = (rolls: number[][]): StartDraft => ({ ...newDraft(STRAIT.map, 4), rolls });
function open(rolls: number[][]) {
  const props = $state({ draft: rolled(rolls), people: PEOPLE, you: 0, drawn: STRAIT, seconds: 15, onroll: () => {}, onpick: () => {} });
  app = mount(Starts, { target: document.body, props });
  flushSync();
  return (next: number[][]) => {
    props.draft = rolled(next);
    flushSync();
  };
}
/** Your row's numbers, with "Rolling" for one that's spinning. */
const mine = () => [...document.querySelectorAll(".rolls li:first-child .numbers span")].map((e) => e.getAttribute("aria-label"));
const button = () => document.querySelector(".rolls .btn")?.textContent ?? null;
const land = () => {
  vi.advanceTimersByTime(2000);
  flushSync();
};

describe("rolling for the first pick", () => {
  it("spins your own roll, even when it ties", () => {
    const set = open([[], [88], [64], [12]]);
    expect(button()).toBe("Roll");
    set([[64], [88], [64], [12]]);
    expect(mine()).toEqual(["Rolling"]);
    expect([button(), document.body.textContent!.includes("Tied")]).toEqual([null, false]);
    land();
    expect(mine()).toEqual(["64"]);
    expect(button()).toBe("Roll again");
  });
  it("spins only the new roll after a tie", () => {
    const set = open([[], [88], [64], [12]]);
    set([[64], [88], [64], [12]]);
    land();
    set([[64, 31], [88], [64], [12]]);
    expect(mine()).toEqual(["64", "Rolling"]);
    land();
    expect(mine()).toEqual(["64", "31"]);
  });
  it("shows rolls made before the page opened as they landed", () => {
    open([[64], [88], [64], [12]]);
    expect(mine()).toEqual(["64"]);
  });
});
