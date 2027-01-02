"""Game master for an agent Campaign game of 3-7 players (README.md has the steps).

python3 gm.py new <game folder> <seed> <players 3-7> [map]   set up the game, the rules and one brief per player
                                        (map: one of the game's own, such as strait; a random grid without it)
                                        (players then choose their starts with start.sh, and the last pick opens turn 1)
python3 gm.py resolve <game folder>                     resolve the turn once every player has replied
"""
import sys, json, random, builtins, io, os, contextlib
ARENA = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(ARENA))  # scripts/: the rules come from scripts/frontline_play.py
import frontline_play as f
builtins.input = lambda *_: "y"
TURNS = 35
ACC = {1: 0.95, 2: 0.85, 3: 0.70, 4: 0.50}  # an average student, per tier
NAMES = ["Ada", "Bo", "Cal", "Dev", "Eve", "Fin", "Gus"]
ROLES = ["scientist", "warmonger", "schemer"]  # agendas/<role>.md, dealt round the seats: A, D, G scientists...
EXPERT = {"scientist": True, "warmonger": False, "schemer": True}
NOTE = {"scientist": "phase; Insight N; plan", "warmonger": "one-line plan", "schemer": "leader X; plan"}
NUMBER = {3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven"}
SAVE = MSGS = PL = ""


def use(game):
    """Point the module at one game folder."""
    global SAVE, MSGS, PL
    D = os.path.abspath(game)
    SAVE, MSGS, PL = f"{D}/game.json", f"{D}/msgs.json", f"{D}/players"


def load():
    return json.load(open(SAVE)), json.load(open(MSGS))

def view(g, m, pid):
    P = g["players"]; p = P[pid]
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        f.show_board(g, pid)
    lines = [out.getvalue()]
    if g["over"]:
        lines.append("THE GAME IS OVER.")
        return "\n".join(lines)
    if p.get("out") is not None:
        lines.append("YOU ARE OUT OF THE GAME. Stop playing and reply with one word: done.")
        return "\n".join(lines)
    lines.append(f"Your reserve: {p['reserve']} troops. Insight: {p['insight']}. Techs: {', '.join(p['techs']) or 'none'}.")
    lines.append("Your regions and their neighbors (owner letter or . for neutral, troops, * city):")
    for c in sorted(c for c, o in g["owner"].items() if o == pid):
        nb = []
        for n in f.adj(g, pid, c):
            o = g["owner"][n]
            nb.append(f"{n} {P[o]['letter'] if o is not None else '.'}{g['troops'][n]}{'*' if n in f.cities(g) else ''}")
        lines.append(f"  {c} ({g['troops'][c]}{', city' if c in f.cities(g) else ''}): " + ", ".join(nb))
    for pr in [x for x in g["proposals"] if x["to"] == pid]:
        who = P[pr["from"]]["letter"]
        if pr["kind"] == "end":
            lines.append(f"PROPOSAL: {who} proposes ending your alliance ('accept {who}' or 'decline {who}').")
        else:
            ln = f"{pr['len']} turns" if pr["len"] else "until ended"
            lines.append(f"PROPOSAL: {who} offers an alliance: {ln}, stake {pr['stake']} each, Infamy {pr['infamy']} turns "
                         f"('accept {who}', 'decline {who}', or counter with your own 'ally {who} ...').")
    for pr in [x for x in g["proposals"] if x["from"] == pid]:
        lines.append(f"Your offer to {P[pr['to']]['letter']} is waiting for their answer.")
    if g.get("reports"):
        lines.append("Last turn's results (everyone sees these):\n  " + "\n  ".join(g["reports"][-1] or ["nothing happened"]))
    fb = m["feedback"].get(p["letter"], [])
    if fb:
        lines.append("Feedback on your last orders:\n  " + "\n  ".join(fb))
    inbox = m["inbox"].get(p["letter"], [])
    lines.append("Messages to you since your last turn:\n  " + ("\n  ".join(inbox) if inbox else "(none)"))
    return "\n".join(lines)

def write_views(g, m):
    for i, p in enumerate(g["players"]):
        open(f"{PL}/{p['letter']}_view.txt", "w").write(view(g, m, i))
        try: os.remove(f"{PL}/{p['letter']}_reply.json")
        except FileNotFoundError: pass
        if p.get("out") is not None and not g["over"]:
            json.dump({}, open(f"{PL}/{p['letter']}_reply.json", "w"))  # out players send nothing

def resolve():
    g, m = load()
    P = g["players"]; turn = g["turn"]
    replies = {}
    for p in P:
        try:
            replies[p["letter"]] = json.load(open(f"{PL}/{p['letter']}_reply.json"))
        except Exception as e:
            replies[p["letter"]] = {}
            print(f"{p['letter']}: no readable reply ({e})")
    m["feedback"], m["inbox"] = {}, {}
    notes = {}
    for pid, p in enumerate(P):
        L = p["letter"]; r = replies[L]; fb = []
        pend = g["pending"].setdefault(str(pid), {"supply_done": 0, "orders": []})
        rng = random.Random(f"{g['seed']}-{turn}-{L}")
        got = []
        for s in (r.get("supply") or [])[:f.QUESTIONS_PER_TURN]:
            try:
                t, k = int(str(s).split()[0]), str(s).split()[-1].lower()[0]
                assert t in ACC and k in "ti"
            except Exception:
                fb.append(f"supply '{s}' not understood; skipped"); continue
            # luck is rolled twice for half the pay each: the same average, with fewer turns of nothing
            halves = (f.PAY[t] - f.PAY[t] // 2, f.PAY[t] // 2)
            right = [n for n in halves if rng.random() < ACC[t]]
            paid = sum(right)
            p["correct"] += len(right) / 2
            if k == "i": p["insight"] += paid
            else:
                p["reserve"] += paid
                if "Printing Press" in p["techs"]: p["insight"] += paid // 2
            got.append(f"Tier {t} {'Insight' if k == 'i' else 'troops'}: {('wrong', 'half right', 'right')[len(right)]}, +{paid}")
        fb.append("Supply: " + ("; ".join(got) or "none") + f". Reserve after Supply {p['reserve']}, Insight {p['insight']}.")
        pend["supply_done"] = f.QUESTIONS_PER_TURN
        for o in r.get("orders") or []:
            w = str(o).split()
            if not w: continue
            w = [x.lower() if x.lower() in g["owner"] else x for x in w]  # Paris is paris
            try:
                if w[0] == "place" and len(w) == 3:
                    free = f.free_reserve(g, pid, pend)
                    n = free if w[2] == "*" else min(int(w[2]), free)
                    if n <= 0: fb.append(f"[{o}] skipped: no free reserve"); continue
                    w[2] = str(n)
                elif w[0] in ("move", "bomb", "support") and len(w) >= 4:
                    i = 3 if w[0] != "support" else 4
                    free = (f.free_troops(g, pend, w[1]) if hasattr(f, "free_troops")  # newer rules: placed troops hold
                            else g["troops"].get(w[1], 0) + f.placed(pend, w[1]) - f.committed(pend, w[1]))
                    n = free if w[i] == "*" else min(int(w[i]), free)
                    if n <= 0: fb.append(f"[{o}] skipped: no free troops in {w[1]}"); continue
                    w[i] = str(n)
            except (ValueError, IndexError):
                pass
            line = " ".join(w)
            res = f.order(g, pid, pend, line)
            if res != "ok":
                fb.append(f"[{line}] -> {res}")
        pend["submitted"] = True
        m["feedback"][L] = fb
        for to, text in (r.get("messages") or {}).items():
            text = str(text)[:600]
            targets = [q["letter"] for q in P if q["letter"] != L] if to.lower() in ("all", "everyone", "table") else [to.upper()[:1]]
            for t in targets:
                if t in [q["letter"] for q in P] and t != L:
                    m["inbox"].setdefault(t, []).append(f"{L} ({p['name']}){' to everyone' if to.lower() in ('all','everyone','table') else ''}: {text}")
        notes[L] = r.get("note", "")
    rep = f.resolve(g)
    f.save(g, SAVE)
    m["log"].append({"turn": turn, "notes": notes, "report": rep, "feedback": m["feedback"],
                     "messages": {k: v for k, v in m["inbox"].items()}})
    json.dump(m, open(MSGS, "w"), indent=1)
    write_views(g, m)
    print(f"== {f.season(turn)} ==")
    for L in notes: print(f"  {L} note: {notes[L]}")
    for L, fbl in m["feedback"].items():
        for x in fbl[1:]: print(f"  {L} {x}")
    for t, msgs in m["inbox"].items():
        for x in msgs: print(f"  msg -> {t}: {x}")
    print("  RESULTS: " + " | ".join(rep or ["nothing"]))
    print("  " + " ".join(f"{p['letter']}:score {f.score(g, i)} cities {sum(g['owner'][c] == i for c in f.cities(g))} res {p['reserve']} ins {p['insight']} {'/'.join(t[:4] for t in p['techs'])}" for i, p in enumerate(P)))
    if g["over"]: print("GAME OVER:", g["result"])

def fill(text, var):
    for k, v in var.items():
        text = text.replace("{" + k + "}", str(v))
    return text


def map_text(g):
    """What the rules say about the map, and the regions their examples use."""
    m = g["map"]
    if "tiles" not in m:
        return {"MAP_KIND": "a grid map", "R1": "c3", "R2": "d3", "R3": "e2", "BORDERS": "",
                "MAP_RULES": "- Regions are grid cells named column+row (a1, c3...). A region borders the cells directly left, right, above and below it. Diagonals do NOT border.\n"
                             "- `~` sea and `^` mountain cells are not regions. Mountains block. With the Navigation tech, regions on either side of a sea cell border each other."}
    plain = [r for r in m["near"] if r not in m["cities"]]
    site = next(r for r in plain if not any(n in m["cities"] for n in m["near"][r]))
    r1, r2 = next((a, b) for a in plain for b in m["near"][a] if b in plain and site not in (a, b))
    cross = sorted({tuple(sorted((a, b))) for a, l in m["sea"].items() for b in l})
    return {"MAP_KIND": f"the {m['name']} map", "R1": r1, "R2": r2, "R3": site,
            "MAP_RULES": "- Regions are hexagon tiles, each with a name, and border the tiles they share a side with: up to six (left, right, and two above and two below, since every other row sits half a tile across). The full list of borders is at the end.\n"
                         "- `~` water and `^` mountains are not regions, and block. With the Navigation tech, these pairs border each other across the sea: "
                         + ", ".join(f"{a}-{b}" for a, b in cross) + ".",
            "BORDERS": "\n## Every region's borders (* city at the start)\n" + "\n".join(
                f"- {r}{'*' if r in m['cities'] else ''}: " + ", ".join(n + ("*" if n in m["cities"] else "") for n in m["near"][r]) for r in m["near"]) + "\n"}


def setup_files(game, g):
    """RULES.md for everyone and briefs/<L>.md for each player, filled in for this game."""
    P = g["players"]; n = len(P); D = os.path.abspath(game)
    sr = f.tech_cost(g, "Scientific Revolution")
    two = f.SR_CITIES.get(n, 1) > 1
    var = {"N_WORD": NUMBER[n], "ROSTER": ", ".join(f"{p['letter']} {p['name']}" for p in P), "TURNS": TURNS,
           "SR": sr, "A60": sr * 60 // 100, "A80": sr * 80 // 100,
           "SR_EXTRA": " and one other city" if two else "",
           "SR_NOTE": "; on this map a science win also needs one other city at that Fall" if two else "",
           "SEAT_EXTRA": " (on this map, also holding one other city)" if two else "",
           "ARENA": ARENA, "GAME": D, **map_text(g)}
    open(f"{PL}/RULES.md", "w").write(fill(open(f"{ARENA}/rules_template.md").read(), var))
    os.makedirs(f"{D}/briefs", exist_ok=True)
    tmpl = open(f"{ARENA}/brief_template.md").read()
    roles = {}
    for i, p in enumerate(P):
        L, role = p["letter"], ROLES[i % len(ROLES)]
        roles[L] = role
        others = [q for q in P if q is not p]
        names = [f"{q['name']} ({q['letter']})" for q in others]
        msgs = {q["letter"]: "..." for q in others[:2]}; msgs["all"] = "..."
        ex = {"supply": ["3 t"] * f.QUESTIONS_PER_TURN, "orders": ["place <your home> *"], "messages": msgs,
              "checklist": {"threats": {"<city>": f"{others[0]['name']} 30 vs 18: placed 15 here"}}, "note": NOTE[role]}
        pv = dict(var, L=L, NAME=p["name"], OPPONENTS=", ".join(names[:-1]) + " and " + names[-1],
                  EXPERT=" You are an expert strategy player." if EXPERT[role] else "",
                  AGENDA=fill(open(f"{ARENA}/agendas/{role}.md").read(), var), EXAMPLE=json.dumps(ex))
        open(f"{D}/briefs/{L}.md", "w").write(fill(tmpl, pv))
    return roles


def begin(game, draft):
    """Everyone has a start: open turn 1."""
    use(game); D = os.path.abspath(game); meta = json.load(open(f"{D}/meta.json"))
    g = f.new_game(NAMES[:meta["players"]], meta["seed"], TURNS, meta["chart"], draft["homes"]); f.save(g, SAVE)
    P = g["players"]
    with open(f"{D}/log.txt", "a") as log:
        log.write("== Starts ==\n  rolls: " + ", ".join(f"{P[p]['letter']} {'/'.join(map(str, draft['rolls'][p]))}" for p in f.roll_order(draft))
                  + "\n  picked in this order: " + ", ".join(f"{P[p]['letter']} {P[p]['home']}" for p in draft["slots"]) + "\n")
    write_views(g, json.load(open(MSGS)))


def write_result(game, g):
    """result.json: who won, how, when, and every player's final state, for comparing many games."""
    P = g["players"]; meta = json.load(open(f"{os.path.abspath(game)}/meta.json"))
    last = json.load(open(MSGS))["log"][-1]["turn"]  # the turn just played (0-based)
    out = {"seed": g["seed"], "map": g["map"].get("name", "random grid"), "players": len(P), "turns_played": last + 1, "ended": f.season(last),
           "result": g.get("result"),
           "standings": [{"letter": p["letter"], "name": p["name"], "agenda": meta["roles"][p["letter"]], "home": p["home"],
                          "score": f.score(g, i), "cities": sum(g["owner"][c] == i for c in f.cities(g)),
                          "techs": p["techs"], "insight": p["insight"], "out": p.get("out")}
                         for i, p in enumerate(P)]}
    json.dump(out, open(f"{os.path.abspath(game)}/result.json", "w"), indent=1)


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "new" and len(sys.argv) in (5, 6):
        game, seed, n = sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
        if n not in NUMBER:
            sys.exit("players must be 3 to 7")
        if os.path.exists(f"{game}/game.json"):
            sys.exit(f"{game} already holds a game; use a new folder")
        use(game); os.makedirs(PL, exist_ok=True)
        chart = sys.argv[5] if len(sys.argv) == 6 else None
        g = f.new_game(NAMES[:n], seed, TURNS, chart)
        for p in g["players"]:  # nobody has a start yet
            g["owner"][p["home"]], g["troops"][p["home"]], p["home"] = None, f.CITY_STATE_START, None
        g["held_since"] = {}; f.save(g, SAVE)
        draft = f.roll_all(f.new_draft(n, g["map"]["starts"]), random.Random(f"{seed}-starts"))
        json.dump(draft, open(f"{game}/draft.json", "w"))
        m = {"inbox": {}, "feedback": {}, "log": []}; json.dump(m, open(MSGS, "w"))
        roles = setup_files(game, g)
        json.dump({"seed": seed, "map": g["map"].get("name", "random grid"), "chart": chart, "players": n, "roles": roles}, open(f"{game}/meta.json", "w"), indent=1)
        print(f"New game in {os.path.abspath(game)}: seed {seed}, {g['map'].get('name', 'random grid')}, {n} players, "
              + ", ".join(f"{p['letter']} {p['name']} ({roles[p['letter']]}, rolled {'/'.join(map(str, draft['rolls'][i]))})" for i, p in enumerate(g["players"])))
    elif cmd == "resolve" and len(sys.argv) == 3:
        use(sys.argv[2]); resolve()
        g = json.load(open(SAVE))
        if g["over"]:
            write_result(sys.argv[2], g)
    else:
        sys.exit(__doc__)
