/**
 * Search (SPEC §16.5b): the site's address, its description and the structured data on the home page.
 * The layout writes the description tag; the public pages are prerendered with it. The Worker serves robots.txt and the
 * sitemap (worker/lib/robots.ts).
 */
export const SITE = "https://intellectify.net";

/** The home page's title in search results. */
export const SITE_TITLE = "Intellectify: WACE Maths Specialist Practice Questions and Tutorials";

export const SITE_DESCRIPTION =
  "Free WACE ATAR Mathematics Specialist practice questions, worksheets and tutorials for Years 11 and 12, from first steps to harder than any exam, with instant checking and marked written answers.";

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
