/**
 * Firebase Auth's sign-in pages served from intellectify.net (SPEC §17.1a). The app's authDomain is
 * intellectify.net, so Google sign-in opens intellectify.net/__/auth/handler; that page and the config it
 * loads (/__/firebase/init.json) live on the project's firebaseapp.com host, so these paths are passed
 * through to it unchanged (Firebase's "proxy auth requests" setup for sites not on Firebase Hosting).
 */
export const FIREBASE_AUTH_HOST = "intellectify-4357c.firebaseapp.com";

/** Whether a path is one of Firebase Auth's reserved paths. */
export const isAuthPath = (pathname: string) => pathname.startsWith("/__/auth/") || pathname.startsWith("/__/firebase/");

/** The same request, sent to the firebaseapp.com host; redirects go back to the browser as they are. */
export function proxyAuth(req: Request, fetchFn: typeof fetch = fetch): Promise<Response> {
  const url = new URL(req.url);
  const target = `https://${FIREBASE_AUTH_HOST}${url.pathname}${url.search}`;
  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  return fetchFn(target, { method: req.method, headers: req.headers, body: hasBody ? req.body : undefined, redirect: "manual" });
}
