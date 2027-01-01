/**
 * Pages that open without signing in: the home page (signed out, it describes the site for visitors and
 * search engines), each course's tutorials (SPEC §3.1), worksheets (§16.5c), topics (§16.5d) and past papers (§8.7), the login page, Firebase's
 * auth pages, the privacy policy and the Change of State manual.
 */
const PUBLIC = ["/login", "/auth", "/privacy", "/manual"];
/** A course's tutorials, worksheets and past papers, each with its index page, and its topics (§16.5d). */
const TUTORIALS = /^\/[a-z0-9-]+\/(?:(?:learn|worksheets|past-papers)(?:\/[^/]+)?|topics\/[^/]+)\/?$/;
/** The Change of State manual and its articles (docs/change-of-state.md §12.1). */
const MANUAL = /^\/manual(?:\/[^/]+)?\/?$/;

export const isPublicPath = (pathname: string) => pathname === "/" || TUTORIALS.test(pathname) || PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`));

/**
 * Pages a signed-out visitor may open read-only: a shared problem shows its question with a prompt to sign in
 * to answer (SPEC §16.4c). Unlike public pages, signed-in students still go through onboarding first.
 */
const PREVIEW = /^\/[a-z0-9-]+\/problem\/[^/]+\/?$/;
export const isPreviewPath = (pathname: string) => PREVIEW.test(pathname);

/**
 * Public pages rendered at build time, so search engines read them without running the app (SPEC §16.5b):
 * the home page, the privacy policy, the tutorials, the worksheets, the topics, the past papers and the game manual. They show at once, without waiting for sign-in.
 */
export const isPrerenderedPath = (pathname: string) => pathname === "/" || pathname === "/privacy" || MANUAL.test(pathname) || TUTORIALS.test(pathname);

/** Where the login page goes after signing in: a page on this site from ?next=, else home, which opens the default course. */
export function afterLogin(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/login") ? next : "/";
}
