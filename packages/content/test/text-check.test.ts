import { describe, expect, it } from "vitest";
import { mathTextErrors, optionPlaceErrors, spellingErrors } from "../src/text-check.js";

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

describe("spelling (SPEC §16.1)", () => {
  it("names British spellings and their American fix", () => {
    expect(spellingErrors("It travelled 5 kilometres to the centre, modelled as labelled, and was anaesthetised.")).toEqual([
      '"kilometres" is British spelling; write "kilometers"',
      '"centre" is British spelling; write "center"',
      '"travelled" is British spelling; write "traveled"',
      '"modelled" is British spelling; write "modeled"',
      '"labelled" is British spelling; write "labeled"',
      '"anaesthetised" is British spelling; write "anesthetized"',
    ]);
    expect(spellingErrors("centred on two centres")).toEqual(['"centred" is British spelling; write "centered"', '"centres" is British spelling; write "centers"']);
    expect(spellingErrors("Grey tyres")).toEqual(['"Grey" is British spelling; write "gray"', '"tyres" is British spelling; write "tires"']);
  });
  it("leaves American spellings and lookalike words alone", () => {
    expect(spellingErrors("Meters, center, modeled, labeled, minimize, otherwise, exercise, precise, total, signal, colorful, metric.")).toEqual([]);
  });
});

describe("optionPlaceErrors", () => {
  const places = (solution: string, parts = ["a"]) => optionPlaceErrors(solution, parts).length;

  it("catches a solution that points at a shuffled option by its letter or place", () => {
    expect(places("Option b is the pattern for tan.")).toBe(1);
    expect(places("(a) fails for $x = -2$.")).toBe(1);
    expect(places("That is (b).")).toBe(1);
    expect(places("**First option: one triangle.** Three sides are given.")).toBe(1);
    expect(places("- The second is false. With $f(x) = 1$ it fails.")).toBe(1);
    expect(places("- In the third, swapping the limits changes the sign.")).toBe(1);
    expect(places("So the first and fourth statements are true.")).toBe(1);
  });

  it("allows parts, states, functions and other things that are first or last", () => {
    expect(places("**(a)** The rate is 4. **(b)** It grows.", ["a", "b"])).toBe(0);
    expect(places("$f(a) = 3$, and $\\ce{H2O(g)}$ cools. The (g) state has the most energy.")).toBe(0);
    expect(places("The first step gives molybdenum. In the last reaction, it is used up.")).toBe(0);
  });
});
