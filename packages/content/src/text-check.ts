/**
 * Text checks on authored Markdown (questions, solutions, tutorials).
 * A dollar sign starts maths, so "pays $52 for … pays $64" renders everything between the two signs as a
 * formula. Money is written \$52. This catches a maths span that has swallowed a run of ordinary words.
 * Spelling is American (SPEC §16.1): spellingErrors names British spellings and their fix.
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

/** British → American, as stems; whole words, plurals and -ed/-ing forms included. */
const BRITISH: [RegExp, (w: string) => string][] = [
  [/\b(kilo|centi|milli)?(met|lit)res?\b/gi, (w) => w.replace(/re(s?)$/i, "er$1")],
  [/\bcentre(s|d)?\b/gi, (w) => w.replace(/tre(d?)$|tres$/i, (m, d) => (d ? "tered" : m.endsWith("s") ? "ters" : "ter"))],
  [/\b(col|fav|behavi|neighb|hon|lab)our(s|ed|ing|ite)?\b/gi, (w) => w.replace(/our/i, "or")],
  [/\b(model|travel|label|cancel|fuel|signal|total)l(ed|ing|er)\b/gi, (w) => w.replace(/ll(ed|ing|er)$/i, "l$1")],
  [/\banalys(e|ed|es|ing)\b/gi, (w) => w.replace(/ys/i, "yz")],
  [/\b(minim|maxim|recogn|normal|organ|real|summar|visual|emphas|character|parametr|rational|factor|standard|general|optim|special|anaesthet|apolog|criti)is(e|ed|es|ing|ation|ations)\b/gi, (w) => w.replace(/is(e|ed|es|ing|ation|ations)$/i, "iz$1").replace(/^anaesth/i, "anesth")],
  [/\b(programme|grey|tyre|kerb|defence|cheque)s?\b/gi, (w) => {
    const one = w.toLowerCase().replace(/s$/, "");
    const us = ({ programme: "program", grey: "gray", tyre: "tire", kerb: "curb", defence: "defense", cheque: "check" } as Record<string, string>)[one] ?? one;
    return us + (w.toLowerCase().endsWith("s") && one !== w.toLowerCase() ? "s" : "");
  }],
];

export function spellingErrors(text: string): string[] {
  const found = new Map<string, string>();
  for (const [re, fix] of BRITISH) for (const m of text.matchAll(re)) found.set(m[0], fix(m[0]));
  return [...found].map(([w, us]) => `"${w}" is British spelling; write "${us}"`);
}
