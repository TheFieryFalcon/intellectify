/**
 * Pages that open without signing in: the home page (signed out, it describes the site for visitors and
 * search engines), the login page, Firebase's auth pages and the privacy policy.
 */
const PUBLIC = ["/login", "/auth", "/privacy"];

export const isPublicPath = (pathname: string) => pathname === "/" || PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`));
