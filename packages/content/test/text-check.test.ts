import { describe, expect, it } from "vitest";
import { mathTextErrors, spellingErrors } from "../src/text-check.js";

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
