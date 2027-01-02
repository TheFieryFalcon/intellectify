import type { Pays, Tech, Tier } from "./rules.js";

/** A region's id, unique on its map. */
export type Region = string;
/** A player's seat: their index in GameState.players. */
export type Seat = number;

/** What the rules need to know of a map. Drawing it (outlines, labels) is the map file's business. */
export interface GameMap {
  id: string;
  version: string;
  /** Display names by region id. */
  names: Record<Region, string>;
  /** What a region is called once it's a colony. */
  cityNames?: Record<Region, string>;
  /** Regions that share a border. */
  near: Record<Region, Region[]>;
  /** Regions across a sea or lake, for players with Navigation. */
  sea: Record<Region, Region[]>;
  cities: Region[];
  starts: Region[];
  /** What the Scientific Revolution costs here, in Insight: more where there are more cities to pay for it. */
  scienceCost: number;
}

/** One order. `who` and `to` in gifts and breaks are seats. */
export type Order =
  | { kind: "place"; at: Region; troops: number }
  | { kind: "move"; from: Region; to: Region; troops: number }
  | { kind: "support"; from: Region; to: Region; troops: number; who: Seat }
  | { kind: "bombard"; from: Region; to: Region; troops: number }
  | { kind: "fort"; at: Region }
  | { kind: "colony"; at: Region }
  | { kind: "gift"; who: Seat; troops: number }
  | { kind: "tech"; tech: Tech }
  | { kind: "break"; who: Seat }
  | { kind: "income"; pays: Pays };

export interface Player {
  name: string;
  home: Region;
  /** Troops in reserve now, with this turn's answers. Others see `shownReserve` until the turn resolves. */
  reserve: number;
  shownReserve: number;
  insight: number;
  techs: Tech[];
  colonies: number;
  correct: number;
  cityPay: Pays;
  supply: { opened: number; open: { tier: Tier; pays: Pays } | null; done: boolean };
  /** The turn they researched the Scientific Revolution, while it can still win. */
  scienceTurn: number | null;
  /** The last science alert announced, in percent. */
  alert: number;
  /** Turns skipped in a row. */
  missed: number;
  /** The turn a bot took the seat. */
  bot: number | null;
  /** The turn they lost their last region. */
  out: number | null;
}

export interface Terms {
  /** Turns it lasts, or null for until ended. */
  turns: number | null;
  stake: number;
  infamy: number;
}

export interface Alliance {
  /** The player who offered, then the one who accepted. */
  seats: [Seat, Seat];
  /** What each put up; the accepter's can be less than the terms. */
  stakes: [number, number];
  infamy: number;
  /** The last turn it covers, or null for until ended. */
  ends: number | null;
  /** Both agreed to end it: it goes when this turn resolves. */
  ending: boolean;
}

export type Proposal =
  | { kind: "ally"; from: Seat; to: Seat; terms: Terms }
  | { kind: "end"; from: Seat; to: Seat };

export interface Infamy {
  breaker: Seat;
  victim: Seat;
  turn: number;
  /** The first turn it no longer covers. */
  until: number;
}

/** A fallen Scientific Revolution home. `falls` is null until the first Fall after it fell. */
export interface FallenCity {
  at: Region;
  holder: Seat | null;
  falls: number | null;
}

export type WinKind = "science" | "fallen" | "outright" | "score" | "last";

export interface Result {
  how: WinKind;
  /** More than one only when every tie-break is level. */
  winners: Seat[];
  /** Each seat's place, from 1. Level players share one. */
  places: number[];
  scores: number[];
}

/** The whole game. Plain JSON, so it can be stored as it is. Never send it to a player: use viewFor. */
export interface GameState {
  map: GameMap;
  /** From 0: even turns are Spring, odd ones Fall. */
  turn: number;
  turns: number;
  players: Player[];
  owner: Record<Region, Seat | null>;
  troops: Record<Region, number>;
  /** Cities now: the map's, plus colonies. */
  cities: Region[];
  forts: Region[];
  /** The turn each held city was taken. */
  heldSince: Record<Region, number>;
  alliances: Alliance[];
  /** Accepted this turn: they start when it resolves. */
  agreed: { seats: [Seat, Seat]; stakes: [number, number]; terms: Terms }[];
  proposals: Proposal[];
  infamy: Infamy[];
  /** City-states about to strike back, and at whom. */
  strikes: Record<Region, Seat>;
  fallen: FallenCity[];
  result: Result | null;
}

export interface Army {
  seat: Seat;
  troops: number;
  support: number;
}

/** What happened in a turn, in the replay's order. `only`: the seats allowed to see it while the game runs. */
export type GameEvent = { only?: Seat[] } & (
  | { kind: "broke"; seat: Seat; with: Seat; infamy: number }
  | { kind: "stake"; from: Seat; to: Seat; troops: number }
  | { kind: "ended"; seats: [Seat, Seat]; ranOut: boolean }
  | { kind: "allied"; seats: [Seat, Seat] }
  | { kind: "skipped"; seat: Seat; missed: number }
  | { kind: "gift"; from: Seat; to: Seat; troops: number }
  | { kind: "fort"; seat: Seat; at: Region }
  | { kind: "colony"; seat: Seat; at: Region }
  | { kind: "struck"; from: Region; at: Region; seat: Seat; lost: number; fell: boolean }
  | { kind: "bombarded"; seat: Seat; from: Region; at: Region; troops: number }
  | { kind: "border"; seats: [Seat, Seat]; regions: [Region, Region]; troops: [number, number] }
  | { kind: "support"; seat: Seat; from: Region; to: Region; who: Seat; troops: number; cut: boolean }
  | {
      kind: "battle";
      at: Region;
      holder: Seat | null;
      attackers: Army[];
      garrison: { troops: number; support: number };
      outcome: "taken" | "held" | "standoff";
      winner: Seat | null;
      left: number;
    }
  | { kind: "returned"; seat: Seat; from: Region; troops: number }
  | { kind: "sacked"; seat: Seat; at: Region }
  | { kind: "willStrike"; from: Region; seat: Seat }
  | { kind: "armUp"; troops: number }
  | { kind: "income"; seat: Seat; pays: Pays; amount: number }
  | { kind: "tech"; seat: Seat; tech: Tech }
  | { kind: "revolution"; seat: Seat; winsTurn: number }
  | { kind: "scienceWaits"; seat: Seat; cities: number }
  | { kind: "scienceFell"; seat: Seat; at: Region }
  | { kind: "fallenHeld"; seat: Seat; at: Region; falls: number }
  | { kind: "alert"; seat: Seat; percent: number }
  | { kind: "out"; seat: Seat }
  | { kind: "bot"; seat: Seat }
  | { kind: "over"; result: Result }
);

/** An action's outcome: the new state, or why it can't be done (one phrase, no full stop). */
export type Outcome = { ok: true; state: GameState } | { ok: false; why: string };
