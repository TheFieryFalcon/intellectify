import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent } from "@intellectify/content";
import { tierOf } from "@intellectify/engine";
import { SHOWCASE } from "./showcase";

describe("home page problem gallery (SPEC §16.5b)", () => {
  const { bundles } = buildContent(resolve(__dirname, "../../../../content"));

  it("picks real practice questions, at least two at each of Tiers 1 to 5", () => {
    for (const [course, ids] of Object.entries(SHOWCASE)) {
      const bundle = bundles.find((b) => b.course.id === course);
      expect(bundle, course).toBeDefined();
      const all = new Map(Object.values(bundle!.questions).flat().map((q) => [q.id, q]));
      const tiers = ids.map((id) => {
        const q = all.get(id);
        expect(q, id).toBeDefined();
        expect(q!.pool ?? "practice", id).toBe("practice");
        // Each loads from its skill's file: the id without its last segment.
        expect(q!.skills.primary, id).toBe(id.slice(0, id.lastIndexOf(".")));
        return tierOf(q!.rating);
      });
      for (const t of [1, 2, 3, 4, 5]) expect(tiers.filter((x) => x === t).length, `Tier ${t}`).toBeGreaterThanOrEqual(2);
    }
  });
}, 60_000);
