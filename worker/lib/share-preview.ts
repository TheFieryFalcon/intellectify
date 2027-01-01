/**
 * Link previews (SPEC §16.4c). Apart from the prerendered public pages, the site is a single-page app: every
 * other URL serves the same app shell, which names no page. Chat apps that unfurl a link (Discord, Slack,
 * iMessage, …) would show only that. For their crawlers, the Worker (worker/index.ts) adds tags naming the page: a
 * shared problem, a course, a skill, a quiz or Challenge, the daily or monthly problem, or a discussion.
 * Everything comes from the content files; nothing is read from Firestore.
 */

import { SITE_DESCRIPTION } from "../../apps/web/src/lib/seo";

/** Crawlers that build link previews. People get the page untouched. */
export const PREVIEW_BOT =
  /discordbot|twitterbot|facebookexternalhit|facebot|slackbot|slack-imgproxy|whatsapp|telegrambot|linkedinbot|redditbot|skypeuripreview|embedly|pinterest|applebot|mastodon|bluesky|iframely|vkshare|snapchat|teams|google-pagerenderer|googlebot|bingbot/i;

/** A page's preview: the title in bold, and up to a few short lines under it. */
export interface Preview {
  title: string;
  description: string;
}

/** The site as a whole, for a page with nothing of its own to name. */
export const SITE_PREVIEW: Preview = { title: "Intellectify", description: SITE_DESCRIPTION };

/** Reads a built content file (a path under content/); null if it's missing. */
export type ReadContent = (path: string) => Promise<unknown | null>;

interface Skill {
  id: string;
  name: string;
  summary?: string;
  questionCount?: number;
  hasTutorial?: boolean;
}
interface Section {
  id: string;
  name: string;
  skills: Skill[];
}
interface Course {
  id: string;
  name: string;
  units: { number: number; year: number; sections: Section[] }[];
  monthly?: { month: string; yearGroup: number; title: string }[];
}
interface IndexEntry {
  id: string;
  title: string;
  tier: number;
  skill?: string;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12" → "December 2026". */
const monthName = (month: string) => `${MONTHS[Number(month.slice(5, 7)) - 1]} ${month.slice(0, 4)}`;
/** "2026-12-01" → "1 Dec 2026". */
const dayName = (day: string) => `${Number(day.slice(8, 10))} ${MONTHS[Number(day.slice(5, 7)) - 1]!.slice(0, 3)} ${day.slice(0, 4)}`;
/** The month in Perth (UTC+8, no daylight saving), as the monthly page shows it. */
const perthMonth = (now: number) => new Date(now + 8 * 3600_000).toISOString().slice(0, 7);
const clip = (s: string, n = 200) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

function findSkill(course: Course, id: string) {
  for (const unit of course.units) for (const section of unit.sections) for (const skill of section.skills) if (skill.id === id) return { unit, section, skill };
  return null;
}
function findSection(course: Course, id: string) {
  for (const unit of course.units) for (const section of unit.sections) if (section.id === id) return { unit, section };
  return null;
}

/**
 * The preview for a page, or null to leave index.html's site-wide tags. Paths: /<course>, and under it
 * problem/<id>, learn, learn|practice|skill/<skill>, challenge/<section>, quiz/section|unit/<id>, daily, monthly,
 * discussions and discussions/<key>.
 */
export async function previewFor(url: URL, read: ReadContent, now = Date.now()): Promise<Preview | null> {
  let parts: string[];
  try {
    parts = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return null;
  }
  const [courseId, page, arg, arg2] = parts;
  if (!courseId || !/^[a-z0-9-]+$/.test(courseId) || parts.length > 4) return null;
  const course = (await read(`${courseId}/course.json`)) as Course | null;
  if (!course?.name || !Array.isArray(course.units)) return null;
  const name = course.name;

  if (parts.length === 1) {
    const skills = course.units.flatMap((u) => u.sections.flatMap((s) => s.skills));
    // Every pool, as the home page counts them (content/index.json); practice alone if the counts are missing.
    const index = (await read("index.json")) as { id: string; questions?: Record<string, number> }[] | null;
    const pools = Array.isArray(index) ? index.find((c) => c.id === courseId)?.questions : undefined;
    const questions = pools ? Object.values(pools).reduce((a, n) => a + n, 0) : skills.reduce((a, s) => a + (s.questionCount ?? 0), 0);
    return { title: name, description: `WACE ATAR mastery practice. ${skills.length} skills, ${questions.toLocaleString("en-AU")} questions.` };
  }

  if (page === "problem" && arg && parts.length === 3) {
    const index = (await read(`${courseId}/question-index.json`)) as IndexEntry[] | null;
    const q = Array.isArray(index) ? index.find((e) => e.id === arg) : undefined;
    if (!q) return null;
    const skill = q.skill ? findSkill(course, q.skill)?.skill.name : undefined;
    return { title: q.title, description: `Tier ${q.tier} of 6${skill ? ` in ${skill}` : ""}, ${name}. Can you solve it?` };
  }

  if (page === "learn" && parts.length === 2) {
    const tutorials = course.units.flatMap((u) => u.sections.flatMap((s) => s.skills)).filter((k) => k.hasTutorial).length;
    return { title: `${name} Tutorials`, description: `${tutorials} tutorial${tutorials === 1 ? "" : "s"} for WACE ATAR. Each teaches a skill from scratch, up to a typical exam question.` };
  }

  if ((page === "learn" || page === "practice" || page === "skill") && arg && parts.length === 3) {
    const found = findSkill(course, arg);
    if (!found) return null;
    const title = page === "learn" ? `Tutorial: ${found.skill.name}` : page === "practice" ? `Practice: ${found.skill.name}` : found.skill.name;
    const where = `${name}, Unit ${found.unit.number}: ${found.section.name}`;
    return { title, description: found.skill.summary ? `${clip(found.skill.summary)}\n${where}` : where };
  }

  if (page === "challenge" && arg && parts.length === 3) {
    const found = findSection(course, arg);
    if (!found) return null;
    const review = (await read(`${courseId}/reviews/section-${arg}.json`)) as { challenge?: unknown[] } | null;
    const count = Array.isArray(review?.challenge) ? review.challenge.length : 0;
    return {
      title: `Section Challenge: ${found.section.name}`,
      description: `${count ? `${count} hard problems` : "Hard problems"} in rising difficulty.\n${name}, Unit ${found.unit.number}`,
    };
  }

  if (page === "quiz" && arg2 && parts.length === 4) {
    if (arg === "section") {
      const found = findSection(course, arg2);
      return found ? { title: `Section Quiz: ${found.section.name}`, description: `${name}, Unit ${found.unit.number}` } : null;
    }
    const unit = arg === "unit" ? course.units.find((u) => String(u.number) === arg2) : undefined;
    return unit ? { title: `Unit ${unit.number} Quiz`, description: `${unit.sections.map((s) => s.name).join(", ")}\n${name}` } : null;
  }

  if (page === "daily" && parts.length === 2) {
    return { title: "Daily Problem", description: `A new problem every day, the same for everyone.\n${name}` };
  }

  if (page === "monthly" && parts.length === 2) {
    const asked = url.searchParams.get("m");
    const month = asked && /^\d{4}-(0[1-9]|1[0-2])$/.test(asked) ? asked : perthMonth(now);
    const problems = (course.monthly ?? []).filter((p) => p.month === month && month <= perthMonth(now)).sort((a, b) => a.yearGroup - b.yearGroup);
    if (!problems.length) return { title: "Monthly Problem", description: `A Tier 6 problem each month for each year group.\n${name}` };
    return {
      title: `Monthly Problem: ${monthName(month)}`,
      description: [...problems.map((p) => `Year ${p.yearGroup}: ${p.title}`), `Tier 6, ${name}`].join("\n"),
    };
  }

  if (page === "discussions" && parts.length === 2) {
    return { title: "Discussions", description: `Solutions and questions on the daily and monthly problems.\n${name}` };
  }

  if (page === "discussions" && arg && parts.length === 3) {
    const daily = /^(\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])):([\w-]+):(11|12)$/.exec(arg);
    if (daily && daily[2] === courseId) return { title: `Daily Problem Discussion: ${dayName(daily[1]!)}`, description: `Year ${daily[3]}, ${name}` };
    const monthly = /^(\d{4}-(?:0[1-9]|1[0-2])):([\w-]+):(11|12)$/.exec(arg);
    if (monthly && monthly[2] === courseId) {
      const problem = course.monthly?.find((p) => p.month === monthly[1] && p.month <= perthMonth(now) && p.yearGroup === Number(monthly[3]));
      return {
        title: problem ? `Discussion: ${problem.title}` : `Monthly Problem Discussion: ${monthName(monthly[1]!)}`,
        description: `Monthly problem, ${monthName(monthly[1]!)}\nYear ${monthly[3]}, ${name}`,
      };
    }
    return null;
  }

  return null;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;");

/** The tags for a page's preview and search description. index.html keeps og:site_name and theme-color. */
export function previewTags(preview: Preview, url: string): string {
  return [
    `<meta name="description" content="${esc(preview.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(preview.title)}" />`,
    `<meta property="og:description" content="${esc(preview.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join("\n    ");
}

/** The site-wide tags in index.html that a page's preview replaces. */
const REPLACED = /[ \t]*<meta\s+(?:property|name)="(?:og:type|og:title|og:description|og:url|description|twitter:card|twitter:title|twitter:description)"[^>]*>\s*?\n?/g;

/** index.html with the page's preview tags in place of the site-wide ones, and its title as the page title. */
export function withPreview(html: string, preview: Preview, url: string): string {
  const title = `<title>${preview === SITE_PREVIEW ? "Intellectify" : `${esc(preview.title)} – Intellectify`}</title>`;
  const cleared = html.replace(REPLACED, "");
  const titled = /<title>[^<]*<\/title>/.test(cleared) ? cleared.replace(/<title>[^<]*<\/title>/, title) : cleared.replace("</head>", `${title}\n  </head>`);
  return titled.replace("</head>", `    ${previewTags(preview, url)}\n  </head>`);
}
