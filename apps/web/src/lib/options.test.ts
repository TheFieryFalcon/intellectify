import { describe, expect, it } from "vitest";
import { shownOptions } from "./options";

const opts = ["a", "b", "c", "d"].map((id) => ({ id, text: `Option text ${id}` }));
const ids = (q: string, day: string) => shownOptions(q, opts, day).map((o) => o.id);

describe("the order of a choice question's options (SPEC §7)", () => {
  it("keeps every option, and leaves the question's own list alone", () => {
    expect(ids("q", "2027-01-01").sort()).toEqual(["a", "b", "c", "d"]);
    expect(opts.map((o) => o.id)).toEqual(["a", "b", "c", "d"]);
    expect(shownOptions("q", undefined)).toEqual([]);
  });

  it("stays the same over a reload, and for parts with the same options", () => {
    expect(ids("q", "2027-01-01")).toEqual(ids("q", "2027-01-01"));
    expect(shownOptions("q", opts.map((o) => ({ ...o, id: `${o.id}2` })), "2027-01-01").map((o) => o.text)).toEqual(
      shownOptions("q", opts, "2027-01-01").map((o) => o.text),
    );
  });

  it("puts each option in each place about as often", () => {
    const first: Record<string, number> = {};
    for (let i = 0; i < 4000; i++) for (const [at, id] of ids(`q${i % 40}`, `day ${i}`).entries()) first[`${id}${at}`] = (first[`${id}${at}`] ?? 0) + 1;
    expect(Object.keys(first)).toHaveLength(16);
    for (const n of Object.values(first)) expect(Math.abs(n - 1000)).toBeLessThan(150);
  });
});
