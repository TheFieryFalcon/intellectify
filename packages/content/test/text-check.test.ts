import { describe, expect, it } from "vitest";
import { mathTextErrors } from "../src/text-check.js";

describe("mathTextErrors", () => {
  it("catches money written with a bare dollar sign, which turns the words between into maths", () => {
    expect(mathTextErrors("Ana pays $52 for 3 adult and 2 child tickets. Ben pays $64.")).toHaveLength(1);
  });

  it("allows escaped money, ordinary maths and words inside \\text", () => {
    expect(mathTextErrors("Ana pays \\$52 and Ben pays \\$64.")).toEqual([]);
    expect(mathTextErrors("So $5 \\times 3 = 15$ and $$x^2 + y^2 = 1$$.")).toEqual([]);
    expect(mathTextErrors("$\\text{the area of the square} = 4$")).toEqual([]);
  });
});
