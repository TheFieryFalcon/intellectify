/** Tips in the game (docs/change-of-state.md §12.2): one phrase each, shown once, one at a time. */
export const TIPS = {
  supply: "Harder questions pay more, and you get one attempt",
  order: "Everyone's orders are revealed at once",
  placed: "Placed troops can't move until next turn",
  cityState: "Strikes back if your attack fails",
  fall: "Cities pay at the end of every Fall, which is every second turn",
  empty: "One troop can take an empty city",
  offer: "Breaking an alliance costs your stake and makes you Infamous",
  warning: "Suggest orders in chat to attack together",
} as const;
export type TipId = keyof typeof TIPS;

const KEY = "intellectify:game-tips";
const load = (): TipId[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
};
class Seen {
  ids = $state.raw<TipId[]>(typeof localStorage === "undefined" ? [] : load());
  close(id: TipId) {
    this.#save([...this.ids, id]);
  }
  reset() {
    this.#save([]);
  }
  #save(ids: TipId[]) {
    this.ids = ids;
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* storage blocked: closed until the page goes */
    }
  }
}
export const seenTips = new Seen();
