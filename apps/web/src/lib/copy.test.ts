/**
 * Copy rules for tips and answer feedback (SPEC §16.1): a (?) tip, tooltip or checker message says what a thing
 * does or what happened in one phrase, with no closing full stop, no string of short sentences, no · or • and American spelling. Whether a tip says only what's
 * needed (nothing the student finds out anyway) is for the writer: no test can judge it. Reads the components' source, so a new tip is checked
 * as soon as it's written.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { TIPS } from "./game/tips.svelte";
import { articleById } from "./manual/manual";
import { ITERATE_FACTS } from "./iterate.svelte";

const SRC = fileURLToPath(new URL("..", import.meta.url));
const svelteFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? svelteFiles(p) : p.endsWith(".svelte") ? [p] : [];
  });

/** Literal tip texts: `<HelpTip text="…">`, `title="…"` and the Lemma hub's notes (bound values are checked where they're defined). */
function tips(): { file: string; text: string }[] {
  const out: { file: string; text: string }[] = Object.values(TIPS).map(({ title: text }) => ({ file: join(SRC, "lib/game/tips.svelte.ts"), text }));
  for (const file of svelteFiles(SRC)) {
    const src = readFileSync(file, "utf8");
    // Shared tip texts written into a longer tip count in full.
    for (const m of src.matchAll(/<HelpTip\b[^>]*?\btext="([^"]+)"/g)) out.push({ file, text: m[1]!.replaceAll("{ITERATE_FACTS}", ITERATE_FACTS) });
    for (const m of src.matchAll(/\btitle="([^"{]+)"/g)) out.push({ file, text: m[1]! });
    // The Lemma hub's first-open notes and margin notes (dev demos hold sample theorem statements).
    if (file.includes("/routes/dev/")) continue;
    for (const m of src.matchAll(/\bnote: "([^"]+)"/g)) out.push({ file, text: m[1]! });
    for (const m of src.matchAll(/<p class="margin">([^<{]+)<\/p>/g)) out.push({ file, text: m[1]! });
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

/** Answer feedback: every checker message (packages/checker) and every line the answer card sets. `${…}` reads as X. */
const CHECKER = fileURLToPath(new URL("../../../../packages/checker/src", import.meta.url));
function feedback(): { file: string; text: string }[] {
  const out: { file: string; text: string }[] = [];
  const quoted = String.raw`"([^"]+)"|\`([^\`]+)\``;
  const add = (file: string, re: RegExp) => {
    for (const m of readFileSync(file, "utf8").matchAll(re)) out.push({ file, text: (m[1] ?? m[2]!).replace(/\$\{[^}]*\}/g, "X") });
  };
  for (const f of readdirSync(CHECKER).filter((f) => f.endsWith(".ts"))) {
    const file = join(CHECKER, f);
    add(file, new RegExp(String.raw`message: (?:${quoted})`, "g"));
    add(file, new RegExp(String.raw`IntervalError\((?:${quoted})\)`, "g"));
    add(file, new RegExp(String.raw`return (?:"([A-Z][^"]+)"|\`([A-Z][^\`]+)\`);`, "g"));
  }
  for (const file of svelteFiles(SRC)) add(file, new RegExp(String.raw`\bst\.message = (?:${quoted})`, "g"));
  return out;
}

describe("the game's tips (docs/change-of-state.md §12.2)", () => {
  it("are at most three short sentences, and lead to a manual article", () => {
    for (const { title, text, article } of Object.values(TIPS)) {
      expect(text, title).toMatch(/\.$/);
      expect(text.split(/[.!?](?:\s|$)/).length - 1, title).toBeLessThanOrEqual(3);
      expect(text.length, title).toBeLessThanOrEqual(160);
      expect(text, title).not.toMatch(/[·•]/);
      expect(text, title).not.toMatch(BRITISH);
      expect(articleById(article), article).toBeTruthy();
    }
  });
});

describe("answer feedback (SPEC §16.1)", () => {
  it("every checker message and answer-card line follows the tip rules", () => {
    const found = feedback();
    expect(found.length).toBeGreaterThan(30);
    const bad = found.map((t) => ({ ...t, problems: tipProblems(t.text) })).filter((t) => t.problems.length);
    expect(bad.map((t) => `${t.file}: "${t.text}" (${t.problems.join(", ")})`)).toEqual([]);
  });
});
