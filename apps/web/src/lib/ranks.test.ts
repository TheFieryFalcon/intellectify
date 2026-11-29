import { describe, expect, it } from "vitest";
import { progress, score } from "./ranks";

describe("rank progress ring", () => {
  it("fills linearly in score between rank floors (SPEC §16.2)", () => {
    // Bronze → Silver runs from θ 1000 (score 1.41) to 1250 (score 14.8).
    expect(progress(1, 1000)).toBe(0);
    expect(progress(1, 1250)).toBe(1);
    // Score halfway between the floors (about 8.1) is θ ≈ 1180.
    expect(progress(1, 1180)).toBeCloseTo(0.5, 1);
    // Gold → Platinum: scores 43.8 to 77.7; θ 1475 has score 62.2, about 54% of the way.
    expect(score(1475)).toBe(62);
    expect(progress(3, 1475)).toBeCloseTo(0.54, 2);
  });
});
