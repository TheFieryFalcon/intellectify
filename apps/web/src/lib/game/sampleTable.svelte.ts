/** Stands in for the game's server on /dev/game: it answers what you press with sample replies. */
import { answerOffer, answerPay, offerAlliance, offerEnd, type Order, type Pays, type Seat, type Terms, type Tier } from "@intellectify/game";
import type { GameActions, GameView, Notes, Suggested } from "./view";

export class SampleTable implements GameActions {
  view = $state.raw() as GameView;
  constructor(view: GameView) {
    this.view = view;
  }
  #set(next: Partial<GameView>) {
    this.view = { ...this.view, ...next };
  }
  open(tier: Tier, pays: Pays): string | null {
    this.#set({ supply: { step: "question", tier, pays } });
    return null;
  }
  answer(correct: boolean): void {
    const s = this.view.supply;
    if (s.step !== "question") return;
    const game = structuredClone(this.view.game);
    if (correct) {
      const paid = answerPay(game, this.view.you, s.tier, s.pays);
      game.players[this.view.you]!.reserve += paid.troops;
      game.players[this.view.you]!.insight += paid.insight;
    }
    this.#set({ game, supply: { ...s, step: "answered", correct } });
  }
  toOrders(): void {
    this.#set({ supply: { step: "done" } });
  }
  submit(_orders: Order[]): void {
    this.#set({ submitted: [...new Set([...this.view.submitted, this.view.you])] });
  }
  send(to: Seat[] | null, text: string, orders: Suggested[]): void {
    const id = (this.view.messages.at(-1)?.id ?? -1) + 1;
    this.#set({ messages: [...this.view.messages, { id, from: this.view.you, to, text, ...(orders.length ? { orders } : {}) }], typing: [] });
  }
  offer(to: Seat, terms: Terms, orders: Order[]): string | null {
    const r = offerAlliance(this.view.game, this.view.you, to, terms, orders);
    if (r.ok) this.#set({ game: r.state });
    return r.ok ? null : r.why;
  }
  reply(to: Seat, kind: "ally" | "end", accept: boolean, orders: Order[]): string | null {
    const r = answerOffer(this.view.game, this.view.you, to, kind, accept, orders);
    if (r.ok) this.#set({ game: r.state });
    return r.ok ? null : r.why;
  }
  end(to: Seat): string | null {
    const r = offerEnd(this.view.game, this.view.you, to);
    if (r.ok) this.#set({ game: r.state });
    return r.ok ? null : r.why;
  }
  block(seat: Seat, on: boolean): void {
    const id = (this.view.messages.at(-1)?.id ?? -1) + 1;
    const [me, them] = [this.view.people[this.view.you]!.name, this.view.people[seat]!.name];
    this.#set({ blocked: on ? [...this.view.blocked, seat] : this.view.blocked.filter((q) => q !== seat), messages: on ? [...this.view.messages, { id, from: null, to: null, text: `${me} blocked ${them}` }] : this.view.messages });
  }
  note(notes: Notes): void {
    this.#set({ notes });
  }
  vote(kind: "skip" | "kick", seat: Seat): void {
    const key = kind === "skip" ? "skipVotes" : "kickVotes";
    const now = this.view[key][seat] ?? [];
    this.#set({ [key]: { ...this.view[key], [seat]: now.includes(this.view.you) ? now.filter((q) => q !== this.view.you) : [...now, this.view.you] } });
  }
  leave(): void {
    const game = structuredClone(this.view.game);
    game.players[this.view.you]!.bot = game.turn;
    this.#set({ game });
  }
}
