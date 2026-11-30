// @vitest-environment jsdom
/** The Questions list keeps each solution behind Show solution: opening a row is not a peek. */
import { afterEach, describe, expect, it, vi } from "vitest";
import { flushSync, mount, tick, unmount } from "svelte";

const peek = vi.fn();
const question = {
  id: "q1",
  title: "Scalar Products of i and j",
  stem: "Evaluate:",
  parts: [{ id: "a", prompt: "i · j" }],
  solution: "SOLUTION-TEXT",
  words: {},
};

vi.mock("$lib/content", () => ({
  loadIndexedQuestion: vi.fn(async () => question),
  loadWords: vi.fn(async () => ({})),
  wordLists: () => ({}),
}));
vi.mock("$lib/profile.svelte", () => ({ currentProfile: () => ({ peek }) }));
vi.mock("@intellectify/content/template", () => ({
  pickWords: () => ({}),
  fillServed: (q: unknown) => q,
}));
vi.mock("@intellectify/content/marking", () => ({ isRubricMarked: () => false }));

const { default: QuestionList } = await import("./QuestionList.svelte");

const entry = { id: "q1", title: "Scalar Products of i and j", tier: 1, skill: "s", subsection: "", kind: "auto", answerTypes: ["number"], pool: "practice", rating: 800, tags: [], source: "s.json" };

let app: ReturnType<typeof mount> | null = null;
afterEach(() => {
  if (app) unmount(app);
  app = null;
  document.body.innerHTML = "";
  peek.mockClear();
});

async function openRow(answered = new Set<string>()) {
  app = mount(QuestionList, { target: document.body, props: { course: "spec", entries: [entry] as never, answered } });
  (document.querySelector("button.row") as HTMLButtonElement).click();
  for (let i = 0; i < 5; i++) await tick();
  flushSync();
}
const showButton = () => [...document.querySelectorAll("button")].find((b) => b.textContent === "Show solution");

describe("QuestionList solution", () => {
  it("opening a row hides the solution and records no peek", async () => {
    await openRow();
    expect(document.body.textContent).toContain("Evaluate:");
    expect(document.body.textContent).not.toContain("SOLUTION-TEXT");
    expect(showButton()).toBeTruthy();
    expect(peek).not.toHaveBeenCalled();
  });

  it("Show solution reveals it and records the peek", async () => {
    await openRow();
    showButton()!.click();
    flushSync();
    expect(document.body.textContent).toContain("SOLUTION-TEXT");
    expect(peek).toHaveBeenCalledWith("q1");
  });

  it("an answered question's solution is still behind the button, and showing it is not a peek", async () => {
    await openRow(new Set(["q1"]));
    expect(document.body.textContent).not.toContain("SOLUTION-TEXT");
    showButton()!.click();
    flushSync();
    expect(document.body.textContent).toContain("SOLUTION-TEXT");
    expect(peek).not.toHaveBeenCalled();
  });
});
