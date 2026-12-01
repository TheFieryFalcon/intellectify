import { describe, expect, it } from "vitest";
import { afterLogin, isPublicPath } from "./routes";

describe("public pages", () => {
  it("open the home page, the login page and the privacy policy without signing in (Google's sign-in screen links to /privacy)", () => {
    for (const p of ["/", "/specialist/learn", "/specialist/learn/", "/specialist/learn/spec.geometry.logic", "/login", "/privacy", "/privacy/", "/auth/action"]) expect(isPublicPath(p)).toBe(true);
  });
  it("keep everything else behind sign-in, including look-alike paths", () => {
    for (const p of ["/specialist", "/settings", "/privacy-x", "/loginx", "/specialist/privacy", "/specialist/learn/a/b", "/specialist/learning", "/specialist/practice/spec.geometry.logic"]) expect(isPublicPath(p)).toBe(false);
  });
  it("send the student back where they were after signing in, never off the site", () => {
    expect(afterLogin("/specialist/practice/spec.geometry.logic")).toBe("/specialist/practice/spec.geometry.logic");
    for (const bad of [null, "", "https://evil.test", "//evil.test", "/login?next=/x"]) expect(afterLogin(bad)).toBe("/specialist");
  });
});
