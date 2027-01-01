import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildContent } from "@intellectify/content";
import { tierOf } from "@intellectify/engine";
import { existsSync } from "node:fs";
import { seededRandom } from "./daily";
import { drawGallery, ERA_NAMES, SHOWCASE, THINKERS, type ShowcaseItem } from "./showcase";

describe("home page problem gallery (SPEC §16.5b)", () => {
  const { bundles } = buildContent(resolve(__dirname, "../../../../content"));

  it("picks real practice questions from every course, at least two at each of Tiers 1 to 5", () => {
    expect(Object.keys(SHOWCASE).sort()).toEqual(bundles.map((b) => b.course.id).sort());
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
      for (const t of [1, 2, 3, 4, 5]) expect(tiers.filter((x) => x === t).length, `${course} Tier ${t}`).toBeGreaterThanOrEqual(2);
    }
  });

  it("draws one problem per tier, opening on Tier 3, with every course in each draw", () => {
    const item = (course: string, tier: number, n: number) => ({ id: `${course}.${tier}.${n}`, course, tier }) as ShowcaseItem;
    const courses = Object.keys(SHOWCASE);
    const pool = [...courses.flatMap((c) => [1, 2, 3, 4, 5].flatMap((t) => [item(c, t, 1), item(c, t, 2)])), item("specialist", 6, 1)];
    const openers = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const drawn = drawGallery(pool, seededRandom(`draw:${i}`));
      expect(drawn.map((d) => d.tier)).toEqual([3, 4, 5, 6, 1, 2]);
      expect(new Set(drawn.map((d) => d.course)).size).toBe(courses.length);
      openers.add(drawn[0]!.id);
    }
    // Every Tier 3 problem gets its turn at the front.
    expect(openers.size).toBe(courses.length * 2);
    // A tier with nothing to show is left out.
    expect(drawGallery(pool.filter((p) => p.tier !== 6)).map((d) => d.tier)).toEqual([3, 4, 5, 1, 2]);
  });

  it("shows one thinker from each era, each with a portrait", () => {
    const { economy } = buildContent(resolve(__dirname, "../../../../content"));
    const cards = new Map(economy!.cards.map((c) => [c.id, c]));
    const eras = THINKERS.map((id) => {
      const c = cards.get(id);
      expect(c, id).toBeDefined();
      expect(c!.portrait?.file, id).toBeTruthy();
      expect(existsSync(join(resolve(__dirname, "../../../../content/cards"), c!.portrait!.file!)), id).toBe(true);
      return c!.era;
    });
    expect(eras).toEqual(Object.keys(ERA_NAMES));
  });
}, 60_000);
