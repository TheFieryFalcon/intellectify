#!/usr/bin/env python3
"""Write packages/game/test/parity.json: whole Change of State games played by the prototype's rules
(scripts/frontline_play.py), for packages/game/test/parity.test.ts to replay and compare turn by turn.

The players here are random on purpose: they attack, support, bombard, ally, and betray far more than people do, to
reach every rule. Run it again after changing a rule in the prototype:

    python3 scripts/frontline_fixture.py

Timing differs in one place: the package starts an alliance, or ends one by agreement, when the turn resolves, and the
prototype does it at once. So both happen here after everyone's orders, and a new alliance's last turn moves on by one.
"""

from __future__ import annotations

import json
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import frontline_play as F  # noqa: E402

F.yes = lambda _prompt: True  # breaking an alliance asks first

OUT = os.path.join(F.ROOT, "packages", "game", "test", "parity.json")
# players, seed, and the game's own map if not a random grid: between them, every kind of win but last. Grids never
# have room for a colony, so one game is on Strait.
GAMES = [(3, 4), (4, 3), (4, 21, "strait"), (5, 24), (6, 3), (7, 16)]
WANTS = ["Embassies", "Navigation", "Cavalry", "Printing Press", "Cannon", "Star Forts", "Colonies", "Post Roads"]


def play(players: int, seed: int, chart: str | None = None) -> dict:
    rng = random.Random(f"{players}-{seed}")
    g = F.new_game(list("ABCDEFG"[:players]), seed, 35, chart)
    m = g["map"]
    start = {"near": m["near"], "sea": m["sea"], "cities": list(m["cities"]), "homes": [p["home"] for p in g["players"]]}
    scholar = [rng.random() < 0.35 for _ in range(players)]
    turns = []
    while not g["over"]:
        turns.append(one_turn(g, rng, scholar))
    return {"players": players, "seed": seed, **start, "turns": turns, "result": result_of(g)}


def one_turn(g: dict, rng: random.Random, scholar: list[bool]) -> dict:
    P, owner, troops, near = g["players"], g["owner"], g["troops"], g["map"]["near"]
    live = [i for i, p in enumerate(P) if p["out"] is None]
    pend = {i: {"supply_done": F.QUESTIONS_PER_TURN, "orders": []} for i in live}
    log = {"answers": {}, "orders": {i: [] for i in live}, "ends": [], "deals": []}
    diplomats = [i for i in live if "Embassies" in P[i]["techs"]]

    def give(i: int, line: str, entry: list) -> bool:
        ok = F.order(g, i, pend[i], line)
        done = ok == "ok" or ok.startswith(("researched", "your cities", "alliance broken"))
        if done:
            log["orders"][i].append(entry)
        return done

    for i in live:
        p = P[i]
        log["answers"][i] = []
        for _ in range(F.QUESTIONS_PER_TURN):
            tier, right = rng.choice([2, 3, 4, 4]), rng.random() < 0.8
            pays = "insight" if rng.random() < (0.8 if scholar[i] else 0.3) else "troops"
            log["answers"][i].append([tier, pays, right])
            if right:
                p["correct"] += 1
                if pays == "insight":
                    p["insight"] += F.PAY[tier]
                else:
                    p["reserve"] += F.PAY[tier]
                    p["insight"] += F.PAY[tier] // 2 if "Printing Press" in p["techs"] else 0
        if g["turn"] == 1 and scholar[i]:
            give(i, "income insight", ["income", "insight"])
        give(i, "tech Scientific Revolution", ["tech", "Scientific Revolution"])
        if not (scholar[i] and "Printing Press" in p["techs"]):
            for t in ["Printing Press"] if scholar[i] else rng.sample(WANTS, 3):
                give(i, f"tech {t}", ["tech", t])
        act(g, rng, i, pend, give, scholar[i])

    # breaks, and attacks on the former ally the same turn
    broke = set()
    for al in list(g["alliances"]):
        if rng.random() < 0.2:
            i, j = rng.sample([al["a"], al["b"]], 2)
            give(i, f"break {P[j]['letter']}", ["break", j])
            broke |= {i, j}
            for c in [c for c, o in owner.items() if o == i]:
                for t in near[c]:
                    n = F.free_troops(g, pend[i], c)
                    if owner[t] == j and n > 0:
                        give(i, f"move {c} {t} {n}", ["move", c, t, n])

    for a in diplomats:
        for b in diplomats:
            if a < b and not {a, b} & broke and not F.ally_blocked(g, a, b) and rng.random() < 0.3:
                ln, stake, inf = rng.choice([0, 2, 3, 5]), rng.randint(0, 4), rng.randint(0, 6)
                if F.free_reserve(g, b, pend[b]) >= stake and F.order(g, a, pend[a], f"ally {P[b]['letter']} {ln} {stake} {inf}").startswith("proposed"):
                    assert F.order(g, b, pend[b], f"accept {P[a]['letter']}") == "allied"
                    if ln:
                        g["alliances"][-1]["ends"] += 1
                    log["deals"].append([a, b, ln or None, stake, inf])
    fresh = {(d[0], d[1]) for d in log["deals"]}
    for al in list(g["alliances"]):
        if (al["a"], al["b"]) not in fresh and rng.random() < 0.05:
            F.order(g, al["a"], pend[al["a"]], f"end {P[al['b']]['letter']}")
            F.order(g, al["b"], pend[al["b"]], f"accept {P[al['a']]['letter']}")
            log["ends"].append([al["a"], al["b"]])

    g["pending"] = {str(i): pend[i] for i in rng.sample(live, len(live))}  # submitted in any order
    F.resolve(g)
    log["after"] = digest(g)
    return log


def act(g: dict, rng: random.Random, i: int, pend: dict, give, careful: bool) -> None:
    P, owner, troops = g["players"], g["owner"], g["troops"]
    mine = [c for c, o in owner.items() if o == i]
    live = [j for j, p in enumerate(P) if p["out"] is None]
    for c in rng.sample(mine, len(mine)):
        if rng.random() < 0.3:
            give(i, f"fort {c}", ["fort", c])
        if rng.random() < 0.3:
            give(i, f"colony {c}", ["colony", c])
    if rng.random() < 0.15:
        j, n = rng.choice(live), rng.randint(1, 5)
        give(i, f"gift {P[j]['letter']} {n}", ["gift", j, n])
    free = F.free_reserve(g, i, pend[i])
    if free > 0:
        c = P[i]["home"] if careful and owner[P[i]["home"]] == i else rng.choice(mine)
        n = free if rng.random() < 0.7 else rng.randint(1, free)
        give(i, f"place {c} {n}", ["place", c, n])
    for c in rng.sample(mine, len(mine)):
        if careful and c == P[i]["home"] and rng.random() < 0.9:
            continue
        for _ in range(rng.choice([1, 1, 2])):
            n = F.free_troops(g, pend[i], c)
            if n < 1:
                break
            k = n if rng.random() < 0.6 else rng.randint(1, n)
            reach, next_door = sorted(F.reach(g, i, c)), sorted(F.adj(g, i, c))
            roll = rng.random()
            if roll < 0.55 and reach:
                weak = [t for t in reach if owner[t] != i and troops[t] < k]
                t = rng.choice(weak or reach)
                give(i, f"move {c} {t} {k}", ["move", c, t, k])
            elif roll < 0.8 and next_door:
                t, w = rng.choice(next_door), rng.choice(live)
                give(i, f"support {c} {t} {P[w]['letter']} {k}", ["support", c, t, k, w])
            elif next_door:
                t = rng.choice(next_door)
                give(i, f"bomb {c} {t} {k}", ["bombard", c, t, k])


def digest(g: dict) -> dict:
    P, regions = g["players"], sorted(g["owner"])
    return {
        "owner": "".join("." if g["owner"][c] is None else str(g["owner"][c]) for c in regions),
        "troops": [g["troops"][c] for c in regions],
        "reserve": [p["reserve"] for p in P],
        "insight": [p["insight"] for p in P],
        "techs": [len(p["techs"]) for p in P],
        "alert": [p["alert"] for p in P],
        "out": [p["out"] for p in P],
        "score": [F.score(g, i) for i in range(len(P))],
        "cities": len(F.cities(g)),
        "forts": sorted(g["fort"]),
        "strikes": {c: g["strike"][c] for c in sorted(g["strike"])},
        "allies": sorted(sorted([a["a"], a["b"]]) for a in g["alliances"]),
    }


def result_of(g: dict) -> dict:
    text = g["result"]
    how = ("science" if text.endswith("wins by science") else "fallen" if "fallen science city" in text
           else "outright" if "outright" in text else "last" if "everyone else is out" in text else "score")
    return {"how": how, "winner": "ABCDEFG".index(text[0])}


def rules() -> dict:
    return {"points": F.POINTS, "pay": F.PAY, "questions": F.QUESTIONS_PER_TURN, "techs": {n: [c, need] for n, (c, need, _) in F.TECHS.items()},
            "fort": F.FORT_COST, "colony": [F.COLONY_COST, F.MAX_COLONIES], "gift": F.GIFT_CAP,
            "betrayal": [round(F.BETRAYAL_FIRST * 100), round(F.INFAMY_MULT * 100)],
            "science": {str(n): [c, F.SR_CITIES.get(n, 1)] for n, c in F.SR_COST.items()}, "alerts": list(F.SR_ALERTS),
            "fallenFalls": F.SEAT_FALLS,
            "cityState": [F.CITY_STATE_START, F.CITY_STATE_GROWTH, F.CITY_STATE_MAX, F.CITY_STATE_ARM]}


def main() -> None:
    games = [play(*x) for x in GAMES]
    with open(OUT, "w") as f:  # a line a turn, so a change shows in a diff
        f.write('{"rules": ' + json.dumps(rules()) + ',\n"games": [\n')
        for k, x in enumerate(games):
            turns = x.pop("turns")
            f.write(json.dumps(x)[:-1] + ', "turns": [\n' + ",\n".join(json.dumps(t, separators=(",", ":")) for t in turns)
                    + "\n]}" + (",\n" if k < len(games) - 1 else "\n"))
        f.write("]}\n")
    for x in games:
        print(x["players"], "players, seed", x["seed"], x["result"])


if __name__ == "__main__":
    main()
