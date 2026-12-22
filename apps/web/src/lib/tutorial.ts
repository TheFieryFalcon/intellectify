/**
 * How a tutorial's Markdown is shown (SPEC §3.1): lighter to look at, with nothing left out.
 * - Each idea in Key ideas opens with a bold title ("**Order matters.** …"), which becomes a subheading.
 * - A worked example's numbered steps start folded, so the student can try the problem first.
 */
export function layOutTutorial(markdown: string): string {
  return markdown
    .split(/^(?=## )/m)
    .map((section) => (section.startsWith("## Key ideas") ? subheadings(section) : section.startsWith("## Worked examples") ? foldSteps(section) : section))
    .join("");
}

const subheadings = (section: string) => section.replace(/(?<=\n\n)\*\*((?:(?!\*\*)[^\n])+?)([.:?!])\*\*[ \n]*/g, (_, title: string, end: string) => `### ${title}${/[?!]/.test(end) ? end : ""}\n\n`);

const foldSteps = (section: string) =>
  section
    .split(/^(?=### )/m)
    .map((example) => {
      const at = example.search(/^1\. /m);
      if (!example.startsWith("### ") || at < 0) return example;
      const steps = example.slice(at).trimEnd();
      const n = (steps.match(/^\d+\. /gm) ?? []).length;
      const count = n === 1 ? "1 step" : `${n} steps`;
      return `${example.slice(0, at)}<details class="steps"><summary><span class="show">Show ${count}</span><span class="hide">Hide steps</span></summary>\n\n${steps}\n\n</details>\n\n`;
    })
    .join("");
