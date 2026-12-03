import { describe, expect, it } from "vitest";
import { linkGlossary, renderMarkdown } from "./markdown";

const terms = [
  { term: "arc", definition: "Part of a circle." },
  { term: "major arc", definition: "The longer arc." },
  { term: "combination", definition: "An unordered selection." },
];

describe("glossary hovers (SPEC §3.1)", () => {
  it("links the first mention of each term, plurals too, longest match first", () => {
    const out = linkGlossary("A major arc and an arc. Two combinations, another combination.", terms);
    expect(out.match(/<dfn/g)).toHaveLength(3);
    expect(out).toContain(">major arc<span");
    expect(out).toContain(">combinations<span");
    expect(out).not.toContain(">combination<span");
  });
  it("leaves math, figures and parts of words alone", () => {
    const html = renderMarkdown("The arc $\\text{arc}$ in search of marching.", { glossary: terms });
    expect(html.match(/<dfn/g)).toHaveLength(1);
    expect(html).toContain("katex");
    expect(html).toContain("search of marching");
  });
  it("escapes definitions", () => {
    expect(linkGlossary("arc", [{ term: "arc", definition: 'a < b & "c"' }])).toContain("a &lt; b &amp; &quot;c&quot;");
  });
});

describe("line breaks", () => {
  it("keeps a student's line breaks only when asked", () => {
    expect(renderMarkdown("AD = AB Given\nCD = CB Given", { breaks: true })).toContain("<br>");
    expect(renderMarkdown("AD = AB Given\nCD = CB Given")).not.toContain("<br>");
  });
});

describe("a student's own writing (escapeHtml)", () => {
  const student = (t: string) => renderMarkdown(t, { breaks: true, escapeHtml: true });
  it("shows HTML-like text exactly as typed", () => {
    expect(student("so <b>this</b> & <i>that")).toBe("<p>so &lt;b&gt;this&lt;/b&gt; &amp; &lt;i&gt;that</p>\n");
    expect(student("typed &lt; here")).toBe("<p>typed &amp;lt; here</p>\n");
  });
  it("still typesets maths and keeps line breaks", () => {
    const html = student("We have $a<b$\nnext <line>");
    expect(html).toContain("katex");
    expect(html).toContain("<br>next &lt;line&gt;");
  });
  it("leaves authored content alone", () => {
    expect(renderMarkdown("a <b>bold</b> word")).toBe("<p>a <b>bold</b> word</p>\n");
  });
});

describe("glossary terms in context (SPEC §3.1)", () => {
  const terms = [
    { term: "inverse", definition: "Of an implication.", skill: "spec.geometry.logic" },
    { term: "inverse matrix", definition: "AB = BA = I.", skill: "spec.matrices.determinant-inverse" },
    { term: "identity", definition: "True for every value.", skill: "spec.trigonometry.compound-angles" },
  ];
  it("a bare term means the section's own longer term", () => {
    const out = linkGlossary("Find the inverse of A.", terms, "spec.matrices.arithmetic");
    expect(out).toContain("<strong>inverse matrix</strong> AB = BA = I.");
    expect(out).not.toContain("Of an implication.");
  });
  it("keeps the original meaning elsewhere, and links each term once", () => {
    expect(linkGlossary("Write the inverse.", terms, "spec.geometry.proof-methods")).toContain("<strong>inverse</strong> Of an implication.");
    expect(linkGlossary("The inverse matrix, and the inverse again.", terms, "spec.matrices.arithmetic").match(/<dfn/g)).toHaveLength(1);
    expect(linkGlossary("An identity.", terms, "spec.matrices.arithmetic")).toContain("<strong>identity</strong>");
    expect(linkGlossary("Write the inverse.", terms)).toContain("<strong>inverse</strong> Of an implication.");
  });
});
