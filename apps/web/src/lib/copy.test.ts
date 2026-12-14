/**
 * Copy rules for tips (SPEC §16.1): a (?) tip or tooltip says what a thing does in one phrase, with no
 * closing full stop, no string of short sentences, no · or • and American spelling. Whether a tip says only what's
 * needed (nothing the student finds out anyway) is for the writer: no test can judge it. Reads the components' source, so a new tip is checked
 * as soon as it's written.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { ITERATE_FACTS } from "./iterate.svelte";

const SRC = fileURLToPath(new URL("..", import.meta.url));
const svelteFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? svelteFiles(p) : p.endsWith(".svelte") ? [p] : [];
  });

/** Literal tip texts: `<HelpTip text="…">` and `title="…"` (bound values are checked where they're defined). */
function tips(): { file: string; text: string }[] {
  const out: { file: string; text: string }[] = [];
  for (const file of svelteFiles(SRC)) {
    const src = readFileSync(file, "utf8");
    // Shared tip texts written into a longer tip count in full.
    for (const m of src.matchAll(/<HelpTip\b[^>]*?\btext="([^"]+)"/g)) out.push({ file, text: m[1]!.replaceAll("{ITERATE_FACTS}", ITERATE_FACTS) });
    for (const m of src.matchAll(/\btitle="([^"{]+)"/g)) out.push({ file, text: m[1]! });
  }
  return out;
}

const BRITISH = /\b(colour|centre|behaviour|favourite|organis|recognis|realis|minimis|maximis|practis|cancell|labell|modell|grey|metre)/i;

function tipProblems(text: string): string[] {
  const problems: string[] = [];
  if (/[.!?]\s+\S/.test(text)) problems.push("more than one sentence");
  if (/\.$/.test(text.trim())) problems.push("ends in a full stop");
  if (/[·•]/.test(text)) problems.push("uses · or •");
  if (BRITISH.test(text)) problems.push("British spelling");
  return problems;
}

describe("tips (SPEC §16.1)", () => {
  it("flags long, listy or British tips", () => {
    expect(tipProblems("Shows Lemmas and packs")).toEqual([]);
    expect(tipProblems("Shows Lemmas and packs. You earn them either way")).toEqual(["more than one sentence"]);
    expect(tipProblems("Moves up at the end of each school year.")).toEqual(["ends in a full stop"]);
    expect(tipProblems("Unlimited attempts · no Give up")).toEqual(["uses · or •"]);
    expect(tipProblems("Changes the colour")).toEqual(["British spelling"]);
  });

  it("every tip in the app follows the rules", () => {
    const found = tips();
    expect(found.length).toBeGreaterThan(5);
    const bad = found.map((t) => ({ ...t, problems: tipProblems(t.text) })).filter((t) => t.problems.length);
    expect(bad.map((t) => `${t.file.slice(SRC.length)}: "${t.text}" (${t.problems.join(", ")})`)).toEqual([]);
    expect(tipProblems(ITERATE_FACTS)).toEqual([]);
  });
});
