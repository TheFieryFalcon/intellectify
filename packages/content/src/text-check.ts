/**
 * Text checks on authored Markdown (questions, solutions, tutorials).
 * A dollar sign starts maths, so "pays $52 for … pays $64" renders everything between the two signs as a
 * formula. Money is written \$52. This catches a maths span that has swallowed a run of ordinary words.
 */
const MATH = /(?<!\\)\$\$([\s\S]+?)\$\$|(?<!\\)\$([^$]+?)\$/g;

export function mathTextErrors(text: string): string[] {
  const errors: string[] = [];
  for (const m of text.matchAll(MATH)) {
    const inner = m[1] ?? m[2] ?? "";
    const bare = inner.replace(/\\(text|mathrm|operatorname|textbf|mbox)\{[^}]*\}/g, "").replace(/\\[a-zA-Z]+/g, "");
    if (/\b[a-zA-Z]{3,}[\s.,;:]+[a-zA-Z]{3,}\b/.test(bare))
      errors.push(`"$${inner.slice(0, 40).replace(/\s+/g, " ")}…$" reads as maths around ordinary words; write money as \\$52`);
  }
  return errors;
}
