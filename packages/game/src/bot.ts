import { canBring, citiesOf, player, regionsOf, seats, alliance, troopsIn } from "./state.js";
import type { GameState, Order, Region, Seat } from "./types.js";

/** A bot only defends: its reserve goes to its most threatened cities, its home first (docs/change-of-state.md §9.4). */
export function botOrders(s: GameState, seat: Seat): Order[] {
  const p = player(s, seat);
  const places = citiesOf(s, seat).length ? citiesOf(s, seat) : regionsOf(s, seat);
  let reserve = p.reserve;
  const orders: Order[] = [{ kind: "income", pays: "troops" }];
  if (!places.length || reserve <= 0) return orders;
  const threats = seats(s).filter((q) => q !== seat && player(s, q).out === null && !alliance(s, seat, q));
  const short = (r: Region): number => Math.max(0, ...threats.map((q) => canBring(s, q, r))) - troopsIn(s, r) + 1;
  const wanted = places
    .map((at) => ({ at, short: short(at) }))
    .sort((a, b) => Number(b.at === p.home) - Number(a.at === p.home) || b.short - a.short || (a.at < b.at ? -1 : 1));
  const give = new Map<Region, number>();
  for (const { at, short: need } of wanted) {
    const n = Math.min(reserve, Math.max(0, need));
    if (n > 0) give.set(at, n);
    reserve -= n;
  }
  if (reserve > 0) give.set(wanted[0]!.at, (give.get(wanted[0]!.at) ?? 0) + reserve);
  for (const [at, troops] of give) orders.push({ kind: "place", at, troops });
  return orders;
}
