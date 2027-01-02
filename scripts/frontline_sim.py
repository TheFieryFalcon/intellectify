#!/usr/bin/env python3
"""Simulate Frontline (docs/SPEC.md §15.2–§15.4b) with strategy bots, to find winning strategies.

Bots follow simple strategies on randomly generated maps shaped like the real ones (regions, cities,
some sea borders). The rules are the spec's: Supply, orders resolved at once, battles (strongest
wins, loses the next strongest's troops, ties bounce), city income, the outright win, players with no
regions out of the game, and for Campaign its larger maps, city-states, the tech tree, colonies, forts,
bombard, alliances, sacking and the science victory.

How a bot plays a turn (Game.plan): it keeps troops in its cities in step with what could reach them, sends
everyone else at whatever gains most for the troops and turns it takes, several targets at once, marches the rest
toward the next, and places its reserve beside a target still short of troops. Strategies differ in their techs,
Insight, caution, and alliances, not in how well they play.

Turns are worked out by the real rules: `check` compares every one with scripts/frontline_play.py.

Trust it for arithmetic: troops and Insight per turn, when techs and the Scientific Revolution can land,
what a tech returns, battle math, and exploits that need no talking. Don't trust it for social play: bots
don't negotiate or guess what a rival is planning, and the SOCIAL behaviors (ganging up, watching for science,
betrayal) are hand-written guesses that can swing a result alone. Also not modeled: gifts, and alliance terms
(length, stake, and Infamy are fixed, and alliances never expire). Win rates move about ±0.1x between seeds at
1000 games.

Usage:
    python3 scripts/frontline_sim.py              # everything, 400 games each
    python3 scripts/frontline_sim.py supply       # live Supply: troops per phase by ability and tier plan
    python3 scripts/frontline_sim.py live 1000    # live Frontline strategy win rates
    python3 scripts/frontline_sim.py campaign 1000
    python3 scripts/frontline_sim.py social 400   # win rates as ganging up, watching for science, and betrayal are added
    python3 scripts/frontline_sim.py check 60     # whether turns still match the real rules
    python3 scripts/frontline_sim.py techs 600    # what each Campaign tech is worth to a troops-only player
    python3 scripts/frontline_sim.py rush 400     # the Printing Press rush against the usual strategies
    python3 scripts/frontline_sim.py ability      # one strong or weak player among average ones
    python3 scripts/frontline_sim.py maps 300     # Campaign map size against how often science can win
"""

from __future__ import annotations

import heapq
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
SR_COST = {3: 260, 4: 260, 5: 360, 6: 360, 7: 360}  # Scientific Revolution, on generated maps (§15.4a)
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
SEAT_FALLS = 2        # 0: one science chance. N: once a chance fails, whoever holds that home city through N Falls in a row wins
SACK_SHARE = 0.5      # Campaign: share of unspent Insight lost when your home city is taken
CAMPAIGN_PAY = {1: 3, 2: 9, 3: 18, 4: 30}
CAMPAIGN_QUESTIONS = 1  # a turn (§15.4a)
# Real students don't miss at random: Campaign bots drop to a tier they're sure of when a miss would hurt (careful_tier),
# and an answer's luck is rolled twice for half the pay each, so the average is the same but a blank turn is rarer.
HALVES = True         # False: one roll for all of it
CAREFUL = True
# How the bots weigh things up
TROOP = 0.35          # points a troop is worth to them: about what taking a city costs
LATER = 0.8           # what a target a turn further off is worth, next to one in reach
GUARD = 0.9           # share of the worst attack a city keeps troops for, times the strategy's garrison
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
    _hops: dict = field(default_factory=dict, repr=False)

    def hops(self, a: int, sea: bool = True) -> list[int]:
        """Steps from a region to every other, or -1 where there's no way, without the sea crossings if asked."""
        if (a, sea) not in self._hops:
            dist = [-1] * self.n
            dist[a], queue = 0, [a]
            for x in queue:
                for y, water in self.adj[x]:
                    if dist[y] < 0 and (sea or not water):
                        dist[y] = dist[x] + 1
                        queue.append(y)
            self._hops[a, sea] = dist
        return self._hops[a, sea]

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
    Strategy("Expander", 0.4, ("Navigation", "Colonies", "Cannon", "Embassies", "Cavalry"), margin=1.4, garrison=0.8,
             neutral_bias=1.8, allies=True),
    Strategy("Balanced", 0.35, ("Printing Press", "Cavalry", "Cannon", "Star Forts", "Post Roads"), margin=1.5, garrison=1.0, bombard=True),
    Strategy("Diplomat", 0.35, ("Embassies", "Printing Press", "Cannon", "Navigation", "Colonies"), margin=1.5, garrison=0.8,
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
        self.alert = alert or "watch" in social
        self.grudge: dict[tuple[int, int], int] = {}   # (victim, attacker) -> turn the grudge lasts until
        self.coalition: set[int] = set()               # players ganging up on the leader this turn
        self.leader: int | None = None
        self.broke_on: dict[tuple[int, int], int] = {}  # (victim, breaker) -> turn of the break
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

    # orders: what a player who means to win does with a turn
    def look(self) -> None:
        """What everyone can see before giving orders: troops, and what each player could send where."""
        self.seen = self.troops[:]
        self.reach: list[dict[int, set[int]]] = []  # by player: from each of their regions, everywhere its troops can go
        self.power = [[0] * self.map.n for _ in self.players]  # by player: the most they could bring into each region
        for p in self.players:
            mine = self.owned(p.pid)
            edges = {r: self.edges(p, r) for r in mine}
            out = {}
            for r in mine:
                via, last = {r}, [r]
                for _ in range(99 if "Post Roads" in p.techs else 1 if "Cavalry" in p.techs else 0):
                    last = [y for y in {y for x in last for y in edges[x]} if self.owner[y] == p.pid and y not in via]
                    if not last:
                        break
                    via.update(last)
                out[r] = {y for x in via for y in edges[x]} - {r}
                if self.seen[r]:
                    for y in out[r]:
                        self.power[p.pid][y] += self.seen[r]
            self.reach.append(out)
        self.points = [self.score(p) for p in self.players]

    def danger(self, p: Player, r: int) -> int:
        """The most one rival could send into a region next turn, as the map's threat numbers show it."""
        return max((self.power[q.pid][r] for q in self.players if q is not p and q.pid not in p.allies), default=0)

    def years_left(self, turn: int) -> int:
        return max(0, (self.turns - turn) // 2)

    def worth(self, p: Player, t: int, turn: int) -> float:
        """What holding a region is worth, in points at the end. Troops a city will pay count as TROOP points each."""
        o = self.owner[t]
        if t in self.city:
            years = self.years_left(turn)
            v = 15 + TROOP * (sum(min(5, 2 + y) for y in range(years)) if self.mode == "campaign" else CITY_INCOME * years)
        else:
            v = 5.0
        if o is None:
            return v * p.strat.neutral_bias
        q, mine = self.players[o], self.points[p.pid]
        v *= 1.2 + min(1.0, max(0.0, self.points[o] / max(mine, 15) - 1))  # it also sets back whoever is ahead
        if o == self.leader and p.pid in self.coalition or self.grudge.get((p.pid, o), -1) >= turn:
            v *= 1.5
        if t == q.home:
            v += 5 + q.insight * SACK_SHARE * TROOP
            if q.sr_turn is not None:
                v += 100  # they win at the next Fall otherwise
            elif self.banking(q):
                v += 40
        if self.hot(t, p):
            v += 100
        return v

    def urgent(self, p: Player, t: int) -> bool:
        """A home city everyone has to take: its owner is about to win by science, or someone holds a fallen one."""
        o = self.owner[t]
        return o is not None and o != p.pid and (self.hot(t, p) or t == self.players[o].home and self.is_threat(o))

    def expected(self, p: Player, t: int, turn: int) -> float:
        """How strongly a region is likely to be held once orders are revealed."""
        o = self.owner[t]
        if o is None:
            return self.seen[t]
        q = self.players[o]
        near = sum(self.seen[x] for x in self.edges(q, t) if self.owner[x] == o)
        d = self.seen[t] * (1.5 if self.fort[t] else 1) + (0.5 if t in self.city else 0.1) * q.reserve + 0.25 * near
        return d * self.betrayal_mult(o, p.pid, turn)

    def plan(self, p: Player, turn: int) -> list[tuple]:
        """Orders, as (kind, ...): colony r, fort r, place r n, move r t n, support r t n who, bomb r t n.
        Cities are guarded against what could reach them, then whatever pays best for its troops is attacked, and
        everyone left over gathers for the next big target instead of standing still."""
        mine = self.owned(p.pid)
        if not mine:  # out of the game (§15.4)
            return []
        st, seen, own = p.strat, self.seen, set(mine)
        reach, reserve = self.reach[p.pid], p.reserve
        danger = {r: self.danger(p, r) for r in mine}
        want = self.guards(p, mine, danger, turn)
        orders = self.builds(p, mine, danger, turn)
        reserve -= sum(COLONY_COST if o[0] == "colony" else FORT_COST for o in orders)
        # the reserve saves cities first, the best ones that can be saved
        place = Counter()
        allowed = self.can_place(p, mine)
        if st.home_bias and p.home in allowed:
            k = min(int(reserve * st.home_bias), max(0, want[p.home] - seen[p.home]))
            place[p.home] += k
            reserve -= k
        for c in sorted((c for c in mine if c in self.city and want[c] > seen[c]), key=lambda c: -self.worth(p, c, turn)):
            short = want[c] - seen[c] - place[c]
            if short > 0 and c in allowed and seen[c] + place[c] + reserve >= 0.6 * want[c]:
                k = min(short, reserve)
                place[c] += k
                reserve -= k
        # everyone else gets a job: the target that gains most for the troops and turns it takes, then the next
        avail = {r: max(0, seen[r] - want[r]) for r in mine}
        sea = "Navigation" in p.techs
        left = self.turns - turn  # turns to play, this one included
        price = TROOP * min(1.0, (left - 1) / 10) + 0.02  # troops are worth nothing once the game ends
        jobs = []
        for t in range(self.map.n):
            if t in own or not self.may_attack(p, t):
                continue
            far = self.map.hops(t, sea)
            o, e, urgent, others = self.owner[t], self.expected(p, t, turn), self.urgent(p, t), self.danger(p, t)
            need = math.floor(e) + 1 if o is None else math.ceil((1.05 if urgent else st.margin) * e) + 1
            if o is None and others and t in self.city:
                need += 1 + others // 10  # a rival may want it too
            keep = 0  # enough to hold on to it afterwards, if there is enough
            if t in self.city and left > 1 and not urgent:
                keep = int(GUARD * st.garrison * others)
            v = self.worth(p, t, turn) * (0.7 if others > 2 * e + 10 and left > 1 else 1) - price * min(e, need)
            if v > 0:
                jobs.append((t, far, v, need, keep, urgent))
        waiting = []  # jobs that need more troops than there are
        def rate(job):
            """How good a job is now, and who would do it."""
            t, far, v, need, keep, urgent = job
            crew, got, d = [], 0, 0
            for r in sorted((r for r in mine if avail[r] and 0 < self.steps(p, r, t, far) < left + 1), key=lambda r: (self.steps(p, r, t, far), -avail[r], r)):
                crew.append(r)
                got += avail[r]
                d = self.steps(p, r, t, far)
                if got >= need:
                    break
            if urgent and crew and got < need:  # the table can do it together
                table = sum(self.power[q.pid][t] for q in self.players if q is not p and self.owner[t] not in (q.pid, *q.allies))
                if got + 0.6 * table >= need:
                    return v / (need + 2) * LATER ** (d - 1), crew, d
            return (v / (need + 2) * LATER ** (d - 1), crew, d) if crew and got >= need else (0.0, [], 0)
        queue = []
        for i, job in enumerate(jobs):
            x, crew, _ = rate(job)
            if x:
                queue.append((-x * (100 if job[5] else 1), i))
            else:
                waiting.append(i)
        heapq.heapify(queue)
        while queue and any(avail.values()):
            x, i = heapq.heappop(queue)
            t, far, v, need, keep, urgent = job = jobs[i]
            now, crew, d = rate(job)
            now *= 100 if urgent else 1
            if not now:
                waiting.append(i)
                continue
            if queue and now < -queue[0][0] - 1e-9:  # others got its troops, and something else is better now
                heapq.heappush(queue, (-now, i))
                continue
            near = [r for r in crew if t in reach[r]]
            if d > 1 and len(near) < len(crew):  # not there yet: march, and hold whoever is already next door
                for r in crew:
                    k = min(avail[r], need)
                    need -= k
                    avail[r] -= k
                    if r not in near:
                        self.step(p, r, t, far, k, orders)
                continue
            if urgent:
                need = sum(avail[r] for r in crew)
            elif keep:
                crew = crew + [r for r in mine if avail[r] and r not in crew and t in reach[r]]
                need = min(sum(avail[r] for r in crew), need + keep)
            first = True
            for r in crew:
                k = min(avail[r], need)
                if not k:
                    break
                # the biggest army goes in, and neighbors with a border to watch back it from where they are
                orders.append(("support", r, t, k, p.pid) if not first and danger[r] and t in self.edges(p, r) else ("move", r, t, k))
                first = False
                avail[r] -= k
                need -= k
        # the rest of the reserve goes beside the best target still short of troops, and idle troops head there too
        best = (0.0, None, None)
        for i in waiting:
            t, far, v, need, *_ = jobs[i]
            near = [r for r in allowed if far[r] > 0]
            if not near:
                continue
            spot = min(near, key=lambda r: (far[r], -seen[r], r))
            wait = max(far[spot], (need - seen[spot] - reserve) / 12)
            if wait < left - 1 and v * LATER ** wait > best[0]:
                best = (v * LATER ** wait, spot, t)
        spot = best[1] if best[1] is not None else max(allowed, key=lambda r: (danger[r] - seen[r], r), default=None)
        if spot is not None and reserve:
            place[spot] += reserve
        if best[2] is not None:
            far = self.map.hops(best[2], sea)
            for r in mine:
                if avail[r] and far[r] > 1 and self.step(p, r, best[2], far, avail[r], orders):
                    avail[r] = 0
        orders += self.standing(p, mine, danger, place, orders, turn)
        orders += [("place", r, k) for r, k in place.items() if k]
        whole = Counter()  # several jobs for one region's troops, the same way, are one order
        for o in orders:
            if o[0] in ("move", "support", "place"):
                whole[(*o[:2], o[2], *o[4:]) if o[0] != "place" else o[:2]] += o[3] if o[0] != "place" else o[2]
        orders = [o for o in orders if o[0] not in ("move", "support", "place")] + [
            (*key, k) if key[0] == "place" else (*key[:3], k, *key[3:]) for key, k in whole.items()]
        if self.mode == "live":  # as many as a person can give in 60 seconds, the attacks first
            first = [o for o in orders if o[0] != "move" or o[2] not in own]
            orders = sorted(orders, key=lambda o: (o[0] != "place", o not in first, o[0] == "support"))[:6]
        return orders

    def guards(self, p: Player, mine: list[int], danger: dict[int, int], turn: int) -> dict[int, int]:
        """Troops each region should keep: cities in step with what could hit them, land just enough to cost the taker."""
        st, seen = p.strat, self.seen
        want = {}
        for r in mine:
            if r in self.city:
                k = GUARD * st.garrison
                if r == p.home and (p.sr_turn is not None or p.insight >= 40):
                    k *= 1.5
                coming = max((sum(seen[x] for x in range(self.map.n) if self.owner[x] == q.pid and 0 < self.map.hops(r)[x] <= 2)
                              for q in self.players if q is not p and q.pid not in p.allies), default=0) if turn < self.turns - 1 else 0
                want[r] = math.ceil(k * max(danger[r], coming // 2) / (1.5 if self.fort[r] else 1)) + 1
            else:
                want[r] = 1 if danger[r] else 0
        return want

    def builds(self, p: Player, mine: list[int], danger: dict[int, int], turn: int) -> list[tuple]:
        orders, reserve = [], p.reserve
        if "Colonies" in p.techs:
            while p.colonies + sum(o[0] == "colony" for o in orders) < 3 and reserve >= COLONY_COST and self.years_left(turn) >= 1:
                built = self.city | {o[1] for o in orders}
                spots = [r for r in mine if r not in built and not any(s in built for s, water in self.map.adj[r] if not water)]
                if not spots:
                    break
                r = min(spots, key=lambda r: self.colony_site(p, r, danger))
                orders.append(("colony", r))
                reserve -= COLONY_COST
        if "Star Forts" in p.techs:  # a fort adds half the garrison, so only where that beats spending the troops
            for c in sorted((c for c in mine if c in self.city and not self.fort[c]), key=lambda c: -danger[c]):
                if reserve >= FORT_COST and self.seen[c] >= 2 * FORT_COST and danger[c] >= self.seen[c] / 2:
                    orders.append(("fort", c))
                    reserve -= FORT_COST
        return orders

    def standing(self, p: Player, mine: list[int], danger: dict[int, int], place: Counter, given: list[tuple], turn: int) -> list[tuple]:
        """Troops staying put bombard, or back whichever neighbor needs it most. Both are free."""
        seen, own, orders = self.seen, set(mine), []
        for r in mine:
            k = seen[r] - sum(o[3] for o in given if o[0] in ("move", "support") and o[1] == r)
            if k <= 0:
                continue
            edges = self.edges(p, r)
            if "Cannon" in p.techs and k >= 6:
                foes = [t for t in edges if t not in own and self.may_attack(p, t) and seen[t] > 1]
                if foes:
                    t = max(foes, key=lambda t: (self.owner[t] is not None, min(seen[t] - 1, k // 3)))
                    orders.append(("bomb", r, t, k))
                    continue
            weak = [x for x in edges if x in own and danger[x] > seen[x] + place[x]]
            if weak:
                orders.append(("support", r, max(weak, key=lambda x: (self.worth(p, x, turn), danger[x])), k, p.pid))
        return orders

    def colony_site(self, p: Player, r: int, danger: dict[int, int]) -> float:
        """Lowest is best: somewhere safe."""
        return danger[r]

    def can_place(self, p: Player, mine: list[int]) -> set[int]:
        return set(mine)

    def may_attack(self, p: Player, t: int) -> bool:
        o = self.owner[t]
        if o is None:
            return True
        if o in p.allies or p.pid in self.coalition and o in self.coalition:
            return False
        until = p.strat.peace_until
        return self.urgent(p, t) or not until or until != "never" and until in p.techs

    def steps(self, p: Player, r: int, t: int, far: list[int]) -> int:
        """Turns for an army to get from r into t: one if it can go now."""
        return 1 if t in self.reach[p.pid][r] else max(2, far[r]) if far[r] > 0 else -1

    def step(self, p: Player, r: int, t: int, far: list[int], k: int, orders: list[tuple]) -> bool:
        """Send k troops from r a turn closer to t, through the player's own land or whatever they can take on the way."""
        on = [x for x in self.reach[p.pid][r] if 0 <= far[x] < far[r]]
        own = [x for x in on if self.owner[x] == p.pid]
        if own:
            orders.append(("move", r, min(own, key=lambda x: (far[x], -self.seen[x], x)), k))
            return True
        weak = [x for x in on if self.may_attack(p, x) and k > p.strat.margin * self.expected(p, x, 0) + 1]
        if weak:
            orders.append(("move", r, min(weak, key=lambda x: (far[x], self.seen[x], x)), k))
            return True
        return False

    def team_up(self, orders: dict[int, list[tuple]]) -> None:
        """Players going for the same science home agree in chat: the biggest army attacks, and the rest support it."""
        into = defaultdict(lambda: defaultdict(list))
        for pid, lst in orders.items():
            for i, o in enumerate(lst):
                if o[0] == "move" and self.owner[o[2]] != pid and (self.urgent(self.players[pid], o[2])
                                                                     or self.owner[o[2]] is not None and self.owner[o[2]] == self.leader and pid in self.coalition):
                    into[o[2]][pid].append(i)
        for t, by in into.items():
            if len(by) < 2:
                continue
            lead = max(by, key=lambda pid: (sum(orders[pid][i][3] for i in by[pid]), -pid))
            for pid, at in by.items():
                for i in at if pid != lead else ():
                    _, r, _, k = orders[pid][i]
                    if t in self.edges(self.players[pid], r):
                        orders[pid][i] = ("support", r, t, k, lead)

    def resolve(self, orders: dict[int, list[tuple]], turn: int) -> None:
        """One turn by the real rules (§15.3, §15.4a). `check` compares it with scripts/frontline_play.py."""
        P, owner, troops = self.players, self.owner, self.troops
        each = lambda *kinds: [(pid, o) for pid, lst in orders.items() for o in lst if o[0] in kinds]
        for pid, o in each("fort", "colony"):
            if o[0] == "fort":
                self.fort[o[1]] = True
                P[pid].reserve -= FORT_COST
            else:
                self.city.add(o[1])
                self.held_since[o[1]] = turn
                P[pid].colonies += 1
                P[pid].reserve -= COLONY_COST
        for pid, o in each("place"):
            troops[o[1]] += o[2]
            P[pid].reserve -= o[2]
        # city-states strike back: half their troops hit the attacker's weakest region next door
        grudges, self.cs_grudge = self.cs_grudge, {}
        for c, pid in sorted(grudges.items()):
            near = [r for r, water in self.map.adj[c] if owner[r] == pid and not water]
            k = troops[c] // 2
            if owner[c] is not None or not near or not k:
                continue
            t = min(near, key=lambda r: (troops[r], r))
            lost = min(k, troops[t])
            troops[c] -= lost
            troops[t] -= lost
            if k > lost:
                owner[t] = None
        hits = Counter()
        for pid, (_, r, t, k) in each("bomb"):
            hits[t] += min(k, troops[r]) // 3 // (2 if self.fort[t] else 1)
        for t, h in hits.items():
            if troops[t]:
                troops[t] = max(1, troops[t] - h)
        # moves leave, and armies swapping regions meet on the border
        arrive: dict[int, dict[int, list[list[int]]]] = {}
        for pid, (_, r, t, k) in each("move"):
            k = min(k, troops[r])
            troops[r] -= k
            arrive.setdefault(t, {}).setdefault(pid, []).append([r, k])
        for a in list(arrive):
            for pa, la in list(arrive[a].items()):
                for b in {r for r, _ in la}:
                    for pb, lb in list(arrive.get(b, {}).items()):
                        ab, ba = [x for x in la if x[0] == b], [x for x in lb if x[0] == a]
                        na, nb = sum(x[1] for x in ab), sum(x[1] for x in ba)
                        if pa == pb or not na or not nb:
                            continue
                        if na == nb:
                            troops[b] += na
                            troops[a] += nb
                            losers = ab + ba
                        else:
                            winners, losers = (ab, ba) if na > nb else (ba, ab)
                            cut = min(na, nb)
                            for x in winners:
                                take = min(x[1], cut)
                                x[1] -= take
                                cut -= take
                        for x in losers:
                            x[1] = 0
        # supports: cut if someone else attacks the region they come from
        attacked = {t: {pid for pid, lst in by.items() if any(x[1] for x in lst)} for t, by in arrive.items()}
        backing, sup = troops[:], defaultdict(Counter)
        for pid, (_, r, t, k, who) in each("support"):
            if owner[r] != pid or attacked.get(r, set()) - {pid}:
                continue
            k = min(k, backing[r])
            backing[r] -= k
            sup[t][who] += k
        # battles, all at once: troops sent back and city-states arming up wait for the rest
        back, fallen = [], 0
        for t, by in arrive.items():
            holder = owner[t]
            if holder in by:
                troops[t] += sum(x[1] for x in by.pop(holder))
            by = {pid: lst for pid, lst in by.items() if sum(x[1] for x in lst)}
            if not by:
                continue
            fort = 1.5 if self.fort[t] else 1
            armies = {pid: sum(x[1] for x in lst) for pid, lst in by.items()}
            strength = {pid: (k + sup[t][pid]) * (self.betrayal_mult(pid, holder, turn) if holder is not None else 1) for pid, k in armies.items()}
            hold = troops[t] * fort
            if holder is not None:
                hold = (hold + sup[t][holder]) * max(self.betrayal_mult(holder, pid, turn) for pid in armies)
                for pid in by:
                    self.grudge[(holder, pid)] = turn + 4
            ranked = sorted([(hold, 1, -1)] + [(s, 0, pid) for pid, s in strength.items()], reverse=True)
            (s1, _, win), (s2, _, _) = ranked[0], ranked[1]
            if s1 == s2:
                back += [(pid, r, k) for pid, lst in by.items() for r, k in lst if k]
            elif win == -1:
                troops[t] = max(1 if troops[t] else 0, troops[t] - math.ceil(s2 / fort))
                if holder is None and t in self.city and troops[t] and self.mode == "campaign":
                    self.cs_grudge[t] = max(strength, key=lambda pid: (strength[pid], -pid))
            else:
                troops[t] = max(1, armies[win] - math.ceil(s2))
                if holder is not None and t == P[holder].home:
                    P[holder].insight -= int(P[holder].insight * SACK_SHARE)
                owner[t] = win
                self.held_since[t] = turn
                fallen += holder is None and t in self.city
        for pid, r, k in back:  # home again, or to the reserve if the region they left has fallen
            if owner[r] == pid:
                troops[r] += k
            else:
                P[pid].reserve += k
        if fallen and self.mode == "campaign":
            for c in self.city:
                if owner[c] is None:
                    troops[c] = min(CITY_STATE[2], troops[c] + CITY_STATE_WARY * fallen)

    def run(self) -> None:
        self._carry: dict[int, tuple[int, float] | None] = {p.pid: None for p in self.players}
        for turn in range(self.turns):
            for p in self.players:
                self.supply(p, turn)
            self.diplomacy(turn)
            self.gang_up()
            self.look()
            orders = {p.pid: self.plan(p, turn) for p in self.players}
            self.team_up(orders)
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


SOCIAL = {  # what real players do together that bots playing for themselves don't
    "plain bots": frozenset(),
    "+ gang up, grudges": frozenset({"coalition"}),
    "+ watch for science": frozenset({"watch"}),
    "+ betray for gain": frozenset({"stab"}),
    "all three": frozenset({"coalition", "watch", "stab"}),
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


HUMAN = SOCIAL["all three"]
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
                             remote_seat0=remote, social=HUMAN if alert else HUMAN - {"watch"})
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


def check(games: int, seed: int = 3) -> None:
    """Play bot games, and work out every turn again with the prototype's rules (frontline_play.py): owners, troops,
    reserves, and Insight all have to match."""
    import frontline_play as F
    turns = Counter()
    for n in range(games):
        rng = random.Random(f"{seed}-{n}")
        players = rng.randint(3, 7)
        g = Game("campaign", [rng.choice(STRATEGIES) for _ in range(players)], ["average"] * players, rng, social=HUMAN)
        real = g.resolve

        def both(orders, turn):
            kept = {pid: list(lst) for pid, lst in orders.items()}
            if n % 2:  # every other game adds wild orders, to reach what bots avoid
                for pid, lst in kept.items():
                    for r in g.owned(pid):
                        if r in g.city and not g.fort[r] and rng.random() < 0.1 and not any(o[0] in ("fort", "colony", "place") for o in lst) and g.players[pid].reserve >= FORT_COST:
                            lst.append(("fort", r))
                        k = g.seen[r] - sum(o[3] for o in lst if o[0] in ("move", "support", "bomb") and o[1] == r)
                        t = rng.choice(g.edges(g.players[pid], r))
                        if k > 0 and g.owner[t] not in g.players[pid].allies:
                            lst.append(rng.choice([("move", r, t, k), ("support", r, t, k, rng.choice([pid, rng.randrange(players)])), ("bomb", r, t, k)]))
            name = lambda r: f"{r:03}"
            d = {"turn": turn, "turns": g.turns, "seed": 0, "over": False, "log": [], "alliances": [], "proposals": [], "used": [],
                 "map": {"near": {name(r): [name(x) for x, w in g.map.adj[r] if not w] for r in range(g.map.n)},
                         "sea": {name(r): [name(x) for x, w in g.map.adj[r] if w] for r in range(g.map.n)}, "cities": [name(c) for c in sorted(g.city)]},
                 "owner": {name(r): o for r, o in enumerate(g.owner)}, "troops": {name(r): k for r, k in enumerate(g.troops)},
                 "fort": [name(r) for r in range(g.map.n) if g.fort[r]], "held_since": {name(r): k for r, k in enumerate(g.held_since)},
                 "strike": {name(c): pid for c, pid in g.cs_grudge.items()},
                 "infamy": [{"breaker": p.pid, "victim": v.pid, "turn": g.broke_on.get((v.pid, p.pid), -1), "until": p.infamous_until}
                            for v in g.players for p in g.players if p.pid in v.betrayed_by],
                 "players": [{"name": str(p.pid), "letter": "ABCDEFG"[p.pid], "home": name(p.home), "reserve": p.reserve, "insight": p.insight,
                              "techs": sorted(p.techs), "colonies": p.colonies, "correct": 0, "sr_turn": None, "out": None, "alert": 0} for p in g.players],
                 "pending": {str(pid): {"supply_done": 1, "orders": [[o[0], *(name(x) if i in (1, 2) and (i == 1 or o[0] in ("move", "support", "bomb")) else x
                             for i, x in enumerate(o) if i)] for o in lst]} for pid, lst in kept.items()}}
            fall = turn % 2  # Fall's income and wins are worked out elsewhere here, so leave them out there
            d["turn"] = turn - fall
            for x in d["infamy"]:
                x["turn"], x["until"] = x["turn"] - fall, x["until"] - fall
            F.resolve(d)
            real(kept, turn)
            ours = (g.owner, g.troops, [p.reserve for p in g.players], [p.insight for p in g.players], g.cs_grudge)
            theirs = ([d["owner"][name(r)] for r in range(g.map.n)], [d["troops"][name(r)] for r in range(g.map.n)], [p["reserve"] for p in d["players"]],
                      [p["insight"] for p in d["players"]], {int(c): pid for c, pid in d["strike"].items()})
            for what, a, b in zip(("owners", "troops", "reserves", "Insight", "strikes"), ours, theirs):
                if a != b:
                    sys.exit(f"Game {n}, turn {turn}: {what} differ from the prototype\n  here  {a}\n  there {b}\n  orders {kept}")
            turns["all"] += 1

        g.resolve = both
        g.run()
    print(f"{turns['all']} turns of {games} games match the prototype's rules")


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 400
    if what == "check":
        check(n)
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
