import { describe, expect, it } from "vitest";
import { afterLogin, isPrerenderedPath, isPreviewPath, isPublicPath } from "./routes";

describe("public pages", () => {
  it("open the home page, the login page and the privacy policy without signing in (Google's sign-in screen links to /privacy)", () => {
    for (const p of ["/", "/specialist/learn", "/specialist/learn/", "/specialist/learn/spec.geometry.logic", "/specialist/worksheets", "/specialist/worksheets/spec.geometry.logic", "/specialist/topics/vectors-2d", "/specialist/past-papers", "/specialist/past-papers/2025", "/login", "/privacy", "/privacy/", "/auth/action"]) expect(isPublicPath(p)).toBe(true);
  });
  it("keep everything else behind sign-in, including look-alike paths", () => {
    for (const p of ["/specialist", "/settings", "/privacy-x", "/loginx", "/specialist/privacy", "/specialist/learn/a/b", "/specialist/learning", "/specialist/worksheets/a/b", "/specialist/topics", "/specialist/topics/a/b", "/specialist/past-papers/2025/x", "/specialist/practice/spec.geometry.logic"]) expect(isPublicPath(p)).toBe(false);
  });
  it("prerender the home page, the privacy policy and the tutorials, which show without waiting for sign-in", () => {
    for (const p of ["/", "/privacy", "/specialist/learn", "/specialist/learn/spec.geometry.logic", "/specialist/worksheets", "/specialist/worksheets/spec.geometry.logic", "/specialist/topics/vectors-2d", "/specialist/past-papers", "/specialist/past-papers/2025"]) expect(isPrerenderedPath(p)).toBe(true);
    // The login page needs Firebase for its buttons, so it waits.
    for (const p of ["/login", "/auth/action", "/specialist", "/privacy/x", "/specialist/practice/spec.geometry.logic"]) expect(isPrerenderedPath(p)).toBe(false);
  });
  it("open and prerender the Change of State manual", () => {
    for (const p of ["/manual", "/manual/", "/manual/battles"]) expect([isPublicPath(p), isPrerenderedPath(p)]).toEqual([true, true]);
    for (const p of ["/manuals", "/manual/a/b"]) expect(isPrerenderedPath(p)).toBe(false);
  });
  it("let a signed-out visitor open a shared problem read-only, but nothing else in the app (search engines index shared links)", () => {
    for (const p of ["/specialist/problem/spec.geometry.proof-methods.fermat-numbers", "/specialist/problem/a/"]) {
      expect(isPreviewPath(p)).toBe(true);
      // Not public: signed-in students still go through onboarding before answering it.
      expect(isPublicPath(p)).toBe(false);
      expect(isPrerenderedPath(p)).toBe(false);
    }
    for (const p of ["/specialist/problem", "/specialist/problem/a/b", "/specialist/practice/a", "/specialist", "/x/problems/a"]) expect(isPreviewPath(p)).toBe(false);
  });
  it("send the student back where they were after signing in, never off the site", () => {
    expect(afterLogin("/specialist/practice/spec.geometry.logic")).toBe("/specialist/practice/spec.geometry.logic");
    for (const bad of [null, "", "https://evil.test", "//evil.test", "/login?next=/x"]) expect(afterLogin(bad)).toBe("/");
  });
});
