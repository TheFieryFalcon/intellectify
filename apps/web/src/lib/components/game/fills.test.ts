import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

/** Gray means nobody's (docs/change-of-state.md §6): open regions, seats, and slots, and the unfilled part of a tech's bar. */
const NOBODYS = ["GameBoard.svelte", "GameMap.svelte", "Lobby.svelte", "Replay.svelte", "Starts.svelte", "StillMap.svelte", "Techs.svelte"];
it("uses the gray fill only for what's nobody's", () => {
  const dir = new URL("./", import.meta.url);
  const gray = readdirSync(dir).filter((f) => /\.(svelte|css)$/.test(f) && /(background|fill):[^;]*var\(--region/.test(readFileSync(new URL(f, dir), "utf8")));
  expect(gray.sort()).toEqual(NOBODYS);
});
