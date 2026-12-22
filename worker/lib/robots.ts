/**
 * robots.txt and the sitemap (SPEC §16.5b). Production lets search engines in and lists the public pages;
 * branch previews and any other host shut them out, so a preview is never indexed as a copy of the site.
 */
import { SITE } from "../../apps/web/src/lib/seo";

const PRODUCTION_HOST = new URL(SITE).host;
/** The pages that open without signing in and are worth a search result; each course adds its tutorials. */
export const SITEMAP_PATHS = ["/", "/privacy"];

/** Reads a built content file (a path under content/); null if it's missing. */
type ReadContent = (path: string) => Promise<unknown | null>;
interface Course {
  units?: { sections?: { id: string; skills?: { id: string; hasTutorial?: boolean; questionCount?: number }[] }[] }[];
}

/**
 * Every public page: the fixed ones, then each public course's (SPEC §2.2) tutorials (after their index and the topics), worksheets
 * (after their index) and past papers (after their index) (SPEC §3.1, §8.7, §16.5c, §16.5d). A topic is listed once
 * any of its skills has a tutorial or questions; past papers once the course has any.
 */
export async function sitemapPaths(read: ReadContent): Promise<string[]> {
  const index = (await read("index.json")) as { id: string; public?: boolean }[] | null;
  const courses = Array.isArray(index) ? index.filter((c) => c.public !== false) : [];
  const per = await Promise.all(
    courses.map(async ({ id }) => {
      const course = (await read(`${id}/course.json`)) as Course | null;
      const sections = (course?.units ?? []).flatMap((u) => u.sections ?? []);
      const skills = sections.flatMap((s) => s.skills ?? []);
      const topics = sections
        .filter((s) => (s.skills ?? []).some((k) => k.hasTutorial || (k.questionCount ?? 0) > 0))
        .map((s) => `/${id}/topics/${encodeURIComponent(s.id)}`);
      const tutorials = skills.filter((k) => k.hasTutorial).map((k) => `/${id}/learn/${encodeURIComponent(k.id)}`);
      const worksheets = skills.filter((k) => (k.questionCount ?? 0) > 0).map((k) => `/${id}/worksheets/${encodeURIComponent(k.id)}`);
      const past = (await read(`${id}/past-papers.json`)) as { papers?: { year: number }[] } | null;
      const years = (past?.papers ?? []).map((p) => p.year);
      const papers = years.length ? [`/${id}/past-papers`, ...years.map((y) => `/${id}/past-papers/${y}`)] : [];
      return course ? [`/${id}/learn`, ...topics, ...tutorials, `/${id}/worksheets`, ...worksheets, ...papers] : [];
    }),
  );
  return [...SITEMAP_PATHS, ...per.flat()];
}

export function robotsTxt(host: string): string {
  if (host !== PRODUCTION_HOST) return "User-agent: *\nDisallow: /\n";
  return ["User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /admin", "Disallow: /dev", "Disallow: /__/", "", `Sitemap: ${SITE}/sitemap.xml`, ""].join("\n");
}

export function sitemapXml(paths: string[] = SITEMAP_PATHS): string {
  const urls = paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** robots.txt or sitemap.xml for this request, or null for any other path. */
export async function seoFile(req: Request, read: ReadContent): Promise<Response | null> {
  const url = new URL(req.url);
  const headers = { "Cache-Control": "public, max-age=3600" };
  if (url.pathname === "/robots.txt") return new Response(robotsTxt(url.host), { headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" } });
  if (url.pathname === "/sitemap.xml")
    return url.host === PRODUCTION_HOST ? new Response(sitemapXml(await sitemapPaths(read)), { headers: { ...headers, "Content-Type": "application/xml; charset=utf-8" } }) : new Response("Not found", { status: 404 });
  return null;
}
