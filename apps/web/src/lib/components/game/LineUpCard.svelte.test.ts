// @vitest-environment jsdom
import { mount, unmount } from "svelte";
import { expect, it } from "vitest";
import { PEOPLE, TOP_PEOPLE } from "$lib/game/sample";
import { titles } from "$lib/titles.svelte";
import LineUpCard from "./LineUpCard.svelte";

it("letters the name by level and the title by rarity, and leaves the banner alone", () => {
  titles.map = { Singularity: { title: "Singularity", kind: "antimatter", source: "", id: "" }, Helios: { title: "Helios", kind: "solarium", source: "", id: "" } };
  const kinds = [PEOPLE[2]!, TOP_PEOPLE[3]!].map((person) => {
    const target = document.createElement("div");
    const card = mount(LineUpCard, { target, props: { person } });
    const found = [...target.querySelectorAll(".lettering")].map((el) => [el.textContent, el.classList[1]]);
    expect(target.querySelectorAll("article > svg")).toHaveLength(1);
    void unmount(card);
    return found;
  });
  expect(kinds).toEqual([[["Cal", "ruby"], ["Helios", "solarium"]], [["Kit", "antimatter"], ["Singularity", "antimatter"]]]);
});
