#!/usr/bin/env python3
"""Frontline Campaign playtest: a bare-bones pass-and-play CLI (docs/SPEC.md §15.2–§15.4a).

One terminal, players take turns at it. Talk in person (or in any chat) between turns; that's the game.
Each turn a player answers a real question from content/questions (Tiers 1–4, self-marked: you see
the answer and say whether you got it), then gives secret orders. When everyone has played, the turn
resolves and the results are shown to all. The game is saved to a JSON file after every action, so it can
stop and resume, or be passed around as a file for remote play (honor system: the file holds secret orders).

Usage:
    python3 scripts/frontline_play.py new Ann Ben Cy [--seed 1] [--turns 35] [--file frontline.json]
    python3 scripts/frontline_play.py play [--file frontline.json] [--as Ann]

Maps are random square grids, or one of the game's own with --map strait (content/change-of-state/maps/).

Not here: live Frontline's timers, skip votes and notifications. Rules follow the spec at the time of writing; see RULES below for the numbers.
"""

from __future__ import annotations

import argparse
import glob
import json
import math
import os
import random
import re
import string
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ───────────────────────── Rules (§15.4a) ─────────────────────────

PAY = {1: 3, 2: 9, 3: 18, 4: 30}          # troops or Insight per correct answer
QUESTIONS_PER_TURN = 1
ROLL_MAX = 100  # a roll for who picks first is 1 to this
POINTS = (15, 5, 10)  # at the end: each city, each other region, and the cost of each turn of Infamy left
TECHS = {  # name: (Insight, needs, what it does)
    "Embassies": (5, None, "make alliances with players who also have Embassies"),
    "Navigation": (20, None, "cross seas (~): regions on either side of a sea cell border each other"),
    "Cavalry": (25, None, "move up to two regions a turn (the first step through your own land)"),
    "Printing Press": (40, None, "answers taken as troops also pay half their value in Insight, rounded down"),
    "Cannon": (40, None, "bombard: troops destroy a third of their number next door; never take or empty a region"),
    "Star Forts": (20, "Cannon", "build a fort in a city for 10 troops: holding troops count 1.5x, bombard does half"),
    "Colonies": (20, "Navigation", "found a city for 10 troops in a region not bordering a city, at most 3"),
    "Post Roads": (20, "Cavalry", "move any distance through your own land, then one region beyond"),
    "Scientific Revolution": (260, "Printing Press", "win at the end of the next Fall if you still hold your home city; if it falls first, whoever then holds it at two Falls in a row wins"),
}
FORT_COST, COLONY_COST, MAX_COLONIES = 10, 10, 3
GIFT_CAP = 5
INFAMY_MULT = 1.2  # the betrayed player against their betrayer, attacking or defending, for the Infamy turns
BETRAYAL_FIRST = 1.5  # the same on the turn of the break, whatever Infamy was agreed
SR_COST = {3: 260, 4: 260, 5: 360, 6: 360, 7: 360}  # Scientific Revolution, on generated maps; the game's own maps carry theirs
SEAT_FALLS = 2  # a fallen science home: whoever holds it at this many Falls in a row wins
SR_CITIES = {6: 2, 7: 2}  # cities a science win needs at the Fall (default 1, the home): Continents needs a second
SR_ALERTS = (60, 80)  # Insight is private; everyone is told when a player with the Printing Press reaches these % of it
MAPS = {3: (7, 5, 15), 4: (7, 5, 15), 5: (8, 6, 21), 6: (9, 7, 27), 7: (9, 7, 27)}  # width, height, cities
CITY_STATE_START, CITY_STATE_GROWTH, CITY_STATE_MAX = 12, 2, 30  # neutral cities are city-states
CITY_STATE_ARM = 3  # every other city-state gains this when one falls

# ───────────────────────── Questions ─────────────────────────

def tier_of(rating: int) -> int:
    return 1 if rating < 1250 else 2 if rating < 1400 else 3 if rating < 1550 else 4 if rating < 1700 else 5


def load_questions() -> dict[int, list[dict]]:
    import yaml
    out: dict[int, list[dict]] = {1: [], 2: [], 3: [], 4: []}
    for f in sorted(glob.glob(os.path.join(ROOT, "content/questions/**/*.yaml"), recursive=True)):
        for q in yaml.safe_load(open(f)) or []:
            t = tier_of(q.get("rating", 0))
            if t > 4 or not all("answer" in p for p in q.get("parts", [])):
                continue  # Campaign uses Tiers 1–4 and auto-marked questions only
            if re.search(r"diagram|figure|shown|graph below|pictured", q["stem"], re.I):
                continue  # no pictures in a terminal
            out[t].append(q)
    return out


def fill(text, var: dict) -> str:
    def look(m):
        cur = var
        for k in m.group(1).strip().split("."):
            if not isinstance(cur, dict) or k not in cur:
                return m.group(0)
            cur = cur[k]
        return str(cur)
    return re.sub(r"\{\{([^}]*)\}\}", look, str(text))


def plain(tex: str) -> str:
    """Make LaTeX readable in a terminal."""
    s = tex
    for _ in range(3):
        s = re.sub(r"\\d?frac\{([^{}]*)\}\{([^{}]*)\}", r"(\1)/(\2)", s)
        s = re.sub(r"\\sqrt\{([^{}]*)\}", r"√(\1)", s)
        s = re.sub(r"\\(?:mathbf|mathrm|text|textbf|operatorname|vec|overrightarrow)\{([^{}]*)\}", r"\1", s)
    for a, b in [("\\left", ""), ("\\right", ""), ("\\cdots", "…"), ("\\leq", "≤"), ("\\geq", "≥"),
                 ("\\neq", "≠"), ("\\cdot", "·"), ("\\times", "×"), ("\\pi", "π"), ("\\theta", "θ"), ("\\alpha", "α"),
                 ("\\beta", "β"), ("\\lambda", "λ"), ("\\le", "≤"), ("\\ge", "≥"), ("\\ne", "≠"), ("\\pm", "±"),
                 ("\\infty", "∞"), ("\\degree", "°"), ("^\\circ", "°"), ("\\,", " "),
                 ("\\quad", "  "), ("\\{", "{"), ("\\}", "}"), ("$", "")]:
        s = s.replace(a, b)
    return s.strip()


def ask_question(q: dict, rng: random.Random) -> bool:
    var = rng.choice(q["variants"]) if q.get("variants") else {}
    print(f"\n  {q['title']}  (rating {q['rating']})\n")
    print("  " + plain(fill(q["stem"], var)).replace("\n", "\n  "))
    for p in q["parts"]:
        if p.get("prompt"):
            print(f"   ({p['id']}) {plain(fill(p['prompt'], var))}")
        for o in p.get("options", []):
            print(f"       {o['id']}) {plain(fill(o['text'], var))}")
    input("\n  Work it out, then press Enter to see the answer... ")
    for p in q["parts"]:
        a = p["answer"]
        key = a.get("key")
        if a.get("type") in ("mcq", "multi-select"):
            opts = {o["id"]: o["text"] for o in p.get("options", [])}
            keys = key if isinstance(key, list) else [key]
            shown = "; ".join(f"{k}) {plain(fill(opts.get(k, ''), var))}" for k in keys)
        else:
            shown = plain(fill(json.dumps(key) if isinstance(key, (list, dict)) else key, var))
        print(f"  Answer ({p['id']}): {shown}")
    if q.get("solution"):
        print("  Solution: " + plain(fill(q["solution"], var)).replace("\n", "\n  "))
    return yes("  Did you get every part right? (y/n) ")

# ───────────────────────── Map ─────────────────────────

def rid(x: int, y: int) -> str:
    return f"{string.ascii_lowercase[x]}{y + 1}"


def make_map(players: int, rng: random.Random) -> dict:
    w, h, ncity = MAPS[players]
    while True:
        cells = {rid(x, y): "land" for x in range(w) for y in range(h)}
        blocked = rng.sample(sorted(cells), round(w * h * 0.17))
        for i, c in enumerate(blocked):
            cells[c] = "sea" if i % 2 == 0 else "mountain"
        land = [c for c, k in cells.items() if k == "land"]
        near = {c: [n for n in grid_next(c, w, h) if cells[n] == "land"] for c in land}
        seen, stack = {land[0]}, [land[0]]
        while stack:
            for n in near[stack.pop()]:
                if n not in seen:
                    seen.add(n)
                    stack.append(n)
        if len(seen) == len(land):
            break
    sea = {c: sorted({n for s in grid_next(c, w, h) if cells[s] == "sea" for n in grid_next(s, w, h)
                      if cells[n] == "land" and n != c} - set(near[c])) for c in land}
    D = {c: bfs(c, near) for c in land}
    def place_cities(starts):
        cities = list(starts)
        while len(cities) < ncity:
            cities.append(max((c for c in land if c not in cities),
                              key=lambda c: min(D[s][c] for s in cities) * rng.uniform(0.7, 1.3)))
        return cities
    def far_apart(first):
        starts = [first]
        while len(starts) < players:
            starts.append(max((c for c in land if c not in starts), key=lambda c: min(D[s][c] for s in starts)))
        return starts
    # starts far apart and balanced: players choose their starts in the real game (§15.2)
    candidates = [far_apart(f) for f in rng.sample(land, min(len(land), 24))] + [rng.sample(land, players) for _ in range(24)]
    best = None
    for starts in candidates:
        cities = place_cities(starts)
        score = start_imbalance(D, starts, cities)
        if best is None or score < best[0]:
            best = (score, starts, cities)
    return {"w": w, "h": h, "cells": cells, "near": near, "sea": sea, "starts": best[1], "cities": best[2]}


HEX_NEXT = ((2, 0), (1, 1), (-1, 1), (-2, 0), (-1, -1), (1, -1))  # the same as packages/game/src/hex.ts


def load_map(name: str) -> dict:
    """One of the game's own maps, as make_map returns it, with each region's hexagon tile in place of grid cells."""
    with open(os.path.join(ROOT, "content/change-of-state/maps", f"{name}.json")) as f:
        m = json.load(f)
    tiles = {r: tuple(v["tile"]) for r, v in m["regions"].items()}
    at = {t: r for r, t in tiles.items()}
    near = {r: [at[(x + a, y + b)] for a, b in HEX_NEXT if (x + a, y + b) in at] for r, (x, y) in tiles.items()}
    sea = {r: [b if a == r else a for a, b in m["crossings"] if r in (a, b)] for r in tiles}
    return {"name": m["name"], "players": m["players"], "scienceCost": m["scienceCost"], "tiles": {r: list(t) for r, t in tiles.items()}, "mountains": m["mountains"],
            "near": near, "sea": sea, "starts": m["starts"], "cities": m["starts"] + m["cityStates"]}


def start_imbalance(D: dict, starts: list[str], cities: list[str]) -> tuple[int, int]:
    """How unequal the starts are: spread of nearest-rival distance, of cities nearer to each start than to any
    other, and of rivals close by (boxed in); then, among equals, the closest pair of starts (closer is worse)."""
    nearest = [min(D[s][o] for o in starts if o != s) for s in starts]
    own = [sum(1 for c in cities if c not in starts and all(D[s][c] < D[o][c] for o in starts if o != s)) for s in starts]
    crowd = [sum(1 for o in starts if o != s and D[s][o] <= n + 1) for s, n in zip(starts, nearest)]
    spread = lambda xs: max(xs) - min(xs)
    return (spread(nearest) + spread(own) + spread(crowd) + 3 * max(0, 4 - min(nearest)), -min(nearest))


def grid_next(c: str, w: int, h: int) -> list[str]:
    x, y = string.ascii_lowercase.index(c[0]), int(c[1:]) - 1
    return [rid(a, b) for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)) if 0 <= a < w and 0 <= b < h]


def bfs(a: str, near: dict) -> dict:
    d, queue = {a: 0}, [a]
    for x in queue:
        for y in near[x]:
            if y not in d:
                d[y] = d[x] + 1
                queue.append(y)
    return d

# ───────────────────────── Choosing starts ─────────────────────────

def new_draft(n: int, starts: list[str]) -> dict:
    """Each player rolls, and ties roll again. From the highest roll down, each picks a slot in the order, then starts
    are picked in slot order."""
    return {"rolls": [[] for _ in range(n)], "slots": [None] * n, "starts": starts[:], "homes": [None] * n}


def to_roll(d: dict) -> list[int]:
    """Everyone who hasn't rolled, then everyone in a tie. A tie waits until all those in it have rolled the last round."""
    begins = lambda a, b: b[:len(a)] == a
    out = []
    for p, mine in enumerate(d["rolls"]):
        others = [r for q, r in enumerate(d["rolls"]) if q != p]
        waiting = any(len(r) < len(mine) and begins(r, mine) for r in others)
        if not mine or not waiting and any(begins(mine, r) for r in others):
            out.append(p)
    return out


def roll_order(d: dict) -> list[int]:
    return sorted(range(len(d["rolls"])), key=lambda p: d["rolls"][p], reverse=True)


def roll_all(d: dict, rng: random.Random) -> dict:
    while ps := to_roll(d):
        for p in ps:
            d["rolls"][p].append(rng.randint(1, ROLL_MAX))
    return d


def draft_turn(d: dict) -> tuple[int, str, list] | None:
    """Once the rolls are in: whose pick it is, what they pick ("slot" or "start") and the choices left; None once everyone has a start."""
    free = [i for i, p in enumerate(d["slots"]) if p is None]
    if free:
        return next(p for p in roll_order(d) if p not in d["slots"]), "slot", free
    p = next((p for p in d["slots"] if d["homes"][p] is None), None)
    return None if p is None else (p, "start", [c for c in d["starts"] if c not in d["homes"]])


def draft_pick(d: dict, choice) -> None:
    """The next player's pick. Once only one choice is left, it's made for whoever is next."""
    p, what, free = draft_turn(d)
    assert choice in free
    if what == "slot":
        d["slots"][choice] = p
    else:
        d["homes"][p] = choice
    nxt = draft_turn(d)
    if nxt and len(nxt[2]) == 1:
        draft_pick(d, nxt[2][0])


def start_facts(m: dict, c: str) -> str:
    """What a player sees of a start before picking it: its borders, the city-states near it and the nearest other start."""
    d = bfs(c, m["near"])
    near = sorted((x for x in m["cities"] if x not in m["starts"] and d.get(x, 99) <= 2), key=lambda x: (d[x], x))
    o = min((x for x in m["starts"] if x != c), key=lambda x: (d.get(x, 99), x))
    return (f"{c}: borders {', '.join(m['near'][c])}; city-states within 2 regions: "
            f"{', '.join(f'{x} ({d[x]})' for x in near) or 'none'}; nearest other start: {o} ({d.get(o, 'no way by land')})")


# ───────────────────────── Game state ─────────────────────────

def new_game(names: list[str], seed: int, turns: int, map_name: str | None = None, homes: list[str] | None = None) -> dict:
    """homes: the start each player picked; without it, starts are dealt at random."""
    if not 3 <= len(names) <= 7:
        sys.exit("Frontline is for 3 to 7 players")
    rng = random.Random(seed)
    m = load_map(map_name) if map_name else make_map(len(names), rng)
    if map_name and not m["players"][0] <= len(names) <= m["players"][1]:
        sys.exit(f"{m['name']} is for {m['players'][0]} to {m['players'][1]} players")
    order = m["starts"][:]  # a map with more starts than players leaves the rest as city-states
    rng.shuffle(order)
    order = homes or order
    g = {"seed": seed, "turns": turns, "turn": 0, "map": m, "over": False, "log": [],
         "owner": {c: None for c in m["near"]}, "troops": {c: (CITY_STATE_START if c in m["cities"] else 0) for c in m["near"]},
         "fort": [], "held_since": {}, "alliances": [], "proposals": [], "infamy": [], "pending": {}, "used": [],
         "strike": {},
         "players": []}
    for i, n in enumerate(names):
        home = order[i]
        g["players"].append({"name": n, "letter": string.ascii_uppercase[i], "home": home, "reserve": 0,
                             "insight": 0, "techs": [], "colonies": 0, "correct": 0, "sr_turn": None, "out": None})
        g["owner"][home], g["troops"][home], g["held_since"][home] = i, 3, 0
    return g


def save(g: dict, path: str) -> None:
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(g, f, indent=1)
    os.replace(tmp, path)


def season(turn: int) -> str:
    return f"Year {turn // 2 + 1} {'Fall' if turn % 2 else 'Spring'}"


def adj(g: dict, p: int | None, c: str) -> list[str]:
    """Regions bordering c for player p (seas need Navigation)."""
    out = list(g["map"]["near"][c])
    if p is not None and "Navigation" in g["players"][p]["techs"]:
        out += g["map"]["sea"][c]
    return out


def reach(g: dict, p: int, c: str) -> set[str]:
    """Where an army in c can move: next door, two steps with Cavalry, any distance through own land with Post Roads."""
    techs = g["players"][p]["techs"]
    steps = 99 if "Post Roads" in techs else 1 if "Cavalry" in techs else 0
    via, frontier = {c}, [c]
    for _ in range(steps):
        nxt = [y for x in frontier for y in adj(g, p, x) if g["owner"][y] == p and y not in via]
        via.update(nxt)
        frontier = nxt
    return {y for x in via for y in adj(g, p, x)} - {c}


def allied(g: dict, a: int, b: int) -> dict | None:
    return next((al for al in g["alliances"] if {al["a"], al["b"]} == {a, b}), None)


def betrayal_mult(g: dict, victim: int, breaker: int, turn: int) -> float:
    """How strong the victim counts against the breaker this turn (§15.4a)."""
    m = 1.0
    for i in g["infamy"]:
        if i["breaker"] == breaker and i["victim"] == victim:
            if i.get("turn") == turn:
                m = max(m, BETRAYAL_FIRST)
            elif i["until"] > turn:
                m = max(m, INFAMY_MULT)
    return m


def infamous(g: dict, p: int) -> bool:
    return any(i["breaker"] == p and i["until"] > g["turn"] for i in g["infamy"])


def stake_of(al: dict, p: int) -> int:
    """What player p put up for an alliance (the accepter may have put up less than the terms)."""
    return al["stakes"][0] if al["a"] == p else al["stakes"][1]


def cities(g: dict) -> list[str]:
    return g["map"]["cities"]


def score(g: dict, p: int) -> int:
    mine = [c for c, o in g["owner"].items() if o == p]
    cs = sum(c in cities(g) for c in mine)
    s = POINTS[0] * cs + POINTS[1] * (len(mine) - cs)
    left = max((i["until"] - g["turns"] for i in g["infamy"] if i["breaker"] == p), default=0)
    return s - POINTS[2] * max(0, left)

# ───────────────────────── Display ─────────────────────────

def threat(g: dict, viewer: int, c: str) -> tuple[int, int | None]:
    """The most troops one rival could bring into c next turn (§15.4): troops that can reach it (reserve placed this
    turn can't move until the next)."""
    best = (0, None)
    for q, p in enumerate(g["players"]):
        if q == viewer or p.get("out") is not None or allied(g, viewer, q):
            continue
        regs = [r for r, o in g["owner"].items() if o == q and c in reach(g, q, r)]
        if regs:
            best = max(best, (sum(g["troops"][r] for r in regs), q), key=lambda x: x[0])
    return best


PLACED_CAN_MOVE = False  # troops placed this turn hold until next turn (§15.2)


def region_tag(g: dict, c: str) -> str:
    o = g["owner"][c]
    mark = ("#" if c in g["fort"] else "*") if c in cities(g) else ""
    home = any(p["home"] == c for p in g["players"])
    return (g["players"][o]["letter"] if o is not None else ".") + str(g["troops"][c]) + mark + ("h" if home else "")


def show_tiles(g: dict) -> None:
    """A hexagon map: each region's name over its owner and troops, with every other row half a tile across."""
    m, half = g["map"], 8
    at = {tuple(t): r for r, t in m["tiles"].items()}
    peaks = {tuple(t) for t in m["mountains"]}
    spots = [*at, *peaks]
    for y in range(max(t[1] for t in spots) + 1):
        for line in (str, lambda r: region_tag(g, r)):
            row = " " * (half * (y % 2))
            for x in range(y % 2, max(t[0] for t in spots) + 1, 2):
                text = line(at[(x, y)]) if (x, y) in at else "^^^^^" if (x, y) in peaks else "~~~~~"
                row += text.center(2 * half)
            print(row.rstrip())
        print()


def show_board(g: dict, viewer: int | None = None) -> None:
    m, P = g["map"], g["players"]
    head = f"Game over after {season(g['turn'] - 1)}: {g['result']}" if g["over"] else \
        f"{season(g['turn'])}  (turn {g['turn'] + 1} of {g['turns']})"
    print(f"\n{head}\n")
    if "tiles" in m:
        show_tiles(g)
    else:
        print("     " + "".join(f"{string.ascii_lowercase[x]:^7}" for x in range(m["w"])))
    for y in range(0 if "tiles" in m else m["h"]):
        row = []
        for x in range(m["w"]):
            c = rid(x, y)
            kind = m["cells"][c]
            if kind != "land":
                row.append(("~~~~~" if kind == "sea" else "^^^^^").center(7))
                continue
            row.append(region_tag(g, c).center(7))
        print(f"{y + 1:>3}  " + "".join(row))
    print("\n  * city   # fort   h home city   . neutral (a neutral city is a city-state)   ~ sea   ^ mountain")
    for c, pid in g.get("strike", {}).items():
        print(f"  City-state {c} strikes back at {P[pid]['name']} next turn")
    for c, (holder, n) in g.get("seats", {}).items():
        who = P[holder]["name"] if holder is not None else "nobody"
        print(f"  Fallen science city {c}: {who} holds it, {max(n, 0)} of {SEAT_FALLS} Falls")
    print()
    for i, p in enumerate(P):
        al = [P[a["b"] if a["a"] == i else a["a"]]["letter"] for a in g["alliances"] if i in (a["a"], a["b"])]
        extra = f"  allies {','.join(al)}" if al else ""
        extra += "  INFAMOUS" if infamous(g, i) else ""
        extra += f"  OUT ({season(p['out'])})" if p.get("out") is not None else ""
        extra += "  SCIENCE: wins at the end of the next Fall" if p["sr_turn"] is not None else ""
        techs = ", ".join(p["techs"]) or "no techs"
        if science_alert(g, i):
            extra += f"  {science_alert(g, i)}% OF THE WAY TO THE SCIENTIFIC REVOLUTION"
        ins = f"  Insight {p['insight']:>3}" if viewer == i else ""  # private: only your own
        print(f"  {p['letter']} {p['name']:<10} score {score(g, i):>3}  reserve {p['reserve']:>3}{ins}  {techs}{extra}")
    if viewer is not None:
        p = P[viewer]
        print(f"\n  You are {p['letter']} ({p['name']}). Home {p['home']}. Your cities pay {p.get('city_pay', 'troops')} each Fall.")
        for c in sorted(c for c in cities(g) if g["owner"][c] == viewer):
            n, q = threat(g, viewer, c)
            if q is not None:
                held = g["troops"][c] * (1.5 if c in g["fort"] else 1)
                flag = "  !! " if n >= held else "     "
                print(f"{flag}Threat to {c} (holds {g['troops'][c]}): {P[q]['name']} {n}")
        for a in g["alliances"]:
            if viewer in (a["a"], a["b"]):
                other = P[a["b"] if a["a"] == viewer else a["a"]]["letter"]
                ends = f"ends after turn {a['ends'] + 1}" if a["ends"] is not None else "until ended"
                print(f"  Alliance with {other}: {ends}, your stake {stake_of(a, viewer)}, theirs "
                      f"{stake_of(a, a['b'] if a['a'] == viewer else a['a'])}, Infamy {a['infamy']} turns")

# ───────────────────────── Input helpers ─────────────────────────

def yes(prompt: str) -> bool:
    while True:
        a = input(prompt).strip().lower()
        if a in ("y", "yes", "n", "no"):
            return a[0] == "y"


def clear() -> None:
    print("\033[2J\033[H", end="") if sys.stdout.isatty() else print("\n" * 3)


HELP = """
Orders (type one per line, 'done' to finish your turn):
  place c3 5            put 5 troops from your reserve on c3
  move c3 d3 4          4 troops from c3 to d3 (an attack if d3 isn't yours)
  support c3 d3 B 4     4 troops in c3 add to B's army in d3 (B can be you, or whoever holds d3); they stay
                        in c3 and still defend it, but the support is cut if c3 is attacked
  bomb c3 d3 6          (Cannon) 6 troops in c3 bombard d3 instead of moving or supporting
  fort c3 / colony e2   build (Star Forts / Colonies)
  tech Cavalry          research a tech with Insight
  income insight        your cities pay Insight each Fall from now on ('income troops' to switch back)
  gift B 5              give up to 5 troops of your reserve to B
  ally B 4 3 2          propose (or counter) an alliance with B: 4 turns (0 = until ended), stake 3 each, Infamy 2;
                        your stake leaves your reserve now and comes back if they decline;
                        they put up as much of theirs as their reserve holds when they accept
  accept B / decline B  answer B's proposal
  end B                 propose ending your alliance with B by agreement (stakes come back)
  break B               break your alliance with B now: your stake goes to B and you're Infamous
  orders / map / techs / undo / help
"""

# ───────────────────────── A player's turn ─────────────────────────

def take_turn(g: dict, pid: int, qs: dict, path: str) -> None:
    P, p = g["players"], g["players"][pid]
    rng = random.Random(f"{g['seed']}-{g['turn']}-{pid}")
    pend = g["pending"].get(str(pid))
    if pend is None:
        pend = {"supply_done": 0, "orders": []}
        g["pending"][str(pid)] = pend
    show_board(g, pid)
    if g.get("reports"):
        print(f"\n  Last turn:\n    " + "\n    ".join(g["reports"][-1] or ["nothing happened"]))
    # proposals waiting for this player
    for pr in [x for x in g["proposals"] if x["to"] == pid]:
        who = P[pr["from"]]["letter"]
        if pr["kind"] == "end":
            print(f"\n  {who} proposes ending your alliance by agreement. 'accept {who}' or 'decline {who}'.")
        else:
            ln = f"{pr['len']} turns" if pr["len"] else "until ended"
            print(f"\n  {who} proposes an alliance: {ln}, stake {pr['stake']} each, Infamy {pr['infamy']} turns. "
                  f"'accept {who}', 'decline {who}' or counter with 'ally {who} ...'.")
    # Supply
    while pend["supply_done"] < QUESTIONS_PER_TURN:
        a = input(f"\n  Supply question: tier 1-4 and t (troops) or i (Insight), "
                  f"e.g. '3 t', or 'skip' for none: ").strip().lower().split()
        if a == ["skip"]:
            pend["supply_done"] = QUESTIONS_PER_TURN
            break
        if len(a) != 2 or a[0] not in ("1", "2", "3", "4") or a[1] not in ("t", "i"):
            print("  type a tier and t or i, like '2 i'")
            continue
        tier, kind = int(a[0]), a[1]
        pool = [q for q in qs[tier] if q["id"] not in g["used"]] or qs[tier]
        q = rng.choice(pool)
        g["used"].append(q["id"])
        pend["supply_done"] += 1  # opening a question uses the slot
        save(g, path)
        if ask_question(q, rng):
            p["correct"] += 1
            if kind == "i":
                p["insight"] += PAY[tier]
                print(f"  +{PAY[tier]} Insight")
            else:
                p["reserve"] += PAY[tier]
                bonus = PAY[tier] // 2 if "Printing Press" in p["techs"] else 0
                p["insight"] += bonus
                print(f"  +{PAY[tier]} troops" + (f", +{bonus} Insight (Printing Press)" if bonus else ""))
        save(g, path)
    print(f"\n  Reserve {p['reserve']} troops, Insight {p['insight']}. Type 'help' for orders.")
    while True:
        line = input(f"  {p['letter']}> ").strip()
        if not line:
            continue
        if line == "done":
            break
        msg = order(g, pid, pend, line)
        if msg:
            print("  " + msg)
        save(g, path)
    pend["submitted"] = True
    save(g, path)


def committed(pend: dict, c: str) -> int:
    return sum(o[3] for o in pend["orders"] if o[0] in ("move", "support", "bomb") and o[1] == c)


def free_troops(g: dict, pend: dict, c: str) -> int:
    """Troops in c that can still move, support or bombard: troops placed this turn hold (§15.2)."""
    return g["troops"][c] - committed(pend, c)


def placed(pend: dict, c: str) -> int:
    return sum(o[2] for o in pend["orders"] if o[0] == "place" and o[1] == c)


def free_reserve(g: dict, pid: int, pend: dict) -> int:
    used = sum(o[2] for o in pend["orders"] if o[0] in ("place", "gift"))
    used += sum(FORT_COST if o[0] == "fort" else COLONY_COST for o in pend["orders"] if o[0] in ("fort", "colony"))
    return g["players"][pid]["reserve"] - used


def science_alert(g: dict, i: int) -> int:
    """The public alert: the highest of SR_ALERTS (% of the Scientific Revolution's cost) a player with the Printing
    Press holds, or 0. Nobody is warned about a player who is out."""
    p = g["players"][i]
    if p.get("out") is not None or "Printing Press" not in p["techs"] or "Scientific Revolution" in p["techs"]:
        return 0
    return max((a for a in SR_ALERTS if p["insight"] * 100 >= a * tech_cost(g, "Scientific Revolution")), default=0)


def tech_cost(g: dict, name: str) -> int:
    if name == "Scientific Revolution":
        return g["map"].get("scienceCost") or SR_COST[len(g["players"])]
    return TECHS[name][0]


def player_by_letter(g: dict, s: str) -> int | None:
    return next((i for i, p in enumerate(g["players"]) if p["letter"] == s.upper()), None)


def order(g: dict, pid: int, pend: dict, line: str) -> str:
    P, p = g["players"], g["players"][pid]
    w = line.split()
    cmd = w[0].lower()
    owner = g["owner"]
    has = lambda c: c in owner
    if cmd == "help":
        return HELP
    if cmd == "map":
        show_board(g, pid)
        return ""
    if cmd == "techs":
        return "\n  ".join(f"{n:<22}{c:>4} Insight  {'needs ' + nd if nd else '':<20} {d}"
                           + ("  (have)" if n in p["techs"] else "") for n, (c, nd, d) in
                           ((n, (tech_cost(g, n), nd, d)) for n, (c, nd, d) in TECHS.items()))
    if cmd == "orders":
        return "\n  ".join(" ".join(map(str, o)) for o in pend["orders"]) or "no orders yet"
    if cmd == "undo":
        return f"undid: {' '.join(map(str, pend['orders'].pop()))}" if pend["orders"] else "nothing to undo"
    try:
        if cmd == "place":
            c, n = w[1], int(w[2])
            if not has(c) or owner[c] != pid:
                return f"{c} isn't yours"
            if n < 1 or n > free_reserve(g, pid, pend):
                return f"you have {free_reserve(g, pid, pend)} troops in reserve"
            pend["orders"].append(["place", c, n])
        elif cmd in ("move", "bomb"):
            c, t, n = w[1], w[2], int(w[3])
            if not has(c) or not has(t) or owner[c] != pid:
                return f"{c} isn't yours"
            free = free_troops(g, pend, c)
            if n < 1 or n > free:
                return f"{c} has {free} troops free (troops placed this turn hold)"
            if cmd == "move":
                if t not in reach(g, pid, c):
                    return f"{c} can't reach {t}"
                if owner[t] is not None and owner[t] != pid and allied(g, pid, owner[t]):
                    return "you can't attack an ally (break the alliance first)"
            else:
                if "Cannon" not in p["techs"]:
                    return "bombard needs Cannon"
                if t not in adj(g, pid, c) or owner[t] in (None, pid):
                    return "bombard a neighboring region someone else holds"
                if allied(g, pid, owner[t]):
                    return "you can't bombard an ally"
            pend["orders"].append([cmd, c, t, n])
        elif cmd == "support":
            c, t, who, n = w[1], w[2], player_by_letter(g, w[3]), int(w[4])
            if not has(c) or not has(t) or owner[c] != pid or who is None:
                return "support <from> <into> <player letter> <troops>"
            if t not in adj(g, pid, c):
                return f"{c} doesn't border {t}"
            free = free_troops(g, pend, c)
            if n < 1 or n > free:
                return f"{c} has {free} troops free (troops placed this turn hold)"
            if owner[t] is not None and owner[t] != who and allied(g, pid, owner[t]):
                return "you can't support an attack on an ally"
            pend["orders"].append(["support", c, t, n, who])
        elif cmd == "fort":
            c = w[1]
            if "Star Forts" not in p["techs"] or not has(c) or owner[c] != pid or c not in cities(g) or c in g["fort"] or ["fort", c] in pend["orders"]:
                return "a fort needs Star Forts and a city of yours without one"
            if free_reserve(g, pid, pend) < FORT_COST:
                return f"a fort costs {FORT_COST} troops from your reserve"
            pend["orders"].append(["fort", c])
        elif cmd == "colony":
            c = w[1]
            if "Colonies" not in p["techs"] or not has(c) or owner[c] != pid or c in cities(g):
                return "a colony needs Colonies and a region of yours that isn't a city"
            new = [o[1] for o in pend["orders"] if o[0] == "colony"]  # founded this turn
            if c in new or any(n in cities(g) + new for n in g["map"]["near"][c]) or p["colonies"] + len(new) >= MAX_COLONIES:
                return "not next to another city, and at most 3"
            if free_reserve(g, pid, pend) < COLONY_COST:
                return f"a colony costs {COLONY_COST} troops from your reserve"
            pend["orders"].append(["colony", c])
        elif cmd == "tech":
            asked = " ".join(w[1:]).lower()
            found = [n for n in TECHS if n.lower() == asked] or [n for n in TECHS if n.lower().startswith(asked)]
            if len(found) != 1:
                return "unknown tech; type 'techs'"
            name = found[0]
            cost, need = tech_cost(g, name), TECHS[name][1]
            if name in p["techs"]:
                return "you have it"
            if need and need not in p["techs"]:
                return f"needs {need}"
            if p["insight"] < cost:
                return f"costs {cost} Insight; you have {p['insight']}"
            p["insight"] -= cost
            p["techs"].append(name)
            if name == "Scientific Revolution":
                p["sr_turn"] = g["turn"]
            g["log"].append(f"{season(g['turn'])}: {p['name']} researched {name}")
            return f"researched {name} (everyone is told when the turn resolves)"
        elif cmd == "income":
            if len(w) != 2 or w[1].lower() not in ("troops", "insight"):
                return "income troops or income insight"
            p["city_pay"] = w[1].lower()
            return f"your cities now pay {p['city_pay']} each Fall"
        elif cmd == "gift":
            who, n = player_by_letter(g, w[1]), int(w[2])
            given = sum(o[2] for o in pend["orders"] if o[0] == "gift")
            if who is None or who == pid:
                return "gift <player letter> <troops>"
            if n < 1 or given + n > GIFT_CAP or n > free_reserve(g, pid, pend):
                return f"up to {GIFT_CAP} troops a turn, from your reserve"
            pend["orders"].append(["gift", who, n])
        elif cmd == "ally":
            who, ln, stake, inf = player_by_letter(g, w[1]), int(w[2]), int(w[3]), int(w[4])
            if who is None or who == pid:
                return "ally <player letter> <turns 2-10, 0 = until ended> <stake> <Infamy 0-6>"
            if not (ln == 0 or 2 <= ln <= 10) or stake < 0 or not 0 <= inf <= 6:
                return "length 2-10 turns (0 = until ended), stake 0 or more, Infamy 0-6"
            why = ally_blocked(g, pid, who)
            if why:
                return why
            if free_reserve(g, pid, pend) < stake:
                return f"your stake comes from your reserve; you have {free_reserve(g, pid, pend)} free"
            for x in [x for x in g["proposals"] if {x["from"], x["to"]} == {pid, who} and x["kind"] == "ally"]:
                P[x["from"]]["reserve"] += x["stake"]  # a counter-offer replaces the old offer
                g["proposals"].remove(x)
            p["reserve"] -= stake  # held until they answer
            g["proposals"].append({"from": pid, "to": who, "kind": "ally", "len": ln, "stake": stake, "infamy": inf})
            return f"proposed to {P[who]['letter']}; they answer on their turn"
        elif cmd == "end":
            who = player_by_letter(g, w[1])
            if who is None or not allied(g, pid, who):
                return "you aren't allied with them"
            g["proposals"].append({"from": pid, "to": who, "kind": "end"})
            return "proposed; they answer on their turn"
        elif cmd in ("accept", "decline"):
            who = player_by_letter(g, w[1])
            pr = next((x for x in g["proposals"] if x["to"] == pid and x["from"] == who), None)
            if pr is None:
                return "no proposal from them"
            g["proposals"].remove(pr)
            if pr["kind"] == "ally" and cmd == "decline":
                P[who]["reserve"] += pr["stake"]
            if cmd == "decline":
                return "declined"
            if pr["kind"] == "end":
                al = allied(g, pid, who)
                if al:
                    P[pid]["reserve"] += stake_of(al, pid)
                    P[who]["reserve"] += stake_of(al, who)
                    g["alliances"].remove(al)
                    g["log"].append(f"{season(g['turn'])}: {P[pid]['name']} and {P[who]['name']} ended their alliance")
                return "alliance ended; stakes returned"
            why = ally_blocked(g, pid, who)
            if why:
                g["proposals"].append(pr)  # still open
                return why
            if free_reserve(g, pid, pend) < pr["stake"]:
                g["proposals"].append(pr)  # still open
                return f"the stake comes from your reserve; you have {free_reserve(g, pid, pend)} free"
            P[pid]["reserve"] -= pr["stake"]  # theirs was taken on proposing
            ends = g["turn"] + pr["len"] - 1 if pr["len"] else None
            g["alliances"].append({"a": who, "b": pid, "ends": ends, "stakes": [pr["stake"], pr["stake"]], "infamy": pr["infamy"]})
            g["log"].append(f"{season(g['turn'])}: {P[who]['name']} and {P[pid]['name']} are now allies")
            return "allied"
        elif cmd == "break":
            who = player_by_letter(g, w[1])
            al = allied(g, pid, who) if who is not None else None
            if not al:
                return "you aren't allied with them"
            if not yes(f"  Break your alliance with {P[who]['name']}? Your stake goes to them and you're Infamous for "
                       f"{al['infamy']} turns (y/n) "):
                return "kept"
            g["alliances"].remove(al)
            P[who]["reserve"] += stake_of(al, who) + stake_of(al, pid)  # theirs back, and yours
            # recorded even with no Infamy: the break turn itself always counts (betrayal_mult)
            g["infamy"].append({"breaker": pid, "victim": who, "turn": g["turn"], "until": g["turn"] + al["infamy"]})
            g["log"].append(f"{season(g['turn'])}: {p['name']} BROKE their alliance with {P[who]['name']}")
            return "alliance broken"
        else:
            return "unknown order; type 'help'"
    except (IndexError, ValueError):
        return "couldn't read that; type 'help'"
    return "ok"


def ally_blocked(g: dict, a: int, b: int) -> str:
    P = g["players"]
    if "Embassies" not in P[a]["techs"] or "Embassies" not in P[b]["techs"]:
        return "both players need Embassies"
    if infamous(g, a) or infamous(g, b):
        return "an Infamous player can't make alliances"
    if allied(g, a, b):
        return "already allied"
    return ""

# ───────────────────────── Resolution ─────────────────────────

def resolve(g: dict) -> list[str]:
    P, owner, troops = g["players"], g["owner"], g["troops"]
    turn, rep = g["turn"], []
    orders = {int(k): v["orders"] for k, v in g["pending"].items()}
    for line in [x for x in g["log"] if x.startswith(season(turn))]:
        rep.append(line.split(": ", 1)[1])
    # gifts and builds
    for pid, os_ in orders.items():
        for o in os_:
            if o[0] == "gift":
                P[pid]["reserve"] -= o[2]
                P[o[1]]["reserve"] += o[2]
                rep.append(f"{P[pid]['name']} gave {o[2]} troops to {P[o[1]]['name']}")
            elif o[0] == "fort" and owner[o[1]] == pid:
                P[pid]["reserve"] -= FORT_COST
                g["fort"].append(o[1])
                rep.append(f"{P[pid]['name']} built a fort in {o[1]}")
            elif o[0] == "colony" and owner[o[1]] == pid:
                P[pid]["reserve"] -= COLONY_COST
                P[pid]["colonies"] += 1
                g["map"]["cities"].append(o[1])
                g["held_since"][o[1]] = turn
                rep.append(f"{P[pid]['name']} founded a colony in {o[1]}")
    # placement
    arrive: dict[str, dict[int, list]] = {}
    for pid, os_ in orders.items():
        for o in os_:
            if o[0] == "place":
                troops[o[1]] += o[2]
                P[pid]["reserve"] -= o[2]
    # city-states strike back: half their troops hit the attacker's weakest region next door
    for c, pid in sorted(g.get("strike", {}).items()):
        del g["strike"][c]
        near = sorted((t for t in g["map"]["near"][c] if owner[t] == pid), key=lambda t: (troops[t], t))
        k = troops[c] // 2
        if owner[c] is not None or not near or not k:
            continue
        t = near[0]
        lost = min(k, troops[t])
        troops[c] -= lost
        troops[t] -= lost
        if k > lost:
            owner[t] = None
            g["held_since"].pop(t, None)
            rep.append(f"{c} struck back at {P[pid]['name']}: {t} is neutral now")
        else:
            rep.append(f"{c} struck back at {P[pid]['name']} in {t}: {lost} troops lost each")
    # bombard (§15.4a)
    hits = {}
    for pid, os_ in orders.items():
        for o in os_:
            if o[0] == "bomb":
                n = min(o[3], troops[o[1]])
                hits[o[2]] = hits.get(o[2], 0) + n // 3 // (2 if o[2] in g["fort"] else 1)
                rep.append(f"{P[pid]['name']} bombarded {o[2]} from {o[1]} with {n}")
    for t, h in hits.items():
        if troops[t] > 0:
            troops[t] = max(1, troops[t] - h)
    # moves leave
    for pid, os_ in orders.items():
        for o in os_:
            if o[0] == "move":
                n = min(o[3], troops[o[1]])
                troops[o[1]] -= n
                arrive.setdefault(o[2], {}).setdefault(pid, []).append([o[1], n])
    # swaps meet on the border: the stronger carries on, losing as many as the weaker had
    for a in list(arrive):
        for pa, la in list(arrive.get(a, {}).items()):
            for b in {src for src, _ in la if src}:
                for pb, lb in list(arrive.get(b, {}).items()):
                    if pb == pa:
                        continue
                    ab = [x for x in la if x[0] == b]
                    ba = [x for x in lb if x[0] == a]
                    na, nb = sum(x[1] for x in ab), sum(x[1] for x in ba)
                    if not na or not nb:
                        continue
                    rep.append(f"{P[pa]['name']} ({na}) and {P[pb]['name']} ({nb}) met on the {a}-{b} border")
                    if na == nb:  # both turn back
                        for x in ab:
                            troops[b] += x[1]
                        for x in ba:
                            troops[a] += x[1]
                        loser, winner = ab + ba, []
                    else:
                        winner, loser = (ab, ba) if na > nb else (ba, ab)
                        cut = min(na, nb)
                        for x in winner:
                            take = min(x[1], cut)
                            x[1] -= take
                            cut -= take
                    for x in loser:
                        x[1] = 0
    # supports: cut if the supporting region is attacked by someone else
    attacked = {t: {pid for pid, lst in by.items() if any(x[1] for x in lst)} for t, by in arrive.items()}
    sup: dict[str, dict[int, float]] = {}
    backing = dict(troops)  # what each region has left to support with: no troop counts twice
    for pid, os_ in orders.items():
        for o in os_:
            if o[0] != "support":
                continue
            c, t, n, who = o[1], o[2], o[3], o[4]
            if owner[c] != pid:
                continue
            if attacked.get(c, set()) - {pid}:
                rep.append(f"{P[pid]['name']}'s support from {c} into {t} was cut")
                continue
            n = min(n, backing[c])
            backing[c] -= n
            sup.setdefault(t, {})
            sup[t][who] = sup[t].get(who, 0) + n
            rep.append(f"{P[pid]['name']} supported {P[who]['name']} in {t} with {n} from {c}")
    # battles, all at once: what one leaves behind (troops sent back, city-states arming up) waits for the rest,
    # so the order players submitted in can't change a result
    back: list[tuple[int, str, int]] = []
    fallen = 0
    for t, by in sorted(arrive.items()):
        holder = owner[t]
        if holder in by:  # own troops arriving join the garrison
            troops[t] += sum(x[1] for x in by.pop(holder))
        by = {pid: lst for pid, lst in by.items() if sum(x[1] for x in lst) > 0}
        if not by:
            continue
        fort = 1.5 if t in g["fort"] else 1
        armies = {pid: sum(x[1] for x in lst) for pid, lst in by.items()}
        strength = {}
        for pid, n in armies.items():
            s = n + sup.get(t, {}).get(pid, 0)
            if holder is not None:
                s *= betrayal_mult(g, pid, holder, turn)
            strength[pid] = s
        hold = troops[t] * fort + (sup.get(t, {}).get(holder, 0) if holder is not None else 0)
        if holder is not None:  # holding against a betrayer counts extra too
            hold *= max(betrayal_mult(g, holder, pid, turn) for pid in armies)
        ranked = sorted([(s, pid) for pid, s in strength.items()] + [(hold, "holder")], key=lambda x: -x[0])
        (s1, w1), (s2, _) = ranked[0], ranked[1]
        names = ", ".join(f"{P[pid]['name']} {armies[pid]}" + (f"+{sup[t][pid]:g}" if sup.get(t, {}).get(pid) else "")
                          for pid in armies)
        held_by = P[holder]["name"] if holder is not None else "neutral"
        if s1 == s2:
            for pid, lst in by.items():  # standoff: attackers go back unharmed
                back += [(pid, src, n) for src, n in lst if n]
            rep.append(f"{t}: standoff ({names} against {held_by} {troops[t]}); attackers went back")
        elif w1 == "holder":
            troops[t] = max(1 if troops[t] else 0, troops[t] - math.ceil(s2 / fort))
            rep.append(f"{t}: {held_by} held against {names}; {troops[t]} left")
            if holder is None and t in cities(g) and troops[t]:
                foe = max(strength, key=lambda pid: (strength[pid], -pid))
                g.setdefault("strike", {})[t] = foe
                rep.append(f"{t} will strike back at {P[foe]['name']} next turn")
        else:
            troops[t] = max(1, armies[w1] - math.ceil(s2))
            if holder is not None and t == P[holder]["home"]:
                lost = P[holder]["insight"] // 2
                P[holder]["insight"] -= lost
                rep.append(f"{P[holder]['name']}'s home city {t} was sacked: half their Insight lost")
            owner[t] = w1
            g["held_since"][t] = turn
            rep.append(f"{t}: {P[w1]['name']} took it from {held_by} ({names}); {troops[t]} left")
            if holder is None and t in cities(g):  # the other city-states arm up
                fallen += 1
    for pid, src, n in back:  # home again, or to the reserve if the region they left has fallen
        if owner[src] == pid:
            troops[src] += n
        else:
            P[pid]["reserve"] += n
            rep.append(f"{P[pid]['name']}'s {n} troops lost {src} behind them and joined the reserve")
    if fallen:
        for c in cities(g):
            if owner[c] is None:
                troops[c] = min(CITY_STATE_MAX, troops[c] + CITY_STATE_ARM * fallen)
        rep.append(f"The other city-states arm up (+{CITY_STATE_ARM * fallen})")
    # science, the outright win, then a fallen science city, then Fall income
    fall = turn % 2 == 1
    science = []  # who meets the science win this Fall
    for i, p in enumerate(P):
        if p["sr_turn"] == turn:
            rep.append(f"{p['name']} has the SCIENTIFIC REVOLUTION: they win at the end of "
                       f"{season(turn + 2 - (turn + 1) % 2)} if they still hold {p['home']}" + (" and another city" if SR_CITIES.get(len(P), 1) > 1 else ""))
        if fall and p["sr_turn"] is not None and turn > p["sr_turn"]:
            need = SR_CITIES.get(len(P), 1)
            if owner[p["home"]] == i and sum(owner[c] == i for c in cities(g)) < need:
                rep.append(f"{p['name']} needs {need} cities for the science victory: waiting for a later Fall")
            elif owner[p["home"]] == i:
                science.append(i)
            else:
                p["sr_turn"] = None
                g.setdefault("seats", {})[p["home"]] = [owner[p["home"]], -1]  # counting starts at the next Fall
                rep.append(f"{p['name']} didn't hold {p['home']} at the Fall: whoever holds it at the next "
                           f"{SEAT_FALLS} Falls in a row wins")
    if science:  # a tie: most cities, then most correct answers (§15.4a)
        w = max(science, key=lambda i: (sum(owner[c] == i for c in cities(g)), P[i]["correct"], random.Random(f"{g['seed']}-{i}").random()))
        g["over"], g["result"] = True, f"{P[w]['name']} wins by science"
    if fall and not g["over"]:
        for i, p in enumerate(P):
            rival_homes = sum(owner[q["home"]] == i for j, q in enumerate(P) if j != i)
            if 2 * sum(owner[c] == i for c in cities(g)) > len(cities(g)) and rival_homes >= min(2, len(P) - 1):
                g["over"], g["result"] = True, f"{p['name']} wins outright: more than half the cities and two rival homes"
    if fall and not g["over"]:
        for c, st in g.get("seats", {}).items():
            o = owner[c]
            if st[1] < 0:
                st[1] = 0
                continue
            st[0], st[1] = (o, st[1] + 1) if o == st[0] and o is not None else (o, 1 if o is not None else 0)
            need = SR_CITIES.get(len(P), 1)
            if o is not None and st[1] >= SEAT_FALLS and sum(owner[x] == o for x in cities(g)) >= need:
                g["over"], g["result"] = True, f"{P[o]['name']} wins by holding the fallen science city {c}"
                break
            if o is not None:
                rep.append(f"{P[o]['name']} holds the fallen science city {c}: {min(st[1], SEAT_FALLS)} of {SEAT_FALLS} Falls"
                           + (f", needs {need} cities to win" if st[1] >= SEAT_FALLS else ""))
    if fall and not g["over"]:
        for c in cities(g):
            o = owner[c]
            if o is None:
                troops[c] = min(CITY_STATE_MAX, troops[c] + CITY_STATE_GROWTH)
            if o is not None:
                years = (turn - g["held_since"].get(c, 0)) // 2
                if P[o].get("city_pay") == "insight":
                    P[o]["insight"] += min(5, 2 + years)
                else:
                    P[o]["reserve"] += min(5, 2 + years)
    # alliances run out
    for al in list(g["alliances"]):
        if al["ends"] is not None and turn >= al["ends"]:
            P[al["a"]]["reserve"] += stake_of(al, al["a"])
            P[al["b"]]["reserve"] += stake_of(al, al["b"])
            g["alliances"].remove(al)
            rep.append(f"The alliance of {P[al['a']]['name']} and {P[al['b']]['name']} ran out; stakes returned")
    # players with no regions are out (§15.3)
    for i, p in enumerate(P):
        if p.get("out") is None and not any(o == i for o in owner.values()):
            p["out"] = turn
            rep.append(f"{p['name']} is out")
            for al in [al for al in g["alliances"] if i in (al["a"], al["b"])]:
                other = al["b"] if al["a"] == i else al["a"]
                P[other]["reserve"] += stake_of(al, other)
                g["alliances"].remove(al)
            for pr in [pr for pr in g["proposals"] if i in (pr["from"], pr["to"])]:
                if pr["kind"] == "ally" and pr["from"] != i:
                    P[pr["from"]]["reserve"] += pr["stake"]
                g["proposals"].remove(pr)
    left = [i for i, p in enumerate(P) if p.get("out") is None]
    if not g["over"] and len(left) == 1:
        g["over"], g["result"] = True, f"{P[left[0]]['name']} wins: everyone else is out"
    for i, p in enumerate(P):  # science alerts, announced once per level (again after a sack drops it)
        level = science_alert(g, i)
        if level > p.get("alert", 0):
            rep.append(f"{p['name']} is {level}% of the way to the Scientific Revolution")
        p["alert"] = level
    g["pending"] = {}
    g["turn"] += 1
    if not g["over"] and g["turn"] >= g["turns"]:
        g["over"] = True
        tie = random.Random(f"{g['seed']}-end")
        best = max(range(len(P)), key=lambda i: (score(g, i), sum(owner[c] == i for c in cities(g)), P[i]["correct"],
                                                 tie.random()))
        g["result"] = f"{P[best]['name']} wins on score"
    if g["over"]:
        rep.append(g["result"])
        rank = sorted(range(len(P)), key=lambda i: (P[i].get("out") is None, P[i].get("out") or 0, score(g, i)),
                      reverse=True)
        rep += [f"  {P[i]['name']}: " + (f"out in {season(P[i]['out'])}" if P[i].get("out") is not None
                                          else f"{score(g, i)} points") for i in rank]
    g.setdefault("reports", []).append(rep)
    return rep

# ───────────────────────── Main ─────────────────────────

def main() -> None:
    ap = argparse.ArgumentParser(description="Frontline Campaign playtest (pass and play)")
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new")
    n.add_argument("names", nargs="+")
    n.add_argument("--seed", type=int, default=random.randrange(10**6))
    n.add_argument("--turns", type=int, default=35)
    n.add_argument("--map", help="one of the game's own maps, such as strait, instead of a random grid")
    n.add_argument("--file", default="frontline.json")
    pl = sub.add_parser("play")
    pl.add_argument("--file", default="frontline.json")
    pl.add_argument("--as", dest="who", help="play only this player's turn (for passing the file around)")
    a = ap.parse_args()
    if a.cmd == "new":
        g = new_game(a.names, a.seed, a.turns, a.map)
        d, rng = new_draft(len(a.names), g["map"]["starts"]), random.Random(f"{a.seed}-starts")
        while ps := to_roll(d):
            for p in ps:
                input(f"{a.names[p]}, press Enter to roll{' again, you tied' if d['rolls'][p] else ''}... ")
                n = rng.randint(1, ROLL_MAX)
                for i in range(15 if sys.stdout.isatty() else 0):  # spins, then slows to a stop
                    print(f"\r  {random.randint(1, ROLL_MAX):>3}", end="", flush=True)
                    time.sleep(0.02 + i * 0.01)
                print(f"\r  {n:>3}")
                d["rolls"][p].append(n)
        print("Rolls: " + ", ".join(f"{a.names[p]} {' then '.join(map(str, d['rolls'][p]))}" for p in roll_order(d)))
        print("\n".join(["Starts:"] + ["  " + start_facts(g["map"], c) for c in d["starts"]]))
        while (t := draft_turn(d)) is not None:
            p, what, free = t
            shown = [str(x + 1) if what == "slot" else x for x in free]
            ask = "when do you want to pick your start" if what == "slot" else "which start"
            said = input(f"{a.names[p]}, {ask}? ({', '.join(shown)}) ").strip().lower()
            if said in shown:
                draft_pick(d, free[shown.index(said)])
        g = new_game(a.names, a.seed, a.turns, a.map, d["homes"])
        save(g, a.file)
        print(f"New game saved to {a.file} (seed {a.seed}). Start with: python3 scripts/frontline_play.py play "
              f"--file {a.file}")
        show_board(g)
        return
    if not os.path.exists(a.file):
        sys.exit(f"no game at {a.file}; start one with: python3 scripts/frontline_play.py new <names>")
    g = json.load(open(a.file))
    qs = load_questions()
    while not g["over"]:
        live = [i for i, p in enumerate(g["players"]) if p.get("out") is None]
        todo = [i for i in live if not g["pending"].get(str(i), {}).get("submitted")]
        if a.who:
            me = next((i for i, p in enumerate(g["players"]) if p["name"].lower() == a.who.lower()), None)
            if me is None:
                sys.exit(f"no player called {a.who}")
            todo = [i for i in todo if i == me]
        for pid in todo:
            clear()
            input(f"{season(g['turn'])}. Pass to {g['players'][pid]['name']} and press Enter... ")
            take_turn(g, pid, qs, a.file)
            clear()
        if any(not g["pending"].get(str(i), {}).get("submitted") for i in live):
            print("Waiting for the other players' turns.")
            return
        rep = resolve(g)
        save(g, a.file)
        print(f"\nResults of {season(g['turn'] - 1)}:\n  " + "\n  ".join(rep or ["nothing happened"]))
        show_board(g)
        if a.who and not g["over"]:
            print("\nPass the file on for the next turn.")
            return
        if not g["over"]:
            input("\nPress Enter for the next turn... ")
    print(g.get("result", "Game over"))


if __name__ == "__main__":
    try:
        main()
    except (EOFError, KeyboardInterrupt):
        print("\nStopped. Everything so far is saved; run play again to carry on.")
