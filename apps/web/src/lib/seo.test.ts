// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { SITE_DESCRIPTION, setDescription } from "./seo";

describe("page description (SPEC §16.5b)", () => {
  it("rewrites index.html's description tag instead of adding a second", () => {
    document.head.innerHTML = `<meta name="description" content="${SITE_DESCRIPTION}" />`;
    setDescription(document, "Tutorials for WACE ATAR");
    setDescription(document, "Combinations: choosing groups");
    const tags = document.head.querySelectorAll('meta[name="description"]');
    expect(tags).toHaveLength(1);
    expect(tags[0]!.getAttribute("content")).toBe("Combinations: choosing groups");
  });

  it("adds the tag when the page has none", () => {
    document.head.innerHTML = "";
    setDescription(document, SITE_DESCRIPTION);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(SITE_DESCRIPTION);
  });
});
