import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITE_DESCRIPTION, siteJsonLd } from "../../apps/web/src/lib/seo";
import { robotsTxt, seoFile, sitemapXml } from "./robots";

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
  it("lists the public pages in the sitemap, on production only", async () => {
    expect(sitemapXml()).toContain("<loc>https://intellectify.net/</loc>");
    expect(sitemapXml()).toContain("<loc>https://intellectify.net/privacy</loc>");
    const prod = seoFile(new Request("https://intellectify.net/sitemap.xml"))!;
    expect(prod.headers.get("content-type")).toContain("xml");
    expect(seoFile(new Request("https://x.preview.intellectify.net/sitemap.xml"))!.status).toBe(404);
    expect(await seoFile(new Request("https://intellectify.net/robots.txt"))!.text()).toContain("Sitemap:");
    expect(seoFile(new Request("https://intellectify.net/specialist"))).toBeNull();
  });
  it("routes both files to the Worker, and app.html carries the site description", () => {
    const config = readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8");
    expect(config).toContain('"/robots.txt"');
    expect(config).toContain('"/sitemap.xml"');
    const html = readFileSync(new URL("../../apps/web/src/app.html", import.meta.url), "utf8");
    expect(html.match(new RegExp(`content="${SITE_DESCRIPTION}"`, "g"))).toHaveLength(2);
  });
  it("gives structured data that can't close its script element", () => {
    const ld = siteJsonLd();
    expect(ld.startsWith('<script type="application/ld+json">')).toBe(true);
    const json = JSON.parse(ld.slice(ld.indexOf(">") + 1, ld.lastIndexOf("</script>")));
    expect(json[1]).toMatchObject({ "@type": "WebApplication", description: SITE_DESCRIPTION, applicationCategory: "EducationalApplication" });
    expect(ld.match(/<\/script>/g)).toHaveLength(1);
  });
});
