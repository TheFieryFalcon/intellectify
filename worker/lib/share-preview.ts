/**
 * Link previews for shared problems (SPEC §16.4c). The site is a single-page app, so every URL serves the
 * same index.html: chat apps that unfurl a link (Discord, Slack, iMessage, …) would see only "Intellectify".
 * For their crawlers, the Worker (worker/index.ts) adds Open Graph tags naming the problem and its tier.
 */

/** Crawlers that build link previews. People get the page untouched. */
export const PREVIEW_BOT =
  /discordbot|twitterbot|facebookexternalhit|facebot|slackbot|slack-imgproxy|whatsapp|telegrambot|linkedinbot|redditbot|skypeuripreview|embedly|pinterest|applebot|mastodon|bluesky|iframely|vkshare|snapchat|teams|google-pagerenderer|googlebot|bingbot/i;

/** The course and question id in a share link (/<course>/problem/<question id>), or null. */
export function parseProblemPath(pathname: string): { course: string; id: string } | null {
  const m = /^\/([a-z0-9-]+)\/problem\/([^/]+)\/?$/i.exec(pathname);
  if (!m) return null;
  try {
    return { course: m[1]!, id: decodeURIComponent(m[2]!) };
  } catch {
    return null;
  }
}

export interface PreviewInfo {
  title: string;
  tier: number;
  course: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The tags for a problem's preview: its title, and "Try this Tier N problem in Intellectify" under it. */
export function previewTags(info: PreviewInfo, url: string): string {
  const description = `Try this Tier ${info.tier} ${info.course} problem in Intellectify`;
  return [
    `<meta property="og:site_name" content="Intellectify" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(info.title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="theme-color" content="#7c9cff" />`,
  ].join("\n    ");
}

/** index.html with the preview tags in its head and the problem's title as the page title. */
export function withPreview(html: string, info: PreviewInfo, url: string): string {
  const title = `<title>${esc(info.title)} – Intellectify</title>`;
  const titled = /<title>[^<]*<\/title>/.test(html) ? html.replace(/<title>[^<]*<\/title>/, title) : html.replace("</head>", `${title}\n  </head>`);
  return titled.replace("</head>", `    ${previewTags(info, url)}\n  </head>`);
}
