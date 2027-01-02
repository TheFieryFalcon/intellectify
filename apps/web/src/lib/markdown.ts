import { mapDiagrams, renderDiagram } from "@intellectify/content/diagram";
import { mapMolecules, renderMolecule } from "@intellectify/content/molecule";
import katex from "katex";
import "katex/contrib/mhchem"; // \ce{…} in Chemistry (SPEC §9.2)
import { marked } from "marked";

/**
 * Render question Markdown with $inline$ and $$display$$ LaTeX.
 * Math is rendered first and swapped back in after Markdown, so Markdown never mangles it.
 * Content comes from our own reviewed question files, so the HTML is trusted.
 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The section of a skill ID (spec.<section>.<skill>), or undefined. */
const sectionOf = (skill?: string) => skill?.split(".")[1];

interface GlossaryEntry {
  term: string;
  definition: string;
  skill?: string;
}
interface GlossaryMatcher {
  byKey: Map<string, GlossaryEntry>;
  re: RegExp;
}
const matchers = new WeakMap<GlossaryEntry[], Map<string, GlossaryMatcher>>();

/**
 * What a glossary matches for text in a section. Kept for each glossary array and section, since building it takes
 * far longer than using it, and a page renders hundreds of pieces of text. A glossary array is never changed in place.
 */
function glossaryMatcher(terms: GlossaryEntry[], here: string | undefined): GlossaryMatcher {
  let bySection = matchers.get(terms);
  if (!bySection) matchers.set(terms, (bySection = new Map()));
  const known = bySection.get(here ?? "");
  if (known) return known;
  const byKey = new Map(terms.map((t) => [t.term.toLowerCase(), t]));
  if (here) {
    const local = terms.filter((t) => sectionOf(t.skill) === here);
    for (const [key, t] of byKey) {
      if (sectionOf(t.skill) === here) continue;
      const word = new RegExp(`(?<![\\w-])${reEsc(key)}(?![\\w-])`, "i");
      const wider = local.filter((u) => u.term.toLowerCase() !== key && word.test(u.term)).sort((a, b) => a.term.length - b.term.length)[0];
      if (wider) byKey.set(key, wider);
    }
  }
  const sorted = [...byKey.keys()].sort((a, b) => b.length - a.length);
  const re = new RegExp(`(?<![\\w@-])(${sorted.map(reEsc).join("|")})(s|es)?(?![\\w@-])`, "gi");
  const made = { byKey, re };
  bySection.set(here ?? "", made);
  return made;
}

/**
 * Glossary hovers (SPEC §3.1): the first mention of each term (or its plural) becomes a <dfn> with its
 * definition, shown on hover, tap or focus. Runs on the text with math and figures already set aside.
 *
 * `skill` is the skill the text belongs to. Where its section defines a longer term that contains a term from
 * elsewhere ("inverse matrix" contains the logic term "inverse"), a bare mention means the section's own term
 * and shows its definition.
 */
export function linkGlossary(text: string, terms: GlossaryEntry[], skill?: string): string {
  if (!terms.length) return text;
  const { byKey, re } = glossaryMatcher(terms, sectionOf(skill));
  const used = new Set<string>();
  return text.replace(re, (whole: string, word: string, _plural: string | undefined, at: number) => {
    // Not in headings: the first mention in the text itself shows the definition.
    if (/^#{1,6} /.test(text.slice(text.lastIndexOf("\n", at - 1) + 1, at))) return whole;
    const t = byKey.get(word.toLowerCase());
    if (!t || used.has(t.term)) return whole;
    used.add(t.term);
    return `<dfn class="gloss" tabindex="0">${whole}<span class="gloss-def" role="tooltip"><strong>${esc(t.term)}</strong> ${esc(t.definition)}</span></dfn>`;
  });
}

/**
 * `breaks`: a single newline is a line break (a student's own writing keeps the lines they typed);
 * otherwise Markdown joins lines into one paragraph, as authored content expects.
 */
/**
 * `escapeHtml`: HTML-like text (`<b>`, `&lt;`) shows exactly as typed instead of being applied, for a
 * student's own writing. Maths is set aside first, so `$a<b$` still typesets.
 */
export function renderMarkdown(src: string, opts: { inline?: boolean; breaks?: boolean; escapeHtml?: boolean; glossary?: { term: string; definition: string; skill?: string }[]; skill?: string } = {}): string {
  // Diagrams first (SPEC §9.4): their YAML must not be touched by the math or Markdown passes.
  const figures: string[] = [];
  const tex = (t: string) => katex.renderToString(t, { throwOnError: false, strict: "ignore" });
  const figure = (html: string) => (figures.push(html), `\n\n@@FIG${figures.length - 1}@@\n\n`);
  const failed = (err: Error) => figure(`<pre class="diagram-error">${err.message.replace(/</g, "&lt;")}</pre>`);
  src = mapDiagrams(src, (d) => figure(`<figure class="diagram-wrap">${renderDiagram(d, tex)}</figure>`), failed);
  src = mapMolecules(src, (m) => figure(`<figure class="diagram-wrap">${renderMolecule(m)}</figure>`), failed);
  const math: string[] = [];
  const keep = (tex: string, displayMode: boolean) => {
    math.push(katex.renderToString(tex.trim(), { displayMode, throwOnError: false, strict: "ignore" }));
    return `@@MATH${math.length - 1}@@`;
  };
  const protectedSrc = src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t: string) => keep(t, true))
    .replace(/(?<!\\)\$([^$]+?)\$/g, (_, t: string) => keep(t, false))
    .replace(/\\\$/g, "$");
  const safe = opts.escapeHtml ? protectedSrc.replace(/&/g, "&amp;").replace(/</g, "&lt;") : protectedSrc;
  const linked = opts.glossary?.length ? linkGlossary(safe, opts.glossary, opts.skill) : safe;
  const breaks = !!opts.breaks;
  const html = opts.inline ? (marked.parseInline(linked, { async: false, breaks }) as string) : (marked.parse(linked, { async: false, breaks }) as string);
  return html
    .replace(/@@MATH(\d+)@@/g, (_, i: string) => math[Number(i)]!)
    .replace(/(?:<p>)?@@FIG(\d+)@@(?:<\/p>)?/g, (_, i: string) => figures[Number(i)]!);
}

/**
 * A student's own writing (discussion posts, SPEC §14.1): Markdown and LaTeX, no diagrams or glossary,
 * sanitized by `purify` (DOMPurify in the browser) before KaTeX output is swapped back in.
 * Spoilers: `||label: hidden||` or `||hidden||` become blurred spans revealed on click, with the label
 * (or "Spoiler") as a tooltip. Math and Markdown work inside them.
 */
export function renderUserMarkdown(src: string, purify: (html: string) => string): string {
  const math: string[] = [];
  const keep = (tex: string, displayMode: boolean) => {
    math.push(katex.renderToString(tex.trim(), { displayMode, throwOnError: false, strict: "ignore", trust: false, maxExpand: 500, maxSize: 20 }));
    return `@@MATH${math.length - 1}@@`;
  };
  const spoilers: { label: string; body: string }[] = [];
  const withSpoilers = src.replace(/\|\|([\s\S]+?)\|\|/g, (_, inner: string) => {
    const m = /^([^:$|\n]{1,60}):\s([\s\S]+)$/.exec(inner);
    spoilers.push(m ? { label: m[1]!.trim(), body: m[2]! } : { label: "", body: inner });
    return `@@SPOIL${spoilers.length - 1}@@`;
  });
  const protect = (t: string) =>
    t
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, x: string) => keep(x, true))
      .replace(/(?<!\\)\$([^$]+?)\$/g, (_, x: string) => keep(x, false))
      .replace(/\\\$/g, "$")
      // Raw HTML shows as typed (and "x < 3" stays text); the sanitizer is a second layer.
      .replace(/</g, "&lt;");
  const md = (t: string, inline: boolean) => purify((inline ? marked.parseInline(protect(t), { async: false, breaks: true }) : marked.parse(protect(t), { async: false, breaks: true })) as string);
  const spoilerHtml = spoilers.map(
    (sp) => `<span class="spoiler" tabindex="0" role="button" aria-label="${esc(sp.label ? `Spoiler: ${sp.label}` : "Spoiler")}" data-label="${esc(sp.label || "Spoiler")}"><span class="spoiler-body">${md(sp.body, true)}</span></span>`,
  );
  return md(withSpoilers, false)
    .replace(/@@SPOIL(\d+)@@/g, (_, i: string) => spoilerHtml[Number(i)]!)
    .replace(/@@MATH(\d+)@@/g, (_, i: string) => math[Number(i)]!);
}
