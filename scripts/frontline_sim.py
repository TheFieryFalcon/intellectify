#!/usr/bin/env python3
"""Simulate Frontline (docs/SPEC.md §15.2–§15.4b) with strategy bots, to find winning strategies.

Bots follow simple strategies on randomly generated maps shaped like the real ones (regions, cities,
some sea borders). The rules are the spec's: Supply, orders resolved at once, battles (strongest
wins, loses the next strongest's troops, ties bounce), city income, the outright win, players with no
regions out of the game, and for Campaign its larger maps, city-states, the tech tree, colonies, forts,
bombard, alliances, sacking and the science victory.

Trust it for arithmetic: troops and Insight per turn, when techs and the Scientific Revolution can land,
what a tech returns, battle math, and exploits that need no talking. Don't trust it for social play: bots
don't negotiate, plan over several turns or read each other, and the SOCIAL behaviors (ganging up,
marching on a scientist, betrayal, opportunists) are hand-written guesses that can swing a result alone.
Also not modeled: gifts, alliance terms (length, stake, Infamy are fixed and alliances never expire),
supports for other players' armies (only pooled attacks), swaps fought on the border,
chat costing Supply time, and hand-made maps. Win rates move about ±0.1x between seeds at 1000 games.

Usage:
    python3 scripts/frontline_sim.py              # everything, 400 games each
    python3 scripts/frontline_sim.py supply       # live Supply: troops per phase by ability and tier plan
    python3 scripts/frontline_sim.py live 1000    # live Frontline strategy win rates
    python3 scripts/frontline_sim.py campaign 1000
    python3 scripts/frontline_sim.py social 400   # win rates as support orders, ganging up and order limits are added
    python3 scripts/frontline_sim.py techs 600    # what each Campaign tech is worth to a troops-only player
    python3 scripts/frontline_sim.py rush 400     # the Printing Press rush against the usual strategies
    python3 scripts/frontline_sim.py ability      # one strong or weak player among average ones
    python3 scripts/frontline_sim.py maps 300     # Campaign map size against how often science can win
"""

from __future__ import annotations

import math
import random
import sys
from collections import Counter, defaultdict
from dataclasses import dataclass, field

# ───────────────────────── Students (§4 solve times; accuracy is a guess per ability) ─────────────────────────

ABILITY = {
    # accuracy per tier, seconds per tier
    "weak": ({1: 0.90, 2: 0.72, 3: 0.50, 4: 0.30}, {1: 20, 2: 80, 3: 240, 4: 900}),
    "average": ({1: 0.95, 2: 0.85, 3: 0.70, 4: 0.50}, {1: 15, 2: 60, 3: 180, 4: 600}),
    "strong": ({1: 0.98, 2: 0.93, 3: 0.82, 4: 0.68}, {1: 10, 2: 45, 3: 150, 4: 450}),
}

LIVE_TROOPS = {1: 1, 2: 4, 3: 16}
NEUTRAL_CITY = 2      # troops on a neutral city at the start (§15.2)
CITY_PAYS = "choice"  # Campaign city income: "troops", "choice" (troops or Insight), or n Insight a Fall per city too
SR_COST = {3: 260, 4: 260, 5: 360, 6: 360, 7: 360}  # Scientific Revolution by map: Strait, Crossroads, Continents (§15.4a)
SR_CITIES = {6: 2, 7: 2}  # cities a science win needs at the Fall (default 1, the home): Continents needs a second
SR_ALERT = 0.8  # bots react to the science alerts (60% and 80%, §15.4a) from this share of the cost
CITY_STATE = (12, 2, 30)  # Campaign city-states: troops at the start, added each Fall, most (§15.4a)
CITY_STATE_WARY = 3  # troops every other city-state gains when one falls
CITY_INCOME = 2       # live: troops per city after each Fall (§15.2)
FORT_COST = 10        # Campaign: troops to build a fort (§15.4a)
COLONY_COST = 10      # Campaign: troops to found a colony
INFAMY_MULT = 1.2     # Campaign: how much stronger a betrayed player counts against their betrayer, attacking or defending (§15.4a)
BETRAYAL_FIRST = 1.5  # the same on the turn of the break
INFAMY_TURNS = 3      # the Infamy bots agree to
PLACED_MOVE = False   # True: reserve placed this turn can attack at once; False: it holds until next turn (§15.2)
SEAT_FALLS = 2        # 0: one science chance. N: once a chance fails, whoever holds that home city through N Falls in a row wins
SACK_SHARE = 0.5      # Campaign: share of unspent Insight lost when your home city is taken
HOLD_BONUS = 1.0      # strength of each troop that holds its region (neither moves nor supports)
CAMPAIGN_PAY = {1: 3, 2: 9, 3: 18, 4: 30}
CAMPAIGN_QUESTIONS = 1  # a turn (§15.4a)
# Real students don't miss at random: Campaign bots drop to a tier they're sure of when a miss would hurt (careful_tier),
# and an answer's luck is rolled twice for half the pay each, so the average is the same but a blank turn is rarer.
HALVES = True         # False: one roll for all of it
CAREFUL = True
SURE = 0.85           # how likely pay has to be for a careful student to count on it

# ───────────────────────── Live Supply (§15.3) ─────────────────────────

def live_supply(ability: str, plan: str, rng: random.Random, carry: tuple[int, float] | None = None,
                phase: float = 120.0, lockout: float = 10.0, t1_cap: int = 3) -> tuple[int, tuple[int, float] | None]:
    """Troops from one 2-minute Supply, and the open question (tier, seconds still needed) carried to the next."""
    acc, secs = ABILITY[ability]
    t, troops, t1 = 0.0, 0, 0
    while True:
        if carry:
            tier, need = carry
            carry = None
        else:
            tier = (1 if t1 < t1_cap else 2) if plan == "tier1" else int(plan[-1])
            t1 += tier == 1
            need = secs[tier] * rng.uniform(0.6, 1.4)
        if t + need > phase:
            return troops, (tier, t + need - phase)
        t += need
        if rng.random() < acc[tier]:
            troops += LIVE_TROOPS[tier]
        else:
            t += lockout


PLANS = ("tier1", "tier2", "tier3")


def supply_rate(ability: str, plan: str, n: int = 3000, seed: int = 1) -> float:
    rng = random.Random(seed)
    tot = 0
    for _ in range(n // 6):
        carry = None
        for _ in range(6):
            got, carry = live_supply(ability, plan, rng, carry)
            tot += got
    return tot / (n // 6 * 6)


BEST_PLAN = {ab: max(PLANS, key=lambda pl: supply_rate(ab, pl, 1200)) for ab in ABILITY}


def report_supply(n: int = 6000) -> None:
    print("Live Supply: troops per 2-minute phase, 6 phases, open questions carried over\n")
    print(f"{'Ability':<9}" + "".join(f"{p:>8}" for p in PLANS))
    for ab in ABILITY:
        print(f"{ab:<9}" + "".join(f"{supply_rate(ab, pl, n):8.1f}" for pl in PLANS))
    print("\ntier1 = 3 Tier 1s (the cap) then Tier 2s")

# ───────────────────────── Map ─────────────────────────

@dataclass
class Map:
    n: int
    adj: dict[int, list[tuple[int, bool]]]  # neighbor, across water
    city: set[int]
    starts: list[int]

    def hops(self, a: int) -> list[int]:
        dist = [-1] * self.n
        dist[a], queue = 0, [a]
        for x in queue:
            for y, _ in self.adj[x]:
                if dist[y] < 0:
                    dist[y] = dist[x] + 1
                    queue.append(y)
        return dist

    def remoteness(self, s: int) -> int:
        d = self.hops(s)
        return min(d[o] for o in self.starts if o != s)


LIVE_MAPS = {3: (20, 9), 4: (20, 9), 5: (28, 13), 6: (36, 17), 7: (36, 17)}  # regions, cities (§15.2)
CONQUEST = (0.5, "two")  # Campaign's outright win: more than this share of the cities, and none, one, half (rounded
                          # up), most (more than half), two or all of the other players' home
                          # cities
CAMPAIGN_TURNS = 35  # Spring and Fall, ending in the Spring of year 18 (§15.4a)
CAMPAIGN_SCALE = 1.5  # Campaign maps are this many times the size of live ones (§15.4a, maps report)


def make_map(players: int, rng: random.Random, scale: float = 1.0) -> Map:
    regions, cities = LIVE_MAPS[players]
    regions, cities = round(regions * scale), round(cities * scale) | 1  # an odd count of cities
    pts = [(rng.random(), rng.random()) for _ in range(regions)]
    d = lambda a, b: math.dist(pts[a], pts[b])
    edges: set[tuple[int, int]] = set()
    for a in range(regions):
        for b in sorted((b for b in range(regions) if b != a), key=lambda b: d(a, b))[:3]:
            edges.add((min(a, b), max(a, b)))
    # connect components
    comp = list(range(regions))
    def find(x):
        while comp[x] != x:
            comp[x] = comp[comp[x]]
            x = comp[x]
        return x
    for a, b in edges:
        comp[find(a)] = find(b)
    roots = {find(x) for x in range(regions)}
    while len(roots) > 1:
        r1, r2 = list(roots)[:2]
        a, b = min(((a, b) for a in range(regions) if find(a) == r1 for b in range(regions) if find(b) == r2), key=lambda e: d(*e))
        edges.add((min(a, b), max(a, b)))
        comp[find(a)] = find(b)
        roots = {find(x) for x in range(regions)}
    adj: dict[int, list[tuple[int, bool]]] = defaultdict(list)
    for a, b in edges:
        water = rng.random() < 0.15
        adj[a].append((b, water))
        adj[b].append((a, water))
    # starts: far apart and balanced (players choose their starts in the real game, §15.2); cities spread out
    def place_cities(starts):
        city = set(starts)
        while len(city) < cities:
            city.add(max((r for r in range(regions) if r not in city), key=lambda r: min(d(r, c) for c in city) * rng.uniform(0.6, 1.4)))
        return city
    def far_apart(first):
        starts = [first]
        while len(starts) < players:
            starts.append(max((r for r in range(regions) if r not in starts), key=lambda r: min(d(r, s) for s in starts)))
        return starts
    firsts = rng.sample(range(regions), min(regions, 24))
    candidates = [far_apart(f) for f in firsts] + [rng.sample(range(regions), players) for _ in range(24)]
    best = None
    for starts in candidates:
        city = place_cities(starts)
        m = Map(regions, dict(adj), city, starts)
        score = start_imbalance(m)
        if best is None or score < best[0]:
            best = (score, m)
    return best[1]


def start_imbalance(m: Map) -> tuple[int, int]:
    """How unequal the starts are: spread of nearest-rival distance, of cities nearer to each start than to any
    other, and of rivals close by (boxed in); then, among equals, the closest pair of starts (closer is worse)."""
    hops = {s: m.hops(s) for s in m.starts}
    nearest = [min(hops[s][o] for o in m.starts if o != s) for s in m.starts]
    own = [sum(1 for c in m.city if c not in m.starts and all(hops[s][c] < hops[o][c] for o in m.starts if o != s))
           for s in m.starts]
    crowd = [sum(1 for o in m.starts if o != s and hops[s][o] <= n + 1) for s, n in zip(m.starts, nearest)]
    spread = lambda xs: max(xs) - min(xs)
    return (spread(nearest) + spread(own) + spread(crowd) + 3 * max(0, 3 - min(nearest)), -min(nearest))

# ───────────────────────── Strategies ─────────────────────────

@dataclass(frozen=True)
class Strategy:
    name: str
    insight: float = 0.3          # share of Supply answers taken as Insight while techs remain
    techs: tuple[str, ...] = ()
    margin: float = 1.5           # attack when available ≥ margin × defense + 1
    garrison: float = 1.0         # keep this × the biggest adjacent enemy army at home
    neutral_bias: float = 1.0     # value multiplier for neutral targets
    home_bias: float = 0.0        # share of placement sent home
    bombard: bool = False
    allies: bool = False          # proposes and accepts alliances
    betray_leader: bool = False
    # Printing Press rush: no attacks on players until peace_until is researched ("never": not at all),
    # every answer Insight until Printing Press, then troops until home is defended, then after_defended
    peace_until: str | None = None
    press_rush: bool = False
    defend_ratio: float = 1.3     # home strength needed against the biggest nearby enemy force
    after_defended: float = 1.0   # Insight share once defended
    troops_until: int = 0         # every answer troops before this turn (to take city-states first)


STRATEGIES = [
    Strategy("Warmonger", 0.25, ("Cavalry", "Cannon", "Post Roads"), margin=1.15, garrison=0.4, bombard=True),
    Strategy("Turtle scientist", 0.9, ("Embassies", "Printing Press", "Cannon", "Star Forts", "Scientific Revolution"),
             margin=3.0, garrison=1.4, home_bias=0.6, allies=True),
    Strategy("Expander", 0.4, ("Navigation", "Colonies", "Embassies", "Printing Press"), margin=1.4, garrison=0.8,
             neutral_bias=1.8, allies=True),
    Strategy("Balanced", 0.35, ("Printing Press", "Cavalry", "Cannon", "Star Forts", "Post Roads"), margin=1.5, garrison=1.0, bombard=True),
    Strategy("Diplomat", 0.35, ("Embassies", "Printing Press", "Navigation", "Colonies"), margin=1.5, garrison=0.8,
             allies=True, betray_leader=True),
]
EXPANDING_SCIENTIST = Strategy("Expanding scientist", 1.0, ("Printing Press", "Scientific Revolution"), margin=1.3,
                               garrison=1.0, neutral_bias=2.5, home_bias=0.3, troops_until=6)
# The owner's plan: avoid fighting until Printing Press, then troops on every answer until science can be defended
PRESS_RUSHES = [
    Strategy("Press rush, troops only", techs=("Printing Press", "Scientific Revolution"), margin=1.5, garrison=1.5,
             home_bias=0.7, peace_until="never", press_rush=True, after_defended=0.0),
    Strategy("Press rush, then Insight", techs=("Printing Press", "Scientific Revolution"), margin=1.5, garrison=1.5,
             home_bias=0.7, peace_until="never", press_rush=True),
    Strategy("Press rush, forts", techs=("Printing Press", "Cannon", "Star Forts", "Scientific Revolution"), margin=1.5,
             garrison=1.5, home_bias=0.7, peace_until="never", press_rush=True),
    Strategy("Science beeline", 1.0, ("Printing Press", "Scientific Revolution"), margin=1.3, garrison=0.6, home_bias=0.4),
    Strategy("Press rush, fights after", techs=("Printing Press", "Cannon", "Star Forts", "Scientific Revolution"),
             margin=1.4, garrison=1.2, home_bias=0.5, peace_until="Printing Press", press_rush=True),
]
LIVE_STRATEGIES = [
    Strategy("Rusher", margin=1.1, garrison=0.3),
    Strategy("Steady", margin=1.5, garrison=1.0),
    Strategy("Defender", margin=2.5, garrison=1.6, home_bias=0.4),
    Strategy("Land grabber", margin=1.3, garrison=0.7, neutral_bias=2.0),
]

TECHS = {  # cost, needs (§15.4a)
    "Embassies": (5, None), "Navigation": (20, None), "Cavalry": (25, None), "Printing Press": (40, None),
    "Cannon": (40, None), "Star Forts": (20, "Cannon"), "Colonies": (20, "Navigation"), "Post Roads": (20, "Cavalry"),
    "Scientific Revolution": (260, "Printing Press"),  # by map in campaign (SR_COST)
}

# ───────────────────────── Game ─────────────────────────

def rolls_of(pay: int) -> list[int]:
    """What each roll of an answer's luck pays: half each, with the odd one on the first."""
    return [pay - pay // 2, pay // 2] if HALVES else [pay]


def sure_pay(pay: int, acc: float) -> int:
    """The pay a careful student can count on: all of it, half, or none."""
    rolls = rolls_of(pay)
    return pay if acc ** len(rolls) >= SURE else min(rolls) if 1 - (1 - acc) ** len(rolls) >= SURE else 0


@dataclass
class Player:
    pid: int
    strat: Strategy
    ability: str
    home: int
    reserve: int = 3
    insight: int = 0
    techs: set[str] = field(default_factory=set)
    colonies: int = 0
    allies: set[int] = field(default_factory=set)
    infamous_until: int = -1
    betrayed_by: set[int] = field(default_factory=set)
    sr_turn: int | None = None
    correct: int = 0
    sr_failed: bool = False
    missed: bool = False  # the last answer was wrong


class Game:
    def __init__(self, mode: str, strats: list[Strategy], abilities: list[str], rng: random.Random,
                 remote_seat0: bool = False, alert: bool = False, social: frozenset[str] = frozenset(),
                 troops_first: int = 0):
        # remote_seat0: seat 0 gets the start farthest from the others; alert: bots go for the home city of
        # anyone banking Insight toward the Scientific Revolution, not only once it is researched
        # social: human behavior the plain bots lack (SOCIAL below)
        # troops_first: every player takes troops for this many turns before following their plan
        self.mode, self.rng, self.social, self.troops_first = mode, rng, social, troops_first
        self.alert = alert or "march" in social  # marching on a science threat means watching for one
        self.grudge: dict[tuple[int, int], int] = {}   # (victim, attacker) -> turn the grudge lasts until
        self.coalition: set[int] = set()               # players ganging up on the leader this turn
        self.leader: int | None = None
        self.broke_on: dict[tuple[int, int], int] = {}  # (victim, breaker) -> turn of the break
        self.habit: dict[int, float] = defaultdict(float)  # share of their troops each player usually moves out
        self.marching: dict[int, float] = defaultdict(float)  # share of their troops each player sent marching last turn
        self.marching_next: dict[int, float] = defaultdict(float)
        self.map = make_map(len(strats), rng, CAMPAIGN_SCALE if mode == "campaign" else 1.0)
        m = self.map
        self.owner: list[int | None] = [None] * m.n
        start = CITY_STATE[0] if mode == "campaign" else NEUTRAL_CITY
        self.troops = [start if r in m.city else 0 for r in range(m.n)]
        self.cs_grudge: dict[int, int] = {}  # city-state -> the player it strikes back at next turn
        self.fort = [False] * m.n
        self.city = set(m.city)
        self.held_since = [0] * m.n
        self.seats: dict[int, list] = {}  # a failed science home: city -> [holder, Falls held in a row]
        starts = m.starts[:]
        rng.shuffle(starts)
        if remote_seat0:
            far = max(starts, key=m.remoteness)
            starts.remove(far)
            starts.insert(0, far)
        self.players = [Player(i, s, a, starts[i]) for i, (s, a) in enumerate(zip(strats, abilities))]
        for p in self.players:
            self.owner[p.home], self.troops[p.home] = p.pid, 3
        self.turns = CAMPAIGN_TURNS if mode == "campaign" else 12
        self.winner: int | None = None
        self.win_type = "score"
        self.end_turn = self.turns

    # helpers
    def edges(self, p: Player, r: int):
        return [s for s, water in self.map.adj[r] if not water or "Navigation" in p.techs]

    def owned(self, pid: int) -> list[int]:
        return [r for r in range(self.map.n) if self.owner[r] == pid]

    def enemy(self, p: Player, r: int) -> bool:
        o = self.owner[r]
        return o is not None and o != p.pid and o not in p.allies

    def city_count(self, pid: int) -> int:
        return sum(1 for c in self.city if self.owner[c] == pid)

    # supply
    def supply(self, p: Player, turn: int) -> None:
        acc, _ = ABILITY[p.ability]
        if self.mode == "live":
            if turn % 2 == 0:  # Supply once a year, before Spring
                got, self._carry[p.pid] = live_supply(p.ability, BEST_PLAN[p.ability], self.rng, self._carry[p.pid])
                p.reserve += got
            return
        pay = CAMPAIGN_PAY
        want_insight = any(t not in p.techs for t in p.strat.techs)
        share = p.strat.insight
        if p.strat.press_rush:
            share = 1.0 if "Printing Press" not in p.techs else p.strat.after_defended if self.defended(p) else 0.0
        if turn < self.troops_first or turn < p.strat.troops_until:
            share = 0.0
        for _ in range(CAMPAIGN_QUESTIONS):
            as_insight = want_insight and self.rng.random() < share
            tier = self.careful_tier(p, acc, as_insight) or max(pay, key=lambda t: pay[t] * acc[t])
            rolls = rolls_of(pay[tier])
            right = [n for n in rolls if self.rng.random() < acc[tier]]
            p.missed = not right
            p.correct += len(right) / len(rolls)
            if as_insight:
                p.insight += sum(right)
            else:
                p.reserve += sum(right)
                if "Printing Press" in p.techs:
                    p.insight += sum(right) // 2
        name, cost = self.next_tech(p)
        if name and p.insight >= cost:
            p.insight -= cost
            p.techs.add(name)
            if name == "Scientific Revolution":
                p.sr_turn = turn

    def next_tech(self, p: Player) -> tuple[str | None, int]:
        """The first tech on the player's list they don't have and may research, and its cost."""
        for t in p.strat.techs:
            cost, need = TECHS[t]
            if t not in p.techs and (not need or need in p.techs):
                # the Scientific Revolution is a solo race, so it costs more where a fair share is smaller
                return t, SR_COST[len(self.players)] if t == "Scientific Revolution" else cost
        return None, 0

    def careful_tier(self, p: Player, acc: dict[int, float], as_insight: bool) -> int | None:
        """The tier a careful student takes when avoiding a miss matters more than the pay, or None when it doesn't."""
        if not CAREFUL:
            return None
        sure = {t: sure_pay(n, acc[t]) for t, n in CAMPAIGN_PAY.items()}  # what each tier can be counted on for
        if as_insight:  # one sure answer buys the next tech
            name, cost = self.next_tech(p)
            enough = [t for t in sure if name and p.insight + sure[t] >= cost]
            if enough:
                return min(enough)
        return max(sure, key=lambda t: sure[t]) if p.missed or self.in_danger(p) else None

    def in_danger(self, p: Player) -> bool:
        """An army next door could take one of the player's cities."""
        for c in self.city:
            if self.owner[c] != p.pid:
                continue
            near = Counter()
            for r, water in self.map.adj[c]:
                if self.enemy(p, r) and (not water or "Navigation" in self.players[self.owner[r]].techs):
                    near[self.owner[r]] += self.troops[r]
            if near and max(near.values()) >= self.troops[c] * (1.5 if self.fort[c] else 1):
                return True
        return False

    def defended(self, p: Player) -> bool:
        """Home strength against the biggest force any one enemy has within 3 regions, reserve included."""
        if self.owner[p.home] != p.pid:
            return False
        d = self.map.hops(p.home)
        near = Counter()
        for r in range(self.map.n):
            o = self.owner[r]
            if o is not None and o != p.pid and 0 <= d[r] <= 3:
                near[o] += self.troops[r]
        threat = max((n + self.players[o].reserve for o, n in near.items()), default=0)
        return self.troops[p.home] * (1.5 if self.fort[p.home] else 1) >= p.strat.defend_ratio * threat

    def hot(self, t: int, p: Player) -> bool:
        """A failed science home that someone else holds: take it before they keep it long enough to win."""
        o = self.owner[t]
        return t in self.seats and o is not None and o != p.pid and o not in p.allies

    def is_threat(self, pid: int) -> bool:
        q = self.players[pid]
        return q.sr_turn is not None or self.banking(q)

    def banking(self, q: Player) -> bool:
        """The public alert: someone with the Printing Press is three quarters of the way to the Scientific Revolution (§15.4a)."""
        return self.alert and "Printing Press" in q.techs and "Scientific Revolution" not in q.techs \
            and q.insight >= SR_ALERT * SR_COST[len(self.players)]

    def march(self, p: Player, mine: list[int], avail: dict[int, int], moves: list, supports: list, cap: int, defense) -> None:
        """People don't wait for a science threat to reach them: spare troops within 6 regions head for its home,
        through their own land, empty land, or whoever is weakly in the way."""
        threats = [q for q in self.players if q.pid != p.pid and q.pid not in p.allies and self.owner[q.home] == q.pid
                   and (q.sr_turn is not None or self.banking(q))]
        goals = [q.home for q in threats] + [t for t in self.seats if self.hot(t, p)]
        if not goals:
            return
        threat_land = {r for r in range(self.map.n) if self.owner[r] in {self.owner[g] for g in goals}}
        best = None
        for goal in goals:
            dist = [-1] * self.map.n
            dist[goal], queue = 0, [goal]
            for x in queue:
                for y in self.edges(p, x):
                    if dist[y] < 0:
                        dist[y] = dist[x] + 1
                        queue.append(y)
            near = min((dist[r] for r in mine if dist[r] >= 0), default=99)
            if best is None or near < best[0]:
                best = (near, dist)
        near, dist = best
        if near > 6:
            return
        if "opportunist" in self.social:  # neighbors may stab while you're away: keep every border fully guarded
            for r in mine:
                foes = [self.seen[x] for x in self.edges(p, r) if self.enemy(p, x) and x not in threat_land]
                avail[r] = max(0, min(avail[r], self.troops[r] - max(foes, default=0)))
        total = sum(self.troops[r] for r in mine) or 1
        sent = 0
        for r in sorted(mine, key=lambda r: dist[r] if dist[r] >= 0 else 99):
            if len(moves) + len(supports) >= cap:
                break
            if avail[r] <= 0 or dist[r] <= 1:  # next to the home: the attack loop already commits these
                continue
            steps = [x for x in self.edges(p, r) if 0 <= dist[x] < dist[r]]
            mine_steps = [x for x in steps if self.owner[x] == p.pid]
            if mine_steps:
                moves.append((r, mine_steps[0], avail[r], False))
                sent += avail[r]
                avail[r] = 0
                continue
            open_steps = [x for x in steps if self.owner[x] not in p.allies and avail[r] > 1.2 * defense(x)]
            if open_steps:
                x = min(open_steps, key=defense)
                moves.append((r, x, avail[r], False))
                sent += avail[r]
                avail[r] = 0
        self.marching_next[p.pid] = sent / total

    def pooled(self, p: Player, t: int) -> bool:
        """A region of the runaway leader, which the coalition attacks together."""
        return self.owner[t] is not None and self.owner[t] == self.leader and p.pid in self.coalition

    def gang_up(self) -> None:
        """Scores are public (§15.4): when one player pulls clearly ahead, most of the others agree in chat to
        stop fighting each other and go after them."""
        self.leader, self.coalition = None, set()
        if "coalition" not in self.social:
            return
        ranked = sorted(self.players, key=lambda q: -self.score(q))
        top, second = self.score(ranked[0]), self.score(ranked[1])
        if top >= second + 20 and top >= 1.3 * second:
            self.leader = ranked[0].pid
            self.coalition = {q.pid for q in ranked[1:] if self.rng.random() < 0.75}

    # alliances (§15.4a)
    def diplomacy(self, turn: int) -> None:
        if self.mode != "campaign":
            return
        leader = max(self.players, key=lambda q: self.city_count(q.pid))
        for p in self.players:
            if p.strat.betray_leader:
                for a in list(p.allies):
                    if a == leader.pid and self.city_count(a) > len(self.city) * 0.35:
                        self.break_alliance(p, self.players[a], turn)
        if "stab" in self.social:  # break an alliance when what it opens up is worth more than the stake and Infamy
            for p in self.players:
                for a in list(p.allies):
                    q = self.players[a]
                    if self.is_threat(q.pid) and self.touching(p, q):  # an ally's science win is your loss
                        self.break_alliance(p, q, turn)
                        continue
                    gain, exposed = 0.0, 0
                    for r in self.owned(q.pid):
                        mine_next = [x for x in self.edges(p, r) if self.owner[x] == p.pid]
                        if not mine_next:
                            continue
                        exposed += self.troops[r]
                        if max(self.troops[x] for x in mine_next) >= 1.3 * BETRAYAL_FIRST * self.troops[r] + 1:
                            gain += 6 if r in self.city else 2
                            if r == q.home:
                                gain += 6
                    cost = 5 + INFAMY_TURNS * (INFAMY_MULT - 1) * exposed * 0.5
                    if gain > cost:
                        self.break_alliance(p, q, turn)
        for p in self.players:
            if not p.strat.allies or "Embassies" not in p.techs or turn < p.infamous_until:
                continue
            for q in self.players:
                if q.pid <= p.pid or q.pid in p.allies or not q.strat.allies or "Embassies" not in q.techs:
                    continue
                if turn < q.infamous_until or q.pid == leader.pid and self.city_count(q.pid) > len(self.city) * 0.35:
                    continue
                p.allies.add(q.pid)  # anywhere on the map, no touching needed
                q.allies.add(p.pid)
                for x in (p, q):  # stake of 5, or as much as the reserve holds
                    x.reserve -= min(5, x.reserve)

    def touching(self, p: Player, q: Player) -> bool:
        return any(self.owner[r] == p.pid and self.troops[r] > 0 and any(self.owner[s] == q.pid and self.troops[s] > 0 for s in self.edges(p, r))
                   for r in range(self.map.n))

    def break_alliance(self, p: Player, q: Player, turn: int) -> None:
        p.allies.discard(q.pid)
        q.allies.discard(p.pid)
        q.reserve += 10  # both stakes: q's back, p's forfeited
        p.infamous_until = turn + INFAMY_TURNS
        q.betrayed_by.add(p.pid)
        self.broke_on[(q.pid, p.pid)] = turn

    def betrayal_mult(self, victim: int, breaker: int, turn: int) -> float:
        """How strong the victim counts against the breaker this turn, attacking or defending (§15.4a)."""
        if self.broke_on.get((victim, breaker)) == turn:
            return BETRAYAL_FIRST
        if breaker in self.players[victim].betrayed_by and turn < self.players[breaker].infamous_until:
            return INFAMY_MULT
        return 1.0

    # orders
    def plan(self, p: Player, turn: int):
        mine = self.owned(p.pid)
        moves, bombs = [], []
        if not mine:  # out of the game (§15.4)
            self.supports[p.pid] = []
            return [], bombs
        seen = self.seen
        threat = {r: max([seen[s] for s in self.edges(p, r) if self.enemy(p, s)] or [0]) for r in mine}
        frontier = [r for r in mine if any(self.owner[s] != p.pid and self.owner[s] not in p.allies for s in self.edges(p, r))] or mine
        # builds
        if "Colonies" in p.techs and p.colonies < 3 and p.reserve >= COLONY_COST + 5:
            spots = [r for r in mine if r not in self.city and not any(s in self.city for s, water in self.map.adj[r] if not water)]
            if spots:
                r = min(spots, key=lambda r: threat[r])
                self.city.add(r)
                self.held_since[r] = turn
                p.colonies += 1
                p.reserve -= COLONY_COST
        if "Star Forts" in p.techs:  # a fort adds half the garrison, so only where that beats spending the troops
            for c in sorted((c for c in mine if c in self.city and not self.fort[c]), key=lambda c: -threat[c]):
                if p.reserve >= FORT_COST and self.troops[c] >= 2 * FORT_COST and threat[c] >= self.troops[c] / 2:
                    self.fort[c] = True
                    p.reserve -= FORT_COST
        # placement
        before = {r: self.troops[r] for r in mine}  # troops placed below hold this turn (§15.2)
        held_seats = [t for t in self.seats if self.owner[t] == p.pid]
        if p.reserve > 0 and held_seats:
            seat_part = p.reserve // 2
            self.troops[held_seats[0]] += seat_part
            p.reserve -= seat_part
        if p.reserve > 0:
            home_part = int(p.reserve * p.strat.home_bias) if self.owner[p.home] == p.pid else 0
            self.troops[p.home] += home_part
            rest = p.reserve - home_part
            if "orders" in self.social:  # a person places on a few regions, not a spread over every border
                frontier = sorted(frontier, key=lambda r: -(threat[r] + 1 + (2 if r in self.city else 0)))[:3]
            w = [threat[r] + 1 + (2 if r in self.city else 0) for r in frontier]
            tot = sum(w)
            given = 0
            for r, wi in zip(frontier, w):
                k = rest * wi // tot
                self.troops[r] += k
                given += k
            self.troops[frontier[0]] += rest - given
            p.reserve = 0
        # available troops per region
        avail = {r: max(0, self.troops[r] - math.ceil(p.strat.garrison * threat[r])) for r in mine}
        if not PLACED_MOVE:
            avail = {r: min(k, before.get(r, 0)) for r, k in avail.items()}
        for t in held_seats:
            avail[t] = 0  # hold the seat
        # who can reach a target: neighbors, two steps with Cavalry, the whole connected land with Post Roads
        def sources(t):
            near = [r for r in mine if t in self.edges(p, r)]
            if "Post Roads" in p.techs:
                comp, stack = set(near), list(near)
                while stack:
                    x = stack.pop()
                    for s in self.edges(p, x):
                        if self.owner[s] == p.pid and s not in comp:
                            comp.add(s)
                            stack.append(s)
                return list(comp)
            if "Cavalry" in p.techs:
                return list({*near, *(r for n in near for r in self.edges(p, n) if self.owner[r] == p.pid)})
            return near
        targets = {s for r in mine for s in self.edges(p, r) if self.owner[s] != p.pid and self.owner[s] not in p.allies}
        if p.pid in self.coalition:
            targets = {t for t in targets if self.owner[t] not in self.coalition}
        if p.strat.peace_until and (p.strat.peace_until == "never" or p.strat.peace_until not in p.techs):
            targets = {t for t in targets if self.owner[t] is None}
        def value(t):
            v = 3 if t in self.city else 1
            if t == self.players[self.owner[t]].home if self.owner[t] is not None else False:
                v += 3
            if self.owner[t] is None:
                v *= p.strat.neutral_bias
            o = self.owner[t]
            if o is not None and "opportunist" in self.social and self.marching[o] > 0.15 and not self.is_threat(o):
                v *= 1.5  # their army is away fighting the scientist
            if o is not None and "coalition" in self.social and self.grudge.get((p.pid, o), -1) >= turn:
                v *= 1.5  # pay back whoever attacked you
            if o is not None and o == self.leader and p.pid in self.coalition:
                v *= 2.0
            if self.hot(t, p):
                v += 50  # stop whoever holds a failed science home
            if o is not None and t == self.players[o].home:
                q = self.players[o]
                if q.sr_turn is not None:
                    v += 50  # stop a science victory
                elif self.banking(q):
                    v += q.insight / 15  # sack the Insight before it lands
            return v
        def defense(t):
            d = seen[t] * (1.5 if self.fort[t] else 1) * (HOLD_BONUS if self.owner[t] is not None else 1)
            if "read" in self.social and self.owner[t] is not None:
                d *= 1 - 0.8 * self.habit[self.owner[t]]  # people learn who empties their regions to attack
            if "opportunist" in self.social and self.owner[t] is not None:
                d *= 1 - self.marching[self.owner[t]]
            if self.owner[t] is not None:
                d *= self.betrayal_mult(self.owner[t], p.pid, turn)  # a player you betrayed holds harder
            return d
        def urgent(t):  # a science home to take before it wins, or (alert) one banking Insight to sack
            o = self.owner[t]
            if self.hot(t, p):
                return True
            if o is None or t != self.players[o].home:
                return False
            q = self.players[o]
            return q.sr_turn is not None or self.banking(q)
        ranked = sorted(targets, key=lambda t: (not urgent(t), -value(t) / (defense(t) + 1)))
        supports: list[tuple[int, int, int, int]] = []  # from, into, troops, army helped (by player)
        cap = 6 if "orders" in self.social else 10**9  # orders a person can give in 60 seconds
        for t in ranked:
            if len(moves) + len(supports) >= cap:
                break
            pooled = self.alert and urgent(t) or self.pooled(p, t)
            need = math.ceil((1.05 if pooled else p.strat.margin) * defense(t)) + 1
            src = sorted(sources(t), key=lambda r: -avail[r])
            if pooled:  # a coalition target: commit everything that can reach it (resolve pools it)
                need = sum(avail[r] for r in src)
            elif sum(avail[r] for r in src) < need:
                continue
            first = True
            for r in src:
                k = min(avail[r], need)
                if k:
                    # with support orders, only the biggest army moves; neighbors support it and keep their region
                    if "support" in self.social and not first and t in self.edges(p, r):
                        supports.append((r, t, k, p.pid))
                    else:
                        moves.append((r, t, k, False))
                    first = False
                    avail[r] -= k
                    need -= k
                if need <= 0:
                    break
        if "march" in self.social:
            self.march(p, mine, avail, moves, supports, cap, defense)
        if "support" in self.social:  # spare troops support the most endangered neighboring region
            for r in mine:
                if avail[r] <= 0 or len(moves) + len(supports) >= cap:
                    continue
                risky = [s for s in self.edges(p, r) if self.owner[s] == p.pid and threat[s] > self.troops[s] * 0.8]
                if risky:
                    s2 = max(risky, key=lambda s: threat[s] - self.troops[s])
                    supports.append((r, s2, avail[r], p.pid))
                    avail[r] = 0
        if "Cannon" in p.techs and p.strat.bombard:
            for r in mine:
                if avail[r] >= 6:
                    foes = [s for s in self.edges(p, r) if self.enemy(p, s) and self.troops[s] > 1]
                    if foes:
                        bombs.append((r, max(foes, key=lambda s: self.troops[s]), avail[r]))
                        avail[r] = 0
        self.supports[p.pid] = supports
        return moves, bombs

    def resolve(self, orders, turn: int) -> None:
        # bombard first (§15.4a): a third of the firing troops, half on a fort, never below 1
        for pid, (moves, bombs) in orders.items():
            for r, t, k in bombs:
                hit = k // 3 // (2 if self.fort[t] else 1)
                self.troops[t] = max(1, self.troops[t] - hit) if self.troops[t] > 0 else 0
        # city-states strike back (§15.4a): half their troops hit the attacker's weakest region next door
        grudges, self.cs_grudge = self.cs_grudge, {}
        for c, pid in grudges.items():
            if self.owner[c] is not None:
                continue
            near = [r for r, _ in self.map.adj[c] if self.owner[r] == pid]
            k = self.troops[c] // 2
            if near and k:
                t = min(near, key=lambda r: self.troops[r])
                lost = min(k, self.troops[t])
                self.troops[c] -= lost
                self.troops[t] -= lost
                if k > lost:
                    self.owner[t] = None
        attacks: dict[int, dict[int, list[tuple[int, int]]]] = defaultdict(lambda: defaultdict(list))
        for pid, (moves, bombs) in orders.items():  # learn habits from what the reveal shows
            had = sum(self.troops[r] for r in self.owned(pid))
            out = sum(k for r, t, k, res in moves if not res)
            if had:
                self.habit[pid] = 0.5 * self.habit[pid] + 0.5 * min(1.0, out / had)
        for pid, (moves, bombs) in orders.items():
            for r, t, k, from_reserve in moves:
                if not from_reserve:
                    k = min(k, self.troops[r])
                    self.troops[r] -= k
                attacks[t][pid].append((r, k))
        # supports (§15.3): cut if the supporting region is attacked by someone else
        attacked_by = defaultdict(set)
        for t, by in attacks.items():
            attacked_by[t] |= set(by)
        support_in = defaultdict(lambda: defaultdict(float))
        support_out = Counter()
        for pid, lst in self.supports.items():
            for r, t, k, helped in lst:
                support_out[r] += k
                if self.owner[r] == pid and not (attacked_by[r] - {pid}):
                    support_in[t][helped] += min(k, self.troops[r])
        for t, by in attacks.items():
            if self.owner[t] is not None:
                for pid in by:
                    if pid != self.owner[t]:
                        self.grudge[(self.owner[t], pid)] = turn + 4
        for t, by in attacks.items():
            holder = self.owner[t]
            mult = 1.5 if self.fort[t] else 1
            armies = {pid: sum(k for _, k in lst) for pid, lst in by.items()}
            strength = {pid: float(n) + support_in[t].get(pid, 0.0) for pid, n in armies.items()}
            # betrayed players count extra against their betrayer (Infamy)
            if holder is not None:
                for pid in strength:
                    strength[pid] *= self.betrayal_mult(pid, holder, turn)
            q = self.players[holder] if holder is not None else None
            if q is not None and (self.alert and (t == q.home and (q.sr_turn is not None or self.banking(q)) or t in self.seats)
                    or holder == self.leader and self.coalition):
                # alert players coordinate in chat: the biggest army attacks, the others support it (§15.3)
                foes = [pid for pid in armies if pid != holder and (holder != self.leader or pid in self.coalition)]
                if len(foes) > 1:
                    lead = max(foes, key=lambda pid: armies[pid])
                    for pid in foes:
                        if "ally_support" in self.social and pid not in self.players[lead].allies:
                            continue  # only allies may support each other's attacks
                        if pid != lead:
                            strength[lead] += strength.pop(pid)
                            for r, k in by[pid]:
                                if self.owner[r] == pid:
                                    self.troops[r] += k  # supporters stay where they are
                            armies.pop(pid)
                            by.pop(pid)
            if holder in armies:  # own troops arriving join the garrison
                self.troops[t] += armies.pop(holder)
                strength.pop(holder)
            supporting = min(self.troops[t], support_out[t])
            holding = self.troops[t] - supporting
            hold_strength = (holding * (HOLD_BONUS if holder is not None else 1) + supporting) * mult + (
                support_in[t].get(holder, 0.0) if holder is not None else 0.0)
            if holder is not None and strength:  # holding against a betrayer counts extra too
                hold_strength *= max(self.betrayal_mult(holder, pid, turn) for pid in strength)
            contenders = sorted([(s, pid) for pid, s in strength.items()] + [(hold_strength, -1)], reverse=True)
            top, second = contenders[0], (contenders[1] if len(contenders) > 1 else (0, None))
            if len(contenders) > 1 and contenders[0][0] == contenders[1][0]:
                for pid, lst in by.items():  # standoff: attackers go home
                    if pid != holder:
                        for r, k in lst:
                            if self.owner[r] == pid:
                                self.troops[r] += k
                continue
            if top[1] == -1:
                self.troops[t] = max(1, self.troops[t] - math.ceil(second[0] / mult)) if self.troops[t] else 0
                if holder is None and t in self.city and self.mode == "campaign" and second[1] is not None:
                    self.cs_grudge[t] = second[1]
            else:
                pid = top[1]
                n = armies[pid]
                self.troops[t] = max(1, n - math.ceil(second[0]))
                if holder is not None and t == self.players[holder].home:
                    q2 = self.players[holder]
                    q2.insight -= int(q2.insight * SACK_SHARE)  # sacked
                if holder is None and t in self.city and self.mode == "campaign" and CITY_STATE_WARY:
                    for c in self.city:  # the other city-states arm up
                        if self.owner[c] is None and c != t:
                            self.troops[c] = min(CITY_STATE[2], self.troops[c] + CITY_STATE_WARY)
                self.owner[t] = pid
                self.held_since[t] = turn

    def run(self) -> None:
        self._carry: dict[int, tuple[int, float] | None] = {p.pid: None for p in self.players}
        for turn in range(self.turns):
            for p in self.players:
                self.supply(p, turn)
            self.diplomacy(turn)
            self.gang_up()
            self.seen = self.troops[:]
            self.marching, self.marching_next = self.marching_next, defaultdict(float)
            self.supports: dict[int, list[tuple[int, int, int, int]]] = {}
            orders = {p.pid: self.plan(p, turn) for p in self.players}
            self.resolve(orders, turn)
            fall = turn % 2 == 1
            # science victory: at the end of the next Fall after researching it, holding the home city (§15.4a)
            for p in self.players:
                if p.sr_turn is not None and fall and turn > p.sr_turn:
                    if self.owner[p.home] == p.pid:
                        if self.city_count(p.pid) < SR_CITIES.get(len(self.players), 1):
                            continue  # short of a second city on Continents: wait for a later Fall
                        self.winner, self.win_type, self.end_turn = p.pid, "science", turn + 1
                        return
                    p.sr_turn = None  # lost the home city in time: the chance is gone
                    p.sr_failed = True
                    if SEAT_FALLS:
                        self.seats[p.home] = [self.owner[p.home], -1]  # counting starts at the next Fall
            if fall:
                for p in self.players:
                    if self.conquered(p):
                        self.winner, self.win_type, self.end_turn = p.pid, "conquest", turn + 1
                        return
            if fall and SEAT_FALLS:
                for t, st in self.seats.items():
                    o = self.owner[t]
                    if st[1] < 0:
                        st[1] = 0
                        continue
                    st[0], st[1] = (o, st[1] + 1) if o == st[0] and o is not None else (o, 1 if o is not None else 0)
                    if o is not None and st[1] >= SEAT_FALLS and self.city_count(o) >= SR_CITIES.get(len(self.players), 1):
                        self.winner, self.win_type, self.end_turn = o, "seat", turn + 1
                        return
            if fall:
                for c in self.city:
                    o = self.owner[c]
                    if o is None and self.mode == "campaign":  # city-states grow
                        self.troops[c] = min(CITY_STATE[2], self.troops[c] + CITY_STATE[1])
                    if o is not None:
                        years = (turn - self.held_since[c]) // 2
                        q = self.players[o]
                        pay = CITY_INCOME if self.mode == "live" else min(5, 2 + years)
                        if self.mode == "campaign" and CITY_PAYS == "choice" and self.wants_insight(q):
                            q.insight += pay  # the city's income taken as Insight (§15.4a)
                        else:
                            q.reserve += pay
                        if self.mode == "campaign" and isinstance(CITY_PAYS, int):
                            q.insight += CITY_PAYS
        # ties: cities, then correct answers (§15.4), then at random rather than by seat
        self.winner = max(self.players, key=lambda p: (self.score(p), self.city_count(p.pid), p.correct, self.rng.random())).pid

    def wants_insight(self, p: Player) -> bool:
        """Takes city income as Insight: science players still short of the Scientific Revolution, when home is safe."""
        if "Scientific Revolution" in p.techs or p.strat.insight < 0.6:
            return False
        threat = max([self.troops[s] for s in self.edges(p, p.home) if self.enemy(p, s)] or [0])
        return self.troops[p.home] >= threat

    def conquered(self, p: Player) -> bool:
        """The outright win: more than a share of the cities, and in Campaign some rivals' home cities."""
        if self.mode == "live":
            return self.city_count(p.pid) * 2 > len(self.city)
        share, homes = CONQUEST
        rivals = [q.home for q in self.players if q is not p]
        need = {"none": 0, "one": 1, "half": math.ceil(len(rivals) / 2), "most": len(rivals) // 2 + 1, "two": min(2, len(rivals)),
                "all": len(rivals)}[homes]
        return (self.city_count(p.pid) > share * len(self.city)
                and sum(self.owner[h] == p.pid for h in rivals) >= need)

    def score(self, p: Player) -> float:
        regions = self.owned(p.pid)
        cities = sum(1 for r in regions if r in self.city)
        s = 15 * cities + 5 * (len(regions) - cities)
        if self.mode == "campaign" and p.infamous_until > self.turns:
            s -= 10 * (p.infamous_until - self.turns)
        return s

# ───────────────────────── Reports ─────────────────────────

def tournament(mode: str, games: int, players: int = 5, seed: int = 7) -> None:
    rng = random.Random(seed)
    pool = STRATEGIES if mode == "campaign" else LIVE_STRATEGIES
    played, won = Counter(), Counter()
    kinds, ends = Counter(), []
    tech_wins = Counter()
    for _ in range(games):
        strats = [rng.choice(pool) for _ in range(players)]
        g = Game(mode, strats, ["average"] * players, rng)
        g.run()
        for s in strats:
            played[s.name] += 1
        w = g.players[g.winner]
        won[w.strat.name] += 1
        kinds[g.win_type] += 1
        ends.append(g.end_turn)
    fair = 1 / players
    print(f"{mode.capitalize()}: {games} games of {players} players, equal ability, random strategies\n")
    print(f"{'Strategy':<18}{'Win rate':>10}{'vs fair':>9}")
    for name in sorted(played, key=lambda n: -won[n] / played[n]):
        r = won[name] / played[name]
        print(f"{name:<18}{r:10.1%}{r / fair:8.2f}x")
    print("\nWins by type: " + ", ".join(f"{k} {v / games:.0%}" for k, v in kinds.most_common()))
    print(f"Average length: {sum(ends) / len(ends):.1f} of {CAMPAIGN_TURNS if mode == 'campaign' else 12} turns\n")


SOCIAL = {  # what real players do that the plain bots don't
    "plain bots": frozenset(),
    "+ support orders": frozenset({"support"}),
    "+ gang up, grudges": frozenset({"coalition"}),
    "+ 6 orders a turn": frozenset({"orders"}),
    "+ reading habits": frozenset({"read"}),
    "+ march on science": frozenset({"march"}),
    "+ betray for gain": frozenset({"stab"}),
    "+ march, with opportunists": frozenset({"march", "opportunist"}),
    "all seven": frozenset({"support", "coalition", "orders", "read", "march", "stab", "opportunist"}),
}


def social_report(mode: str, games: int, players: int = 5, seed: int = 7) -> None:
    """Strategy win rates as human behavior is added: results that only hold for plain bots are artifacts."""
    pool = STRATEGIES if mode == "campaign" else LIVE_STRATEGIES
    rates: dict[str, dict[str, float]] = {}
    for label, social in SOCIAL.items():
        rng = random.Random(seed)
        played, won = Counter(), Counter()
        for _ in range(games):
            strats = [rng.choice(pool) for _ in range(players)]
            g = Game(mode, strats, ["average"] * players, rng, social=social)
            g.run()
            for st in strats:
                played[st.name] += 1
            won[g.players[g.winner].strat.name] += 1
        rates[label] = {n: won[n] / played[n] * players for n in played}
    print(f"{mode.capitalize()}: win rate vs fair share (1.00 = fair), {games} games of {players}, equal ability\n")
    print(f"{'Strategy':<18}" + "".join(f"{lab:>19}" for lab in SOCIAL))
    for st in pool:
        print(f"{st.name:<18}" + "".join(f"{rates[lab].get(st.name, 0):18.2f}x" for lab in SOCIAL))
    print()


HUMAN = frozenset({"support", "coalition", "orders", "read", "march", "stab", "opportunist"})
TECH_TESTS = {  # tech chain to research first (every answer Insight until done), and play settings that use it
    "Embassies": (("Embassies",), {"allies": True}),
    "Navigation": (("Navigation",), {}),
    "Cavalry": (("Cavalry",), {}),
    "Printing Press": (("Printing Press",), {}),
    "Cannon": (("Cannon",), {"bombard": True}),
    "Star Forts": (("Cannon", "Star Forts"), {"bombard": True}),
    "Colonies": (("Navigation", "Colonies"), {}),
    "Post Roads": (("Cavalry", "Post Roads"), {}),
    "Press, then Cavalry": (("Printing Press", "Cavalry", "Post Roads"), {}),
}


def tech_report(games: int = 600, seed: int = 8) -> None:
    """What each tech is worth: a troops-only player against the same player who researches it first."""
    from dataclasses import replace
    base = Strategy("Troops only", 0.0, (), margin=1.3, garrison=0.6)
    def rate(st: Strategy) -> float:
        rng = random.Random(seed)
        w = 0
        for _ in range(games):
            g = Game("campaign", [st] + [rng.choice(STRATEGIES) for _ in range(4)], ["average"] * 5, rng, social=HUMAN)
            g.run()
            w += g.winner == 0
        return w / games * 5
    b = rate(base)
    print(f"Campaign: one player against 4 usual strategies, human behavior on, {games} games (1.00 = fair)\n")
    print(f"{'Troops only':<22}{b:6.2f}x")
    for name, (chain, kw) in TECH_TESTS.items():
        r = rate(replace(base, name=name, insight=1.0, techs=chain, **kw))
        print(f"{'+ ' + name:<22}{r:6.2f}x {r - b:+6.2f}")
    print()


def rush_report(games: int = 400, seed: int = 13) -> None:
    """Seat 0 plays a Printing Press rush against 4 bots with the usual strategies, all of average ability."""
    print("Campaign: one Printing Press rush against 4 usual strategies, 5 average players, human behavior on (fair 20%)")
    print("naive = opponents ignore banked Insight; alert = they go for the home of anyone saving for science\n")
    print(f"{'Strategy':<26}{'Start':<8}{'Opponents':<11}{'Wins':>7}{'science':>9}{'SR by':>7}{'stopped':>9}")
    for strat in PRESS_RUSHES:
        for remote in (False, True):
            for alert in (False, True):
                rng = random.Random(seed)
                wins, sci, sr_turns, stopped = 0, 0, [], 0
                for _ in range(games):
                    g = Game("campaign", [strat] + [rng.choice(STRATEGIES) for _ in range(4)], ["average"] * 5, rng,
                             remote_seat0=remote, social=HUMAN if alert else HUMAN - {"march"})
                    g.run()
                    me = g.players[0]
                    wins += g.winner == 0
                    sci += g.winner == 0 and g.win_type == "science"
                    if "Scientific Revolution" in me.techs:
                        sr_turns.append(g.end_turn if g.winner == 0 and g.win_type == "science" else me.sr_turn or g.end_turn)
                    stopped += me.sr_failed
                sr = f"{sum(sr_turns) / len(sr_turns):.0f}" if sr_turns else "never"
                print(f"{strat.name:<26}{'remote' if remote else 'random':<8}{'alert' if alert else 'naive':<11}"
                      f"{wins / games:7.1%}{sci / games:9.1%}{sr:>7}{stopped / games:9.1%}")
    print("\nscience = won by science; SR by = average turn of the science win or research; stopped = lost home in time")


def maps_report(games: int = 300, seed: int = 17) -> None:
    """How big a Campaign map has to be for science to be a real way to win, with human behavior on."""
    global CAMPAIGN_SCALE
    beeline = next(s for s in PRESS_RUSHES if s.name == "Science beeline")
    for players in (3, 5):
        base_r, base_c = LIVE_MAPS[players]
        print(f"Campaign, {players} average players, human behavior on (fair {1 / players:.0%})")
        print(f"{'Map':<16}{'Start gap':>10}{'Science':>9}{'Conquest':>10}{'Length':>8}"
              f"{'Beeline wins':>14}{'by science':>12}{'SR by':>7}")
        for scale in (1.0, 1.5, 2.0, 2.5):
            CAMPAIGN_SCALE = scale
            rng = random.Random(seed)
            kinds, ends, gaps = Counter(), [], []
            for _ in range(games):
                g = Game("campaign", [rng.choice(STRATEGIES) for _ in range(players)], ["average"] * players, rng,
                         social=HUMAN)
                g.run()
                kinds[g.win_type] += 1
                ends.append(g.end_turn)
                gaps.append(sum(g.map.remoteness(s) for s in g.map.starts) / players)
            rng = random.Random(seed)
            wins = sci = 0
            sr = []
            for _ in range(games):
                g = Game("campaign", [beeline] + [rng.choice(STRATEGIES) for _ in range(players - 1)],
                         ["average"] * players, rng, social=HUMAN)
                g.run()
                wins += g.winner == 0
                sci += g.winner == 0 and g.win_type == "science"
                if g.players[0].sr_turn is not None or (g.winner == 0 and g.win_type == "science"):
                    sr.append(g.end_turn if g.win_type == "science" and g.winner == 0 else g.players[0].sr_turn)
            label = f"{round(base_r * scale)} regions, {round(base_c * scale) | 1} cities"
            print(f"{label:<16}{sum(gaps) / games:10.1f}{kinds['science'] / games:9.0%}{kinds['conquest'] / games:10.0%}"
                  f"{sum(ends) / games:8.1f}{wins / games:14.0%}{sci / games:12.0%}"
                  f"{(f'{sum(sr) / len(sr):.0f}' if sr else 'never'):>7}")
        print()
    CAMPAIGN_SCALE = 1.5
    print(f"City-states {CITY_STATE[0]} troops, +{CITY_STATE[1]} each Fall, up to {CITY_STATE[2]}")
    print("Start gap = average moves from a start to the nearest other start. Science, Conquest = share of games won that way")
    print("Beeline = seat 0 puts every answer into Insight, Printing Press then the Scientific Revolution")


def ability_report(games: int = 400, seed: int = 11) -> None:
    rng = random.Random(seed)
    for mode in ("live", "campaign"):
        pool = STRATEGIES if mode == "campaign" else LIVE_STRATEGIES
        print(f"{mode.capitalize()}: one player of a different ability among 4 average players")
        for odd in ("strong", "weak"):
            wins = 0
            for _ in range(games):
                strats = [rng.choice(pool) for _ in range(5)]
                g = Game(mode, strats, [odd] + ["average"] * 4, rng, social=HUMAN)
                g.run()
                wins += g.winner == 0
            print(f"  {odd:<7} wins {wins / games:6.1%} (fair 20%)")
        print()


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 400
    if what in ("supply", "all"):
        report_supply()
        print()
    if what in ("live", "all"):
        tournament("live", n)
    if what in ("campaign", "all"):
        tournament("campaign", n)
    if what in ("social", "all"):
        social_report("live", n)
        social_report("campaign", n)
    if what in ("techs", "all"):
        tech_report(n)
    if what in ("maps", "all"):
        maps_report(n)
        print()
    if what in ("rush", "all"):
        rush_report(n)
        print()
    if what in ("ability", "all"):
        ability_report(n)
