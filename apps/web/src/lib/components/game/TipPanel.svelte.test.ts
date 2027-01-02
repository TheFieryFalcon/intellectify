// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { expect, it, vi } from "vitest";
import { seenTips, type TipId } from "$lib/game/tips.svelte";
import TipPanel from "./TipPanel.svelte";

it("opens its own article, though closing it brings up the next tip, and waits for a subject that isn't there yet", () => {
  seenTips.reset();
  const onmore = vi.fn();
  const props = $state({ get id(): TipId { return seenTips.has("goal") ? "supply" : "goal"; }, find: () => null, onmore });
  const panel = mount(TipPanel, { target: document.body, props });
  flushSync();
  expect(document.querySelector("h3")!.textContent).toBe("How to Win");
  [...document.querySelectorAll("button")].find((b) => b.textContent === "Read more")!.click();
  flushSync();
  expect(onmore).toHaveBeenCalledWith("ways-to-win");
  expect(document.querySelector("h3")!.textContent).toBe("Supply");
  void unmount(panel);
});
