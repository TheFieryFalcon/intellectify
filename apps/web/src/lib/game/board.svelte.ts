/**
 * The state of the game screen (docs/change-of-state.md §6, §7): what's selected and open, and the orders being
 * given. The game itself comes in as a GameView, and everything that leaves goes through GameActions.
 */
import { alliance, bordering, checkOrders, freeTroops, likelySlips, reach, remaining, techCost, threat, troopsIn, type GameState, type Order, type Region, type Seat, type Tech } from "@intellectify/game";
import type { GameActions, GameView, Suggested } from "./view";

export type Panel = { kind: "techs" } | { kind: "notes" } | { kind: "manual"; article?: string } | { kind: "ally"; seat: Seat } | { kind: "card"; seat: Seat };

/** The order being made: where, and the choices in the sheet. */
export interface Sheet {
  from: Region | null;
  to: Region | null;
  /** The player a gift is for. */
  who: Seat | null;
  draft: Order;
  /** Its place in the list, when it's already there. */
  index: number | null;
}
/** Orders being made for a message, for another player or as your own promise. */
export interface Suggesting {
  to: Seat[] | null;
  as: Seat;
  orders: Suggested[];
}
export const MOST_SUGGESTED = 4;

export const threadOf = (to: Seat[] | null): string => (to === null ? "table" : [...to].sort((a, b) => a - b).join("+"));
export const seatsOf = (thread: string): Seat[] | null => (thread === "table" ? null : thread.split("+").map(Number));
const same = (a: Order, b: Order): boolean => "from" in a && "from" in b && a.kind === b.kind && a.from === b.from && a.to === b.to && (a.kind !== "support" || (b.kind === "support" && a.who === b.who));

export class Board {
  #view: () => GameView;
  #actions: () => GameActions;
  orders = $state.raw<Order[]>([]);
  #past: Order[][] = $state.raw([]);
  #sent = $state.raw<Order[] | null>(null);
  selected = $state<Region | null>(null);
  hovered = $state<Region | null>(null);
  sheet = $state.raw<Sheet | null>(null);
  panel = $state.raw<Panel | null>(null);
  /** The player opened in Players. */
  opened = $state<Seat | null>(null);
  highlight = $state<Seat | null>(null);
  thread = $state("table");
  threads = $state.raw<string[]>(["table"]);
  seen = $state.raw<Record<string, number>>({});
  suggesting = $state.raw<Suggesting | null>(null);
  /** Orders going with the message being written. */
  attached = $state.raw<Suggested[]>([]);
  /** A message's orders, drawn on the map. */
  ghosts = $state.raw<Suggested[]>([]);
  lastTurn = $state(false);
  sea = $state(false);
  /** The order in the list being pointed at. */
  pointed = $state<number | null>(null);
  /** The question is hidden for a look at the map. */
  away = $state(false);

  constructor(view: () => GameView, actions: () => GameActions) {
    this.#view = view;
    this.#actions = actions;
    const found = [...new Set(view().messages.map((m) => this.#threadOfMessage(m.from, m.to)))];
    this.threads = ["table", ...found.filter((t) => t !== "table")];
  }

  get view(): GameView { return this.#view(); }
  get do(): GameActions { return this.#actions(); }
  get game(): GameState { return this.view.game; }
  get you(): Seat { return this.view.you; }
  /** Whose troops are being ordered: yours, unless you're suggesting an order to someone. */
  get actor(): Seat { return this.suggesting?.as ?? this.you; }
  get list(): Order[] { return this.suggesting ? this.suggesting.orders.filter((o) => o.seat === this.actor).map((o) => o.order) : this.orders; }
  /** Orders open once Supply is done. Suggestions don't wait for it. */
  get ordering(): boolean { return !!this.suggesting || (this.view.supply.step === "done" && this.playing); }
  get playing(): boolean { const p = this.game.players[this.you]!; return p.out === null && p.bot === null && !this.game.result; }

  name(seat: Seat): string { return seat === this.you ? "You" : this.view.people[seat]!.name; }
  look(seat: Seat): number { return this.view.people[seat]!.look; }
  looks = $derived.by(() => this.view.people.map((p) => p.look));

  // ───────────── Orders ─────────────
  problems = $derived.by(() => checkOrders(this.game, this.actor, this.list));
  slips = $derived.by(() => likelySlips(this.game, this.you, this.orders));
  left = $derived.by(() => remaining(this.game, this.actor, this.list));
  /** Your regions' troops with this turn's orders taken out, and what's been placed. */
  numbers = $derived.by((): Record<Region, number> =>
    Object.fromEntries(Object.keys(this.game.owner).filter((r) => this.game.owner[r] === this.actor).map((r) => [r, freeTroops(this.game, this.actor, this.list, r)])),
  );
  placed = $derived.by(() => {
    const out: Record<Region, number> = {};
    for (const o of this.list) if (o.kind === "place") out[o.at] = (out[o.at] ?? 0) + o.troops;
    return out;
  });
  threats = $derived.by((): Record<Region, number> =>
    Object.fromEntries(this.game.cities.filter((c) => this.game.owner[c] === this.you).map((c) => [c, threat(this.game, this.you, c).troops]).filter(([, n]) => (n as number) > 0)),
  );
  submitted = $derived.by(() => this.view.submitted.includes(this.you));
  changed = $derived.by(() => JSON.stringify(this.#sent ?? []) !== JSON.stringify(this.orders));
  lit = $derived.by((): Set<Region> | null => {
    const from = this.selected;
    if (!from || !this.ordering || this.game.owner[from] !== this.actor || this.numbers[from] === 0) return null;
    const { techs } = this.left;
    const near = bordering(this.game, techs, from);
    // An ally's region can only be backed, and only from next door.
    const shut = (to: Region) => checkOrders(this.game, this.actor, [...this.list, { kind: "move", from, to, troops: 1 }]).at(-1)?.startsWith("You're allied");
    return new Set([...reach(this.game, this.actor, from, techs)].filter((to) => near.includes(to) || !shut(to)));
  });

  #set(next: Order[]) {
    if (this.suggesting) {
      const { as, orders } = this.suggesting;
      const others = orders.filter((o) => o.seat !== as);
      this.suggesting = { ...this.suggesting, orders: [...others, ...next.map((order) => ({ seat: as, order }))].slice(0, MOST_SUGGESTED) };
      return;
    }
    this.#past = [...this.#past, this.orders];
    this.orders = next;
  }
  get canUndo(): boolean { return this.#past.length > 0 && !this.suggesting; }
  undo() {
    const last = this.#past.at(-1);
    if (!last) return;
    this.#past = this.#past.slice(0, -1);
    this.orders = last;
    this.sheet = null;
  }
  put(o: Order, index: number | null = null) {
    this.#set(index === null ? [...this.list, o] : this.list.map((x, i) => (i === index ? o : x)));
  }
  remove(index: number) {
    this.#set(this.list.filter((_, i) => i !== index));
    this.sheet = null;
    this.pointed = null;
  }
  holdAll(r: Region) {
    this.#set(this.list.filter((o) => !("from" in o) || o.from !== r));
    this.sheet = null;
  }
  submit() {
    this.#sent = this.orders;
    this.do.submit(this.orders);
  }
  research(tech: Tech) {
    const i = this.orders.findIndex((o) => o.kind === "tech" && o.tech === tech);
    if (i < 0) this.put({ kind: "tech", tech });
    else this.remove(i);
  }
  /** Whether a tech is yours, ordered, affordable, or why not. */
  techState(tech: Tech): { state: "yours" | "ordered" | "open" | "no"; why: string | null } {
    const p = this.game.players[this.you]!;
    if (p.techs.includes(tech)) return { state: "yours", why: null };
    if (this.orders.some((o) => o.kind === "tech" && o.tech === tech)) return { state: "ordered", why: null };
    const why = checkOrders(this.game, this.you, [...this.orders, { kind: "tech", tech }]).at(-1)!;
    return why ? { state: "no", why } : { state: "open", why: null };
  }
  techPrice = (tech: Tech): number => techCost(tech, this.game.players.length);

  /** What city income is paid in this Fall. */
  get income(): "troops" | "insight" {
    const o = this.orders.find((x) => x.kind === "income");
    return o?.kind === "income" ? o.pays : this.game.players[this.you]!.cityPay;
  }
  set income(pays: "troops" | "insight") {
    const rest = this.orders.filter((x) => x.kind !== "income");
    this.#set(pays === this.game.players[this.you]!.cityPay ? rest : [...rest, { kind: "income", pays }]);
  }

  // ───────────── Selecting and aiming ─────────────
  select(r: Region | null) {
    if (this.sheet) {
      this.sheet = null;
      if (!r) return;
    }
    if (!r) {
      this.selected = null;
      return;
    }
    const mine = this.ordering && this.game.owner[r] === this.actor;
    if (this.selected && this.selected !== r && this.lit?.has(r)) this.aim(this.selected, r);
    else if (this.selected === r && mine) this.aimHere(r);
    else this.selected = r;
  }
  /** Opens the sheet for an order from one region at another, with the likely order chosen. */
  aim(from: Region, to: Region) {
    this.selected = from;
    const given = this.list.findIndex((o) => "from" in o && o.from === from && o.to === to);
    if (given >= 0) return this.edit(given);
    const troops = Math.max(1, freeTroops(this.game, this.actor, this.list, from));
    const move: Order = { kind: "move", from, to, troops };
    const blocked = checkOrders(this.game, this.actor, [...this.list, move]).at(-1);
    const holder = this.game.owner[to];
    // An ally's region can only be backed.
    const draft: Order = blocked?.startsWith("You're allied") && holder != null ? { kind: "support", from, to, troops, who: holder } : move;
    this.sheet = { from, to, who: null, draft, index: null };
  }
  /** Opens the sheet for what can be done in a region of your own. */
  aimHere(r: Region) {
    this.selected = r;
    const given = this.list.findIndex((o) => o.kind === "place" && o.at === r);
    if (given >= 0) return this.edit(given);
    this.sheet = { from: null, to: r, who: null, draft: { kind: "place", at: r, troops: Math.max(1, this.left.reserve) }, index: null };
  }
  gift(who: Seat) {
    const given = this.list.findIndex((o) => o.kind === "gift" && o.who === who);
    if (given >= 0) return this.edit(given);
    this.sheet = { from: null, to: null, who, draft: { kind: "gift", who, troops: Math.max(1, Math.min(this.left.reserve, this.left.gifts)) }, index: null };
  }
  edit(index: number) {
    const o = this.list[index]!;
    if (o.kind === "tech") return void (this.panel = { kind: "techs" });
    if (o.kind === "break") return void (this.panel = { kind: "ally", seat: o.who });
    if (o.kind === "income") return;
    const from = "from" in o ? o.from : null;
    const to = "to" in o ? o.to : "at" in o ? o.at : null;
    this.selected = from ?? to;
    this.sheet = { from, to, who: o.kind === "gift" ? o.who : null, draft: o, index };
  }
  /** The list without the order being changed. */
  get others(): Order[] { return this.sheet?.index == null ? this.list : this.list.filter((_, i) => i !== this.sheet!.index); }
  /** The most troops the order in the sheet could use. */
  most = $derived.by((): number => {
    const d = this.sheet?.draft;
    if (!d) return 0;
    if ("from" in d) return freeTroops(this.game, this.actor, this.others, d.from);
    const rest = remaining(this.game, this.actor, this.others);
    return d.kind === "gift" ? Math.min(rest.reserve, rest.gifts) : rest.reserve;
  });
  /** Why the order in the sheet can't work, or null. */
  why = $derived.by((): string | null => {
    const sh = this.sheet;
    if (!sh) return null;
    return checkOrders(this.game, this.actor, [...this.others, sh.draft]).at(-1) ?? null;
  });
  draft(o: Order) {
    if (this.sheet) this.sheet = { ...this.sheet, draft: o };
  }
  accept() {
    const sh = this.sheet;
    if (!sh || this.why) return;
    const twin = sh.index ?? this.list.findIndex((o) => same(o, sh.draft));
    this.put(sh.draft, twin < 0 ? null : twin);
    this.sheet = null;
    this.selected = null;
  }

  // ───────────── Chat ─────────────
  #threadOfMessage = (from: Seat | null, to: Seat[] | null): string => (to === null || from === null ? "table" : threadOf([...new Set([from, ...to])].filter((q) => q !== this.you)));
  messagesIn = (thread: string) => this.view.messages.filter((m) => this.#threadOfMessage(m.from, m.to) === thread && (m.from === null || !this.view.blocked.includes(m.from)));
  unread = $derived.by(() => new Set(this.threads.filter((t) => this.messagesIn(t).some((m) => m.from !== this.you && m.id > (this.seen[t] ?? -1)))));
  read(thread: string) {
    const last = this.messagesIn(thread).at(-1)?.id ?? -1;
    if ((this.seen[thread] ?? -1) < last) this.seen = { ...this.seen, [thread]: last };
  }
  openThread(to: Seat[] | null) {
    const t = threadOf(to);
    if (!this.threads.includes(t)) this.threads = [...this.threads, t];
    this.thread = t;
  }
  closeThread(t: string) {
    this.threads = this.threads.filter((x) => x !== t);
    if (this.thread === t) this.thread = "table";
  }
  threadName = (t: string): string => seatsOf(t)?.map((q) => this.view.people[q]!.name).join(", ") ?? "Table";

  suggest(to: Seat[] | null, orders: Suggested[] = []) {
    const first = to?.[0] ?? this.game.players.findIndex((p, i) => i !== this.you && p.out === null);
    this.suggesting = { to, as: first, orders };
    this.selected = null;
    this.sheet = null;
    this.panel = null;
  }
  /** Puts the orders made with the message, or leaves what it had. */
  finishSuggesting(keep: boolean) {
    if (keep && this.suggesting) this.attached = this.suggesting.orders;
    this.suggesting = null;
    this.sheet = null;
    this.selected = null;
  }
  adopt(list: Suggested[]): string | null {
    const mine = list.filter((o) => o.seat === this.you).map((o) => o.order);
    const bad = checkOrders(this.game, this.you, [...this.orders, ...mine]).slice(this.orders.length).find((w) => w !== null);
    if (bad) return bad;
    this.#set([...this.orders, ...mine]);
    return null;
  }

  allied = (seat: Seat): boolean => !!alliance(this.game, this.you, seat);
  troopsAt = (r: Region): number => troopsIn(this.game, r);
}
