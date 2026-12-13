/**
 * Pages that open without signing in: the home page (signed out, it describes the site for visitors and
 * search engines), each course's tutorials (SPEC §3.1) and worksheets (§16.5c), the login page, Firebase's
 * auth pages and the privacy policy.
 */
const PUBLIC = ["/login", "/auth", "/privacy"];
/** A course's tutorials and worksheets, each with its index page. */
const TUTORIALS = /^\/[a-z0-9-]+\/(learn|worksheets)(\/[^/]+)?\/?$/;

export const isPublicPath = (pathname: string) => pathname === "/" || TUTORIALS.test(pathname) || PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`));

/**
 * Public pages rendered at build time, so search engines read them without running the app (SPEC §16.5b):
 * the home page, the privacy policy, the tutorials and the worksheets. They show at once, without waiting for sign-in.
 */
export const isPrerenderedPath = (pathname: string) => pathname === "/" || pathname === "/privacy" || TUTORIALS.test(pathname);

/** Where the login page goes after signing in: a page on this site from ?next=, else the course map. */
export function afterLogin(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/login") ? next : "/specialist";
}
