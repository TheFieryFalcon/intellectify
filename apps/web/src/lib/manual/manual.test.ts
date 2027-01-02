import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { RULES } from "@intellectify/game";
import { describe, expect, it } from "vitest";
import { ARTICLES, articleById, articleParts, GROUPS, parseArticle, plainText, searchManual } from "./manual";
import { FACTS } from "./facts";
import { BO, CAL, caption, forecastLines, frame, play, SCENES, YOU, type SceneId } from "./scenes";

const DIR = fileURLToPath(new URL("../../../../../content/change-of-state/manual/", import.meta.url));
const source = (id: string) => readFileSync(`${DIR}${id}.md`, "utf8");
const bodies = ARTICLES.map((a) => a.body).join("\n");

describe("the Change of State manual", () => {
  it("lists every article file once, under the group its header names", () => {
    const listed = GROUPS.flatMap((g) => g.articles);
    expect([...listed].sort()).toEqual(readdirSync(DIR).map((f) => f.replace(/\.md$/, "")).sort());
    for (const g of GROUPS) for (const id of g.articles) expect([id, articleById(id)?.group]).toEqual([id, g.name]);
    // The address is the title.
    for (const a of ARTICLES) expect(a.id).toBe(a.title.toLowerCase().replace(/ /g, "-"));
  });

  it("renders every article, with each link, number, and diagram found", () => {
    for (const a of ARTICLES) {
      const html = articleParts(a).map((p) => (p.kind === "text" ? p.html : "")).join("");
      expect(html.length, a.id).toBeGreaterThan(200);
      expect(html, a.id).not.toMatch(/\{\{|\]\(/);
    }
  });

  it("takes every number from the rules", () => {
    for (const a of ARTICLES) {
      const own = a.body.replace(/\{\{[^}]+\}\}/g, "").replace(/Tier [1-4]/g, "").replace(/^\d\. /gm, "");
      expect([a.id, own.match(/.*\d.*/g)]).toEqual([a.id, null]);
    }
  });

  it("has no number or diagram that no article uses", () => {
    expect(Object.keys(FACTS).filter((f) => !bodies.includes(`{{${f}}}`))).toEqual([]);
    expect(Object.keys(SCENES).filter((s) => !bodies.includes(`{{scene:${s}}}`))).toEqual([]);
  });

  it("names every tech's cost as the rules have it", () => {
    expect(FACTS["cost.Cavalry"]).toBe("25");
    expect(FACTS["fort.hold"]).toBe("1.5");
    expect(FACTS["science.alerts"]).toBe("60%, 75%, and 90%");
    expect(FACTS.lastTurn).toBe("Year 18 Spring");
    expect(Number(FACTS["pay.4"])).toBe(RULES.pay[4]);
  });

  it("follows the site's writing rules (SPEC §16.1)", () => {
    for (const a of ARTICLES) {
      const text = source(a.id);
      expect([a.id, text.match(/[•·]|\bmarks\b|\b(colour|centre|behaviour|favour|neighbour|defence|organis|recognis|armour)\w*/gi)]).toEqual([a.id, null]);
      expect(a.summary, a.id).not.toMatch(/\.$/);
    }
  });

  it("rejects an article with a broken link, number, or diagram", () => {
    const bad = (body: string) => () => articleParts(parseArticle("x", `---\ntitle: X\ngroup: Orders\nsummary: Y\n---\n${body}\n`));
    expect(bad("[a](nowhere)")).toThrow("nowhere");
    expect(bad("{{nothing}}")).toThrow("nothing");
    expect(bad("{{scene:nothing}}")).toThrow("nothing");
  });

  it("searches titles first, then text", () => {
    expect(searchManual("fort")[0]?.id).toBe("forts");
    expect(searchManual("strike back").map((a) => a.id)).toContain("city-states");
    expect(searchManual("BREAK alliance")[0]?.id).toBe("breaking-an-alliance");
    expect(searchManual("zebra")).toEqual([]);
    expect(searchManual(" ")).toEqual([]);
    expect(plainText(articleById("forts")!)).not.toMatch(/[{}[\]|*]/);
  });
});

describe("the manual's diagrams", () => {
  const after = (id: SceneId, r: string) => {
    const s = play(id).after;
    return [s.owner[r], s.troops[r]];
  };
  // Written out by hand from SPEC §15.3–15.4a: the captions say these things in words.
  it("end the way their captions say", () => {
    expect(after("battle", "samos")).toEqual([YOU, 7]);
    expect(after("threeWay", "samos")).toEqual([YOU, 3]);
    expect([after("support", "samos"), after("support", "elea")]).toEqual([[YOU, 1], [YOU, 6]]);
    expect(after("cut", "samos")).toEqual([BO, 2]);
    expect([after("standoff", "samos"), after("standoff", "ur"), after("standoff", "miletus")]).toEqual([[BO, 3], [YOU, 6], [CAL, 6]]);
    expect(after("border", "samos")).toEqual([YOU, 5]);
    expect(after("bombard", "samos")).toEqual([YOU, 2]);
    expect(after("cityState", "fez")).toEqual([null, 3]);
    expect(play("cityState").after.strikes).toEqual({ fez: YOU });
    expect(after("fort", "ur")).toEqual([YOU, 1]);
    expect(play("colony").after.cities).toContain("fez");
    expect(after("sea", "kyoto")).toEqual([YOU, 5]);
    expect(after("place", "ur")).toEqual([YOU, 2]);
    expect(after("betrayal", "samos")).toEqual([YOU, 2]);
    expect(after("cavalry", "fez")).toEqual([YOU, 8]);
    expect(after("move", "fez")).toEqual([YOU, 4]);
    expect(play("threats").threats).toEqual({ ur: 7, elea: 7 });
  });
  it("show the forecast the order sheet would", () => {
    expect(forecastLines(play("forecast"))).toEqual([
      ["If nobody else acts", "You take Ionia, 7 left"],
      ["If Cal backs Ionia", "Cal holds, 2 left"],
      ["Ur is left empty", "Bo can bring 6"],
    ]);
  });
  it("name cities as cities and other regions as regions, in the caption too", () => {
    const pool = JSON.parse(readFileSync(`${DIR}../names.json`, "utf8")) as Record<"cities" | "regions", string[]>;
    for (const id of Object.keys(SCENES) as SceneId[]) {
      const x = play(id);
      const shown = [x.before, x.after].flatMap((s) => Object.entries(frame(id, s).regions).map(([r, { name }]) => ({ name, city: s.cities.includes(r) })));
      for (const { name, city } of shown) expect(pool[city ? "cities" : "regions"], `${id}: ${name}`).toContain(name);
      const said = [...pool.cities, ...pool.regions].filter((n) => new RegExp(`\\b${n}\\b`).test(caption(id, x)));
      for (const n of said) expect(shown.map((s) => s.name), `${id}'s caption`).toContain(n);
    }
  });
  it("all have a caption with no number missing", () => {
    for (const id of Object.keys(SCENES) as SceneId[]) expect(caption(id, play(id)), id).not.toMatch(/undefined|NaN|\.$/);
  });
});
