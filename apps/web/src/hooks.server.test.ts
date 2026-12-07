import { describe, expect, it } from "vitest";
import { DEFAULT_TITLE, oneTitle } from "./hooks.server";

describe("prerendered page titles (SPEC §16.5b)", () => {
  it("drops app.html's default title when the page sets its own", () => {
    const html = `<head>${DEFAULT_TITLE}<meta /><title>Privacy Policy · Intellectify</title></head>`;
    expect(oneTitle(html)).toBe("<head><meta /><title>Privacy Policy · Intellectify</title></head>");
  });
  it("keeps the default when it's the only one", () => {
    expect(oneTitle(`<head>${DEFAULT_TITLE}</head>`)).toBe(`<head>${DEFAULT_TITLE}</head>`);
  });
});
