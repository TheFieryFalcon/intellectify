import { describe, expect, it } from "vitest";
import { parseProblemPath, PREVIEW_BOT, withPreview } from "./share-preview";

describe("share link previews (SPEC §16.4c)", () => {
  it("reads the course and question id from a share link", () => {
    expect(parseProblemPath("/specialist/problem/spec.combinatorics.combinations.triangles-two-lines")).toEqual({ course: "specialist", id: "spec.combinatorics.combinations.triangles-two-lines" });
    expect(parseProblemPath("/specialist/practice/x")).toBeNull();
  });
  it("adds the problem's title and tier to the page head", () => {
    const html = "<html><head><title>Intellectify</title></head><body></body></html>";
    const out = withPreview(html, { title: 'Triangles "Between" Lines', tier: 3, course: "Mathematics Specialist" }, "https://x.test/specialist/problem/a?v=1&w=who.2");
    expect(out).toContain('<meta property="og:title" content="Triangles &quot;Between&quot; Lines" />');
    expect(out).toContain('content="Try this Tier 3 Mathematics Specialist problem in Intellectify"');
    expect(out).toContain('content="https://x.test/specialist/problem/a?v=1&amp;w=who.2"');
    expect(out).toContain("<title>Triangles &quot;Between&quot; Lines – Intellectify</title>");
    expect(out.indexOf("og:title")).toBeLessThan(out.indexOf("</head>"));
  });
  it("only treats preview crawlers as bots", () => {
    expect(PREVIEW_BOT.test("Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)")).toBe(true);
    expect(PREVIEW_BOT.test("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36")).toBe(false);
  });
});
