/**
 * Tips in the game (docs/change-of-state.md §12.2): small panels beside what they're about, like Civilization's.
 * Each shows once, one at a time, and none show to someone who read the manual first.
 */
import { RULES, TECHS, winWarnings, type Region } from "@intellectify/game";
import type { Board } from "./board.svelte";

export interface Tip { title: string; text: string; /** The manual's article on it. */ article: string }
export const TIPS = {
  goal: { title: "How to Win", text: `Hold more than half of the map's cities at the end of a Fall, including ${RULES.outrightHomes} of your rivals' homes. These show how close you are.`, article: "ways-to-win" },
  supply: { title: "Supply", text: "Answer one question a turn to earn troops or Insight. Harder questions pay more, but you get one attempt.", article: "supply" },
  orders: { title: "Giving Orders", text: "Select one of your regions, then where its troops should go. You can also drag from one to the other.", article: "moving" },
  submit: { title: "Submitting", text: "Once everyone has submitted, all orders are revealed at once. You can change yours until then.", article: "turns-and-seasons" },
  placed: { title: "Placed Troops", text: "They defend at once, but can't move until next turn.", article: "placing-troops" },
  cityState: { title: "City-States", text: "Nobody owns this city, but its troops defend it. If you attack and it survives, it strikes back next turn.", article: "city-states" },
  empty: { title: "An Empty City", text: "Nobody is guarding this city, so one troop can take it.", article: "moving" },
  fall: { title: "City Income", text: "Cities pay at the end of every Fall, which is every second turn. Choose whether yours pay troops or Insight.", article: "cities-and-income" },
  threat: { title: "Threats", text: "The red number is the most troops one rival could send here next turn. It shows when that beats your own.", article: "threats" },
  techs: { title: "Techs", text: "You have enough Insight to research a tech. Each one lasts the whole game.", article: "techs" },
  chat: { title: "Talking", text: "While you wait, agree on borders with your rivals, or suggest orders to them. Nobody has to keep their word.", article: "suggesting-an-order" },
  offer: { title: "Alliances", text: "Allies can't attack each other. Breaking an alliance costs your stake and makes you Infamous.", article: "breaking-an-alliance" },
  warning: { title: "A Rival Is Close to Winning", text: "Suggest orders in chat to attack them together.", article: "suggesting-an-order" },
} as const satisfies Record<string, Tip>;
export type TipId = keyof typeof TIPS;

/** Someone who looks at more manual pages than this before seeing a tip gets none. Once one has shown, the rest do too. */
export const MANUAL_PAGES = 3;

/** A list kept in this browser. */
class Kept {
  #key: string;
  ids = $state.raw<string[]>([]);
  constructor(key: string) {
    this.#key = key;
    try {
      const was: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(was)) this.ids = was.filter((x) => typeof x === "string");
    } catch {
      /* none kept, or storage blocked */
    }
  }
  add(id: string) {
    if (!this.ids.includes(id)) this.#save([...this.ids, id]);
  }
  clear() {
    this.#save([]);
  }
  #save(ids: string[]) {
    this.ids = ids;
    try {
      localStorage.setItem(this.#key, JSON.stringify(ids));
    } catch {
      /* storage blocked: kept until the page goes */
    }
  }
}
class Seen {
  #shown = new Kept("intellectify:game-tips-shown");
  #closed = new Kept("intellectify:game-tips");
  #pages = new Kept("intellectify:manual-pages");
  get off(): boolean { return !this.#shown.ids.length && !this.#closed.ids.length && this.#pages.ids.length > MANUAL_PAGES; }
  has(id: TipId): boolean { return this.off || this.#closed.ids.includes(id); }
  show(id: TipId) { this.#shown.add(id); }
  close(id: TipId) { this.#closed.add(id); }
  /** A manual page was looked at, in the game or on the site. */
  read(article: string) { this.#pages.add(article); }
  reset() {
    this.#shown.clear();
    this.#closed.clear();
    this.#pages.clear();
  }
}
export const seenTips = new Seen();

/** The tip to show now, and the region it's about if it's about one. Others sit beside the element marked `data-tip`. */
export function tipFor(board: Board, seen: Pick<Seen, "has">): { id: TipId; region?: Region } | null {
  const s = board.game;
  const { supply } = board.view;
  const first = (...list: ({ id: TipId; region?: Region } | false | undefined)[]) => list.find((x) => x && !seen.has(x.id)) || null;
  if (board.panel) return first(board.panel.kind === "ally" && { id: "offer" });
  if (!board.playing || board.suggesting || supply.step === "question" || supply.step === "answered") return null;

  const at = board.sheet?.to ?? board.selected;
  const city = at !== null && s.cities.includes(at) && s.owner[at] !== board.you;
  const about = [city && s.owner[at] === null && !!s.troops[at] && { id: "cityState" as const, region: at }, city && !s.troops[at] && { id: "empty" as const, region: at }];
  // The order sheet has its own choices to make, so only what's being ordered about can come up beside it.
  if (board.sheet) return first(...about);

  const home = s.players[board.you]!.home;
  const army = board.numbers[home] ? home : Object.keys(board.numbers).find((r) => board.numbers[r]! > 0);
  const placed = Object.keys(board.placed)[0];
  const threatened = Object.keys(board.threats).find((c) => board.threats[c]! > (board.numbers[c] ?? s.troops[c] ?? 0));
  const ordering = board.ordering && !board.submitted;
  return first(
    { id: "goal" },
    supply.step === "choose" && { id: "supply" },
    ...about,
    ordering && !!placed && { id: "placed", region: placed },
    ordering && !board.orders.length && !!army && { id: "orders", region: army },
    ordering && board.orders.length > 0 && { id: "submit" },
    winWarnings(s).some((w) => w.seat !== board.you) && { id: "warning" },
    ordering && s.turn % 2 === 1 && { id: "fall" },
    !!threatened && { id: "threat", region: threatened },
    ordering && TECHS.some((t) => board.techState(t).state === "open") && { id: "techs" },
    board.submitted && { id: "chat" },
  );
}

/** Whether someone has just done what a tip explains, which closes it. */
export function tipDone(board: Board, id: TipId): boolean {
  if (id === "supply") return board.view.supply.step !== "choose";
  if (id === "orders") return board.orders.length > 0;
  if (id === "submit") return board.submitted;
  return id === "techs" && board.panel?.kind === "techs";
}
