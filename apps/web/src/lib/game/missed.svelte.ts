/** Turns missed in your games, told on whatever page you open first (docs/change-of-state.md §9.3). */
export interface MissedTurn {
  game: string;
  /** The last turn missed, from 0. */
  turn: number;
  missed: number;
  /** The other players. */
  rivals: string[];
  href: string;
}
const KEY = "intellectify:missed-turns-told";
const id = (m: MissedTurn): string => `${m.game} ${m.turn}`;

class MissedTurns {
  /** Those not closed yet, the nearest to losing a seat first. */
  waiting = $state.raw<MissedTurn[]>([]);
  tell(list: MissedTurn[]) {
    const told = this.#told();
    this.waiting = list.filter((m) => m.missed > 0 && !told.includes(id(m))).sort((a, b) => b.missed - a.missed);
  }
  /** Closed, or on the way to the game: the same miss isn't told again in this browser. */
  close(m: MissedTurn) {
    this.waiting = this.waiting.filter((x) => x !== m);
    try {
      localStorage.setItem(KEY, JSON.stringify([...this.#told(), id(m)].slice(-50)));
    } catch {
      /* storage blocked: told again next time */
    }
  }
  #told(): string[] {
    try {
      const was: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      return Array.isArray(was) ? was.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }
}
export const missedTurns = new MissedTurns();
