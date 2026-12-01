import { describe, expect, it } from "vitest";
import { isPublicPath } from "./routes";

describe("public pages", () => {
  it("open the home page, the login page and the privacy policy without signing in (Google's sign-in screen links to /privacy)", () => {
    for (const p of ["/", "/login", "/privacy", "/privacy/", "/auth/action"]) expect(isPublicPath(p)).toBe(true);
  });
  it("keep everything else behind sign-in, including look-alike paths", () => {
    for (const p of ["/specialist", "/settings", "/privacy-x", "/loginx", "/specialist/privacy"]) expect(isPublicPath(p)).toBe(false);
  });
});
