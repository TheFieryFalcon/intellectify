// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { expect, it } from "vitest";
import { Board } from "$lib/game/board.svelte";
import { sampleGame, sampleView } from "$lib/game/sample";
import { SampleTable } from "$lib/game/sampleTable.svelte";
import AlliancePanel from "./AlliancePanel.svelte";

it.each([[0, true], [20, false]])("with %i in reserve, accepting Cal's offer is off: %s", (reserve, off) => {
  const view = sampleView(sampleGame());
  view.game = structuredClone(view.game);
  view.game.players[view.you]!.reserve = reserve;
  const table = new SampleTable(view);
  const target = document.createElement("div");
  const panel = mount(AlliancePanel, { target, props: { board: new Board(() => table.view, () => table), seat: 2 } });
  flushSync();
  const accept = [...target.querySelectorAll("button")].find((b) => b.textContent === "Accept")!;
  expect(accept.disabled).toBe(off);
  expect(target.textContent!.includes("in your reserve")).toBe(off);
  void unmount(panel);
});
