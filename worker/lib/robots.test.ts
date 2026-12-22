import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_DESCRIPTION, siteJsonLd } from "../../apps/web/src/lib/seo";
import { robotsTxt, seoFile, sitemapPaths, sitemapXml } from "./robots";

describe("search engines (SPEC §16.5b)", () => {
  it("lets them into production and points them at the sitemap", () => {
    const txt = robotsTxt("intellectify.net");
    expect(txt).toContain("Allow: /\n");
    expect(txt).toContain("Disallow: /api/");
    expect(txt).toContain("Sitemap: https://intellectify.net/sitemap.xml");
  });
  it("lists the past papers after the worksheets once a course has any (SPEC §8.7)", async () => {
    const files: Record<string, unknown> = {
      "index.json": [{ id: "specialist" }],
      "specialist/course.json": { units: [] },
      "specialist/past-papers.json": { papers: [{ year: 2025 }, { year: 2024 }], bySkill: {} },
    };
    expect(await sitemapPaths(async (p) => files[p] ?? null)).toEqual(["/", "/privacy", "/specialist/learn", "/specialist/worksheets", "/specialist/past-papers", "/specialist/past-papers/2025", "/specialist/past-papers/2024"]);
    files["specialist/past-papers.json"] = { papers: [], bySkill: {} };
    expect(await sitemapPaths(async (p) => files[p] ?? null)).not.toContain("/specialist/past-papers");
  });
  it("leaves out a course still being written (SPEC §2.2)", async () => {
    const files: Record<string, unknown> = { "index.json": [{ id: "physics", public: false }], "physics/course.json": { units: [] } };
    expect(await sitemapPaths(async (p) => files[p] ?? null)).toEqual(["/", "/privacy"]);
  });
  it("keeps them out of branch previews and any other host", () => {
    expect(robotsTxt("claude-x.preview.intellectify.net")).toBe("User-agent: *\nDisallow: /\n");
    expect(robotsTxt("intellectify.example.workers.dev")).toBe("User-agent: *\nDisallow: /\n");
  });
  it("lists the public pages, every topic, tutorial and worksheet in the sitemap, on production only", async () => {
    const files: Record<string, unknown> = {
      "index.json": [{ id: "specialist" }],
      "specialist/course.json": {
        units: [
          { sections: [{ id: "geo", skills: [{ id: "spec.a", hasTutorial: true, questionCount: 0 }, { id: "spec.b", hasTutorial: false, questionCount: 12 }] }] },
          // Nothing written yet: no topic page.
          { sections: [{ id: "calc", skills: [{ id: "spec.c", hasTutorial: false, questionCount: 0 }] }] },
        ],
      },
    };
    const read = async (p: string) => files[p] ?? null;
    expect(await sitemapPaths(read)).toEqual(["/", "/privacy", "/specialist/learn", "/specialist/topics/geo", "/specialist/learn/spec.a", "/specialist/worksheets", "/specialist/worksheets/spec.b"]);
    expect(await sitemapPaths(async () => null)).toEqual(["/", "/privacy"]);
    const xml = sitemapXml(await sitemapPaths(read));
    expect(xml).toContain("<loc>https://intellectify.net/</loc>");
    expect(xml).toContain("<loc>https://intellectify.net/specialist/learn/spec.a</loc>");
    expect(xml).not.toContain("/learn/spec.b");
    expect(xml).not.toContain("/worksheets/spec.a");
    expect(xml).not.toContain("/topics/calc");
    const prod = (await seoFile(new Request("https://intellectify.net/sitemap.xml"), read))!;
    expect(prod.headers.get("content-type")).toContain("xml");
    expect(await prod.text()).toContain("/specialist/learn/spec.a");
    expect((await seoFile(new Request("https://x.preview.intellectify.net/sitemap.xml"), read))!.status).toBe(404);
    expect(await (await seoFile(new Request("https://intellectify.net/robots.txt"), read))!.text()).toContain("Sitemap:");
    expect(await seoFile(new Request("https://intellectify.net/specialist"), read)).toBeNull();
  });
  it("routes both files to the Worker; app.html leaves the description to the layout and has the icons", () => {
    const config = readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8");
    expect(config).toContain('"/robots.txt"');
    expect(config).toContain('"/sitemap.xml"');
    // The tutorials are prerendered static files; a path that isn't a file goes to the Worker for the app shell.
    expect(config).not.toContain('"/*/learn"');
    expect(config).toContain('"not_found_handling": "none"');
    const html = readFileSync(new URL("../../apps/web/src/app.html", import.meta.url), "utf8");
    // The layout writes the description and og tags, so prerendered pages carry one each, naming the page
    // (apps/web/scripts/check-build.mjs checks the built pages). Google once showed a bare "Intellectify"
    // with no snippet, because the description only existed after the app ran.
    for (const tag of ['name="description"', 'property="og:title"', 'property="og:description"']) expect(html).not.toContain(tag);
    expect(html).toContain("<title>Intellectify</title>");
    // The icons Google shows beside the result.
    expect(html).toContain('<link rel="icon" href="/favicon.ico"');
    expect(html).toContain('<link rel="icon" href="/favicon.svg" type="image/svg+xml" />');
    for (const f of ["favicon.ico", "favicon.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "site.webmanifest"])
      expect(existsSync(new URL(`../../apps/web/static/${f}`, import.meta.url)), f).toBe(true);
  });
  it("gives structured data that can't close its script element", () => {
    const ld = siteJsonLd();
    expect(ld.startsWith('<script type="application/ld+json">')).toBe(true);
    const json = JSON.parse(ld.slice(ld.indexOf(">") + 1, ld.lastIndexOf("</script>")));
    expect(json[1]).toMatchObject({ "@type": "WebApplication", description: SITE_DESCRIPTION, applicationCategory: "EducationalApplication" });
    expect(ld.match(/<\/script>/g)).toHaveLength(1);
  });
});
