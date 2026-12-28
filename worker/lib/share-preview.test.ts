import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PREVIEW_BOT, previewFor, withPreview, type ReadContent } from "./share-preview";

const course = {
  id: "specialist",
  name: "Mathematics Specialist",
  units: [
    {
      number: 1,
      year: 11,
      sections: [
        {
          id: "combinatorics",
          name: "Combinatorics",
          skills: [
            { id: "spec.comb.combinations", name: "Combinations", summary: "Choosing groups when order doesn't matter.", questionCount: 30, hasTutorial: true },
            { id: "spec.comb.pigeonhole", name: "Pigeonhole principle", summary: "x".repeat(300), questionCount: 10 },
          ],
        },
        { id: "geometry", name: "Geometry", skills: [] },
      ],
    },
  ],
  monthly: [
    { month: "2026-12", yearGroup: 12, title: "A Year 12 Problem" },
    { month: "2026-12", yearGroup: 11, title: "Average Path of a Hesitant Robot" },
    { month: "2027-01", yearGroup: 12, title: "Next Month's Problem" },
  ],
};
const files: Record<string, unknown> = {
  "specialist/course.json": course,
  "specialist/question-index.json": [{ id: "spec.comb.combinations.a", title: "Triangles Between Lines", tier: 3, skill: "spec.comb.combinations" }],
  "specialist/reviews/section-combinatorics.json": { challenge: new Array(12).fill({}) },
};
const read: ReadContent = async (p) => files[p] ?? null;
const at = (path: string) => previewFor(new URL(`https://intellectify.net${path}`), read, Date.UTC(2026, 11, 15));

describe("link previews (SPEC §16.4c)", () => {
  it("names a shared problem, its tier and its skill", async () => {
    expect(await at("/specialist/problem/spec.comb.combinations.a?v=1&w=who.2")).toEqual({
      title: "Triangles Between Lines",
      description: "Tier 3 of 6 in Combinations, Mathematics Specialist. Can you solve it?",
    });
    expect(await at("/specialist/problem/nope")).toBeNull();
  });

  it("describes a course's home, counting the questions in every pool", async () => {
    // Without the course list's counts, practice questions alone.
    expect(await at("/specialist")).toEqual({ title: "Mathematics Specialist", description: "WACE ATAR mastery practice. 2 skills, 40 questions." });
    files["index.json"] = [{ id: "specialist", questions: { practice: 40, sectionQuiz: 900, unitQuiz: 46, challenge: 50 } }];
    expect((await at("/specialist"))?.description).toBe("WACE ATAR mastery practice. 2 skills, 1,036 questions.");
    delete files["index.json"];
  });

  it("names a skill on its tutorial, practice and skill pages, with a long summary clipped", async () => {
    expect(await at("/specialist/learn/spec.comb.combinations")).toEqual({
      title: "Tutorial: Combinations",
      description: "Choosing groups when order doesn't matter.\nMathematics Specialist, Unit 1: Combinatorics",
    });
    expect((await at("/specialist/practice/spec.comb.combinations"))?.title).toBe("Practice: Combinations");
    expect((await at("/specialist/skill/spec.comb.combinations"))?.title).toBe("Combinations");
    const long = await at("/specialist/skill/spec.comb.pigeonhole");
    expect(long?.description.split("\n")[0]).toHaveLength(200);
    expect(long?.description).toContain("…");
    expect(await at("/specialist/learn/nope")).toBeNull();
    expect(await at("/specialist/learn")).toEqual({
      title: "Mathematics Specialist Tutorials",
      description: "1 tutorial for WACE ATAR. Each teaches a skill from scratch, up to a typical exam question.",
    });
  });

  it("names quizzes and Challenges", async () => {
    expect(await at("/specialist/challenge/combinatorics")).toEqual({
      title: "Section Challenge: Combinatorics",
      description: "12 hard problems in rising difficulty.\nMathematics Specialist, Unit 1",
    });
    expect((await at("/specialist/challenge/geometry"))?.description).toMatch(/^Hard problems/);
    expect(await at("/specialist/quiz/section/geometry")).toEqual({ title: "Section Quiz: Geometry", description: "Mathematics Specialist, Unit 1" });
    expect(await at("/specialist/quiz/unit/1")).toEqual({ title: "Unit 1 Quiz", description: "Combinatorics, Geometry\nMathematics Specialist" });
    expect(await at("/specialist/quiz/unit/9")).toBeNull();
  });

  it("names the month's problems on the monthly page, or the month asked for", async () => {
    expect(await at("/specialist/monthly")).toEqual({
      title: "Monthly Problem: December 2026",
      description: "Year 11: Average Path of a Hesitant Robot\nYear 12: A Year 12 Problem\nTier 6, Mathematics Specialist",
    });
    expect((await at("/specialist/monthly?m=2026-11"))?.title).toBe("Monthly Problem");
    // A problem written ahead isn't named until its month starts in Perth.
    expect((await at("/specialist/monthly?m=2027-01"))?.title).toBe("Monthly Problem");
    expect((await previewFor(new URL("https://x.test/specialist/monthly"), read, Date.UTC(2026, 11, 31, 16)))?.description).toContain("Next Month's Problem");
    // The month is Perth's: 4pm UTC on 30 Nov is already December there.
    expect((await previewFor(new URL("https://x.test/specialist/monthly"), read, Date.UTC(2026, 10, 30, 16)))?.title).toBe("Monthly Problem: December 2026");
  });

  it("describes the daily problem and discussion threads", async () => {
    expect((await at("/specialist/daily"))?.title).toBe("Daily Problem");
    expect((await at("/specialist/discussions"))?.title).toBe("Discussions");
    expect(await at("/specialist/discussions/2026-12-01:specialist:11")).toEqual({ title: "Daily Problem Discussion: 1 Dec 2026", description: "Year 11, Mathematics Specialist" });
    expect(await at("/specialist/discussions/2026-12%3Aspecialist%3A11")).toEqual({
      title: "Discussion: Average Path of a Hesitant Robot",
      description: "Monthly problem, December 2026\nYear 11, Mathematics Specialist",
    });
    expect((await at("/specialist/discussions/2027-01:specialist:12"))?.title).toBe("Monthly Problem Discussion: January 2027");
    expect(await at("/specialist/discussions/2026-12-01:other:11")).toBeNull();
  });

  it("leaves other pages, unknown courses and bad paths to the site-wide tags", async () => {
    expect(await at("/specialist/history")).toBeNull();
    expect(await at("/nope/daily")).toBeNull();
    expect(await at("/specialist/learn/%E0%A4%A")).toBeNull();
  });

  it("replaces the site-wide tags and title in index.html", () => {
    const html = [
      "<html><head>",
      "    <title>Intellectify</title>",
      '    <meta property="og:site_name" content="Intellectify" />',
      '    <meta property="og:title" content="Intellectify" />',
      '    <meta property="og:description" content="Mastery practice" />',
      '    <meta name="description" content="Mastery practice" />',
      '    <meta name="twitter:card" content="summary" />',
      "</head><body></body></html>",
    ].join("\n");
    const out = withPreview(html, { title: 'Triangles "Between" Lines', description: "Line one\nLine two" }, "https://x.test/specialist/problem/a?v=1&w=who.2");
    expect(out).toContain('<meta property="og:title" content="Triangles &quot;Between&quot; Lines" />');
    expect(out).toContain('<meta property="og:description" content="Line one&#10;Line two" />');
    expect(out).toContain('content="https://x.test/specialist/problem/a?v=1&amp;w=who.2"');
    expect(out).toContain("<title>Triangles &quot;Between&quot; Lines – Intellectify</title>");
    expect(out).toContain('<meta property="og:site_name" content="Intellectify" />');
    expect(out).not.toContain("Mastery practice");
    expect(out.match(/og:title/g)).toHaveLength(1);
    expect(out.match(/twitter:card/g)).toHaveLength(1);
    // One search description, the page's own.
    expect(out.match(/name="description"/g)).toHaveLength(1);
    expect(out).toContain('<meta name="description" content="Line one&#10;Line two" />');
    expect(out.indexOf("og:title")).toBeLessThan(out.indexOf("</head>"));
  });

  it("only treats preview crawlers as bots", () => {
    expect(PREVIEW_BOT.test("Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)")).toBe(true);
    expect(PREVIEW_BOT.test("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36")).toBe(false);
  });

  it("runs the Worker first on every previewed page and every course's home, but not the prerendered tutorials (wrangler.jsonc)", () => {
    const root = new URL("../../", import.meta.url);
    const config = readFileSync(new URL("wrangler.jsonc", root), "utf8");
    const patterns = JSON.parse(/"run_worker_first":\s*(\[[^\]]*\])/.exec(config)![1]!) as string[];
    for (const p of ["/*/learn", "/*/learn/*"]) expect(patterns).not.toContain(p);
    for (const p of ["/*/problem/*", "/*/practice/*", "/*/skill/*", "/*/challenge/*", "/*/quiz/*", "/*/daily", "/*/monthly", "/*/discussions", "/*/discussions/*"]) expect(patterns).toContain(p);
    for (const id of readdirSync(new URL("content/curriculum/", root))) expect(patterns).toContain(`/${id}`);
  });

  it("ships site-wide tags in index.html for every other page", () => {
    const html = readFileSync(new URL("../../apps/web/src/app.html", import.meta.url), "utf8");
    for (const tag of ["og:site_name", "og:type", "twitter:card", "theme-color"]) expect(html).toContain(tag);
  });
});
