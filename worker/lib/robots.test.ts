import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_DESCRIPTION, SITE_TITLE, siteJsonLd } from "../../apps/web/src/lib/seo";
import { robotsTxt, seoFile, sitemapPaths, sitemapXml } from "./robots";

describe("search engines (SPEC §16.5b)", () => {
  it("lets them into production and points them at the sitemap", () => {
    const txt = robotsTxt("intellectify.net");
    expect(txt).toContain("Allow: /\n");
    expect(txt).toContain("Disallow: /api/");
    expect(txt).toContain("Sitemap: https://intellectify.net/sitemap.xml");
  });
  it("keeps them out of branch previews and any other host", () => {
    expect(robotsTxt("claude-x.preview.intellectify.net")).toBe("User-agent: *\nDisallow: /\n");
    expect(robotsTxt("intellectify.example.workers.dev")).toBe("User-agent: *\nDisallow: /\n");
  });
  it("lists the public pages and every tutorial in the sitemap, on production only", async () => {
    const files: Record<string, unknown> = {
      "index.json": [{ id: "specialist" }],
      "specialist/course.json": { units: [{ sections: [{ skills: [{ id: "spec.a", hasTutorial: true }, { id: "spec.b", hasTutorial: false }] }] }] },
    };
    const read = async (p: string) => files[p] ?? null;
    expect(await sitemapPaths(read)).toEqual(["/", "/privacy", "/specialist/learn", "/specialist/learn/spec.a"]);
    expect(await sitemapPaths(async () => null)).toEqual(["/", "/privacy"]);
    const xml = sitemapXml(await sitemapPaths(read));
    expect(xml).toContain("<loc>https://intellectify.net/</loc>");
    expect(xml).toContain("<loc>https://intellectify.net/specialist/learn/spec.a</loc>");
    expect(xml).not.toContain("spec.b");
    const prod = (await seoFile(new Request("https://intellectify.net/sitemap.xml"), read))!;
    expect(prod.headers.get("content-type")).toContain("xml");
    expect(await prod.text()).toContain("/specialist/learn/spec.a");
    expect((await seoFile(new Request("https://x.preview.intellectify.net/sitemap.xml"), read))!.status).toBe(404);
    expect(await (await seoFile(new Request("https://intellectify.net/robots.txt"), read))!.text()).toContain("Sitemap:");
    expect(await seoFile(new Request("https://intellectify.net/specialist"), read)).toBeNull();
  });
  it("routes both files to the Worker, and app.html carries the home title and site description", () => {
    const config = readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8");
    expect(config).toContain('"/robots.txt"');
    expect(config).toContain('"/sitemap.xml"');
    expect(config).toContain('"/*/learn"');
    const html = readFileSync(new URL("../../apps/web/src/app.html", import.meta.url), "utf8");
    expect(html).toContain(`<meta property="og:description" content="${SITE_DESCRIPTION}" />`);
    // Search engines that don't run the app read these, so the raw page names the site (it once had only
    // "Intellectify" and no description, and Google showed that with no snippet).
    expect(html).toContain(`<title>${SITE_TITLE}</title>`);
    expect(html).toContain(`<meta name="description" content="${SITE_DESCRIPTION}" />`);
    expect(html.match(/name="description"/g)).toHaveLength(1);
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
