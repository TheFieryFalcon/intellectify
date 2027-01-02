// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { expect, it } from "vitest";
import { Board } from "$lib/game/board.svelte";
import { sampleGame, sampleView } from "$lib/game/sample";
import { SampleTable } from "$lib/game/sampleTable.svelte";
import Turn from "./Turn.svelte";

it("opens the question on the first press, with nothing to confirm", () => {
  const table = new SampleTable(sampleView(sampleGame()));
  const target = document.createElement("div");
  const turn = mount(Turn, { target, props: { board: new Board(() => table.view, () => table) } });
  [...target.querySelectorAll("button")].find((b) => b.textContent === "Open question")!.click();
  flushSync();
  expect(table.view.supply.step).toBe("question");
  void unmount(turn);
});
