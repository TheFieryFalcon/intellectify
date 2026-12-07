/**
 * Search (SPEC §16.5b): the site's address, its description and the structured data on the home page.
 * app.html carries the same title and description (a test keeps them equal); the Worker serves robots.txt and the
 * sitemap (worker/lib/robots.ts).
 */
export const SITE = "https://intellectify.net";

/** The home page's title, also index.html's, so a search engine that doesn't run the app still reads it. */
export const SITE_TITLE = "Intellectify: WACE ATAR Study App for Western Australia";

export const SITE_DESCRIPTION =
  "Practice WACE ATAR Mathematics Specialist skill by skill, from first steps to harder than any exam, with adaptive questions, instant checking and marked written answers.";

/** Puts a page's description in the document's one description tag, adding the tag if it's missing. */
export function setDescription(doc: Document, description: string): void {
  let tag = doc.head.querySelector('meta[name="description"]');
  if (!tag) {
    tag = doc.createElement("meta");
    tag.setAttribute("name", "description");
    doc.head.append(tag);
  }
  tag.setAttribute("content", description);
}

/** schema.org data for search results: the site's name, and what the app is and who it's for. */
export function siteJsonLd(): string {
  const data = [
    { "@context": "https://schema.org", "@type": "WebSite", name: "Intellectify", url: `${SITE}/` },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Intellectify",
      url: `${SITE}/`,
      description: SITE_DESCRIPTION,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web browser",
      inLanguage: "en-AU",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
      audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: "WACE ATAR students in Western Australia, Years 11 and 12" },
      about: ["WACE", "ATAR", "Mathematics Specialist", "Western Australia"],
    },
  ];
  return jsonLdScript(data);
}

/** schema.org data as a script element for <svelte:head>. "<" is escaped so nothing in it can close the element. */
export function jsonLdScript(data: unknown): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}
