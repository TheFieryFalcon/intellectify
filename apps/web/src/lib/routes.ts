/** Pages that open without signing in: the login page, Firebase's auth pages and the privacy policy. */
const PUBLIC = ["/login", "/auth", "/privacy"];

export const isPublicPath = (pathname: string) => PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`));
