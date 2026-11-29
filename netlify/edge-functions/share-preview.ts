/**
 * Link previews for shared problems (SPEC §16.4c): for link-preview crawlers only, index.html gets Open
 * Graph tags naming the problem and its tier. Anything that goes wrong serves the page unchanged.
 */
import { parseProblemPath, PREVIEW_BOT, withPreview } from "../lib/share-preview.ts";

interface IndexEntry {
  id: string;
  title: string;
  tier: number;
}

export default async (request: Request, context: { next: () => Promise<Response> }) => {
  if (!PREVIEW_BOT.test(request.headers.get("user-agent") ?? "")) return;
  const path = parseProblemPath(new URL(request.url).pathname);
  if (!path) return;
  const page = await context.next();
  try {
    const base = new URL(request.url).origin;
    const [index, course] = await Promise.all([
      fetch(`${base}/content/${path.course}/question-index.json`).then((r) => (r.ok ? (r.json() as Promise<IndexEntry[]>) : null)),
      fetch(`${base}/content/${path.course}/course.json`).then((r) => (r.ok ? (r.json() as Promise<{ name: string }>) : null)),
    ]);
    const q = index?.find((e) => e.id === path.id);
    if (!q || !course || !(page.headers.get("content-type") ?? "").includes("text/html")) return page;
    const html = withPreview(await page.text(), { title: q.title, tier: q.tier, course: course.name }, request.url);
    const headers = new Headers(page.headers);
    headers.delete("content-length");
    return new Response(html, { status: page.status, headers });
  } catch {
    return page;
  }
};

export const config = { path: "/*/problem/*" };
