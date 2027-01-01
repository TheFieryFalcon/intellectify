import { describe, expect, it } from "vitest";
import { markingMessages, withAutoParts, type MarkResult } from "@intellectify/content/marking";
import { answered, checkAutoParts, shownAnswer } from "./autoParts";
import { emptyProgress } from "./backend/types";
import type { QuestionT } from "./content";
import { scoreMarked } from "./practice";

/** (a) a number and (b) a choice, checked at once, then (c) a written explanation. */
const q = {
  id: "q", version: 1, status: "draft", skills: { primary: "chem.a.one", secondary: [] }, rating: 1500, responseSkills: { reasoning: 1500 }, requires: [], stem: "Stem", solution: "S",
  parts: [
    { id: "a", marks: 2, prompt: "Calculate the mass.", answer: { type: "numeric", key: "12" } },
    { id: "b", marks: 1, prompt: "Choose.", options: [{ id: "A", text: "Rises" }, { id: "B", text: "Falls" }], answer: { type: "multi-select", key: ["A", "B"] } },
    { id: "c", marks: 3, prompt: "Hence explain.", rubric: { criteria: [{ id: "why", description: "Gives the cause", points: 3, dimension: "reasoning" }] } },
  ],
} as unknown as QuestionT;
const marked = (awarded: number): MarkResult => ({ criteria: [{ id: "c.why", awarded, points: 3, dimension: "reasoning", feedback: "f" }], feedback: "", score: awarded / 3, parts: { c: awarded / 3 }, dimensions: { reasoning: awarded / 3 }, model: "m", at: 0 });

describe("auto-checked parts of a written question", () => {
  it("are checked and counted with the written parts, in part order", async () => {
    const v = await checkAutoParts(q, { a: "12", b: "A", c: "Because" });
    expect(v.a!.correct).toBe(true);
    expect(v.b!.correct).toBe(false);
    const r = withAutoParts(q, marked(3), v);
    expect(r.score).toBeCloseTo(5 / 6, 9);
    expect(r.criteria.map((c) => `${c.id} ${c.awarded}/${c.points}`)).toEqual(["a.answer 2/2", "b.answer 0/1", "c.why 3/3"]);
    expect(r.dimensions).toEqual({ reasoning: 1 });
    expect(scoreMarked(emptyProgress(), q, r).outcome).toBeCloseTo(5 / 6, 9);
  });

  it("a wrong part keeps an otherwise full answer below 100%", async () => {
    expect(withAutoParts(q, marked(3), await checkAutoParts(q, { a: "11", b: "B,A", c: "x" })).score).toBeCloseTo(4 / 6, 9);
  });

  it("answers sent before these parts were shown keep the written score", async () => {
    const r = withAutoParts(q, marked(3), await checkAutoParts(q, { c: "Because" }));
    expect(r.score).toBe(1);
    expect(scoreMarked(emptyProgress(), q, r).outcome).toBe(1);
  });

  it("reach the marker as context, never as rubric items", () => {
    const [system, user] = markingMessages(q, { a: "11", b: "A", c: "Because" });
    expect(system!.content).toContain("No spoilers");
    expect(user!.content).toContain("mark the rubric's parts by follow-through");
    expect(user!.content).toContain("Part (a): Calculate the mass.\nStudent's answer: 11");
    expect(user!.content).toContain("Student's answer: Rises");
    const appeal = markingMessages(q, { a: "11", c: "Because" }, { argument: "no", previous: { ...marked(1), criteria: [{ id: "a.answer", awarded: 0, points: 2, dimension: "answer", feedback: "Incorrect" }] } });
    expect(appeal[1]!.content).not.toContain("a.answer");
  });

  it("need every feature box filled, and show as the student gave them", () => {
    const f = { id: "a", marks: 1, answer: { type: "features", features: [{ id: "x", label: "Zeros" }, { id: "y", label: "Asymptote" }] } } as unknown as QuestionT["parts"][number];
    expect(answered(f, "2\n")).toBe(false);
    expect(answered(f, "2\nnone")).toBe(true);
    expect(shownAnswer(f, "2\nnone")).toBe("Zeros: $2$  \nAsymptote: None");
    expect(shownAnswer(q.parts[1]!, "A,B")).toBe("Rises; Falls");
  });
});
