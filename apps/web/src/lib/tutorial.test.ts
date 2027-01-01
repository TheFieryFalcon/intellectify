import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { linkGlossary, renderMarkdown } from "./markdown";
import { layOutTutorial } from "./tutorial";

const md = `## Key ideas

**Order matters.** Here is **why**, in a line.

A paragraph with no title.

**What if $a = 0$?**
Then it fails.

- **In a list.** This stays bold.

## Method

1. **Read it.** Not a step to fold.

## Worked examples

### Example 1
Find $x$.

1. Add.
2. Subtract:

$$x = 1$$

### Example 2
Find $y$.

1. Done.

## Watch out
- **Signs.** Check them.
`;

describe("layOutTutorial", () => {
  const out = layOutTutorial(md);
  it("turns the bold title of an idea into a subheading, and only there", () => {
    expect(out).toContain("### Order matters\n\nHere is **why**, in a line.");
    expect(out).toContain("### What if $a = 0$?\n\nThen it fails.");
    expect(out).toContain("- **In a list.** This stays bold.");
    expect(out).toContain("1. **Read it.** Not a step to fold.");
    expect(out).toContain("- **Signs.** Check them.");
  });
  it("folds each example's steps, but not its problem", () => {
    const html = renderMarkdown(out);
    expect(html.match(/<details class="steps">/g)).toHaveLength(2);
    expect(html).toMatch(/Show 2 steps[\s\S]*Show 1 step</);
    expect(html.indexOf("Example 1")).toBeLessThan(html.indexOf("<details"));
    expect(html).toMatch(/<\/summary>\s*<ol>\s*<li>Add/);
    expect(html.lastIndexOf("</details>")).toBeLessThan(html.indexOf("Watch out"));
  });
  it("keeps every word", () => {
    const words = (s: string) => s.replace(/<summary>.*?<\/summary>/g, "").replace(/<[^>]*>|[*#.]/g, "").split(/\s+/).filter(Boolean);
    expect(words(out)).toEqual(words(md));
  });
});

describe("glossary terms in headings", () => {
  it("are left alone, so the first mention in the text shows the definition", () => {
    const out = linkGlossary("### The mole ratio\n\nThe mole ratio of two", [{ term: "mole ratio", definition: "d" }]);
    expect(out).toMatch(/^### The mole ratio\n\nThe <dfn/);
  });
});

describe("maths in component styles", () => {
  it("no component resizes every SVG inside its Markdown: KaTeX draws root signs as SVGs, and they vanish", () => {
    const src = fileURLToPath(new URL("..", import.meta.url));
    const files = (readdirSync(src, { recursive: true }) as string[]).filter((f) => f.endsWith(".svelte"));
    expect(files.length).toBeGreaterThan(50);
    expect(files.filter((f) => /:global\(svg\)/.test(readFileSync(join(src, f), "utf8")))).toEqual([]);
  });
});
