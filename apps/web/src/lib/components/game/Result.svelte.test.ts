import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("keeps tier colors to the line-up cards: the result shows ratings as plain text", () => {
  const source = readFileSync(new URL("./Result.svelte", import.meta.url), "utf8");
  expect(source).not.toMatch(/Rating\.svelte|Lettering\.svelte|TitleLine\.svelte/);
  expect(source).toContain("eloTier(rating).name");
});
