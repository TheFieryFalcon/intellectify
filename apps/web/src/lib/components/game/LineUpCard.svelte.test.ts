// @vitest-environment jsdom
import { mount, unmount } from "svelte";
import { expect, it } from "vitest";
import { PEOPLE, TOP_PEOPLE } from "$lib/game/sample";
import { titles } from "$lib/titles.svelte";
import LineUpCard from "./LineUpCard.svelte";

it("shows the level tier in the name and level, rarity in the title, and the tier in the rating, and leaves the banner alone", () => {
  titles.map = { Singularity: { title: "Singularity", kind: "antimatter", source: "", id: "" }, Helios: { title: "Helios", kind: "solarium", source: "", id: "" } };
  const kinds = [PEOPLE[2]!, TOP_PEOPLE[3]!].map((person) => {
    const target = document.createElement("div");
    const card = mount(LineUpCard, { target, props: { person } });
    const found = [".lettering", ".rating", ".rare"].map((c) => { const el = target.querySelector(c)!; return [el.textContent!.trim(), el.classList[1]]; });
    expect(target.querySelectorAll(".lettering")).toHaveLength(2);
    expect(target.querySelectorAll("article > svg")).toHaveLength(1);
    void unmount(card);
    return found;
  });
  expect(kinds).toEqual([[["Cal", "ruby"], ["Journeyman 1412", "tanzanite"], ["Helios", "solarium"]], [["Kit", "antimatter"], ["Grandmaster 2104", "antimatter"], ["Singularity", "antimatter"]]]);
});
