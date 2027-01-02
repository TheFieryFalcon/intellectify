"""Map queries for players, from public information only (regions, troops, reserves, techs; never Insight or orders).
python3 query.py <game folder> <your letter> <command> ...   Run with no command for help."""
import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # scripts/: the rules
import frontline_play as f
D = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else "."  # the game folder
HELP = """Commands (regions as the map names them, players by letter):
  near <region> [radius]        every region within radius steps (default 2): owner, troops, city/home, steps
  path <from> <to>              shortest route over land for you (Navigation counts if you have it), with owners and troops
  dist <from> <to>              steps between two regions for you
  reach <player> <region> [turns]
                                what that player could bring into the region within 1-3 turns (default 2): each stack
                                and when it can arrive (Cavalry and Post Roads count), plus reserve and the most their
                                Supplies could add (30 a turn) where those can still arrive in time. Ignores fights on
                                the way, so it's an upper bound
  threats [turns]               reach of every rival against each of your cities (default 2 turns)
  battle <attack> <hold> [fort] outcome of one attack against holders (supports already added in); fort = holders 1.5x
  rivals                        each player's cities, regions, reserve, techs, biggest stacks"""

def load():
    return json.load(open(f"{D}/game.json"))

def who(g, x):
    for i, p in enumerate(g["players"]):
        if p["letter"] == x.upper():
            return i
    sys.exit(f"no player {x}")

def region(g, r):
    r = r.lower()
    if r not in g["owner"]:
        sys.exit(f"{r} is not a region (sea, mountain or off the map)")
    return r

def tag(g, r):
    o = g["owner"][r]; P = g["players"]
    s = f"{r} {(P[o]['letter'] if o is not None else '.')}{g['troops'][r]}"
    if r in f.cities(g): s += "*"
    if any(p["home"] == r for p in P): s += "h"
    return s

def steps(g, pid, a):
    d, q = {a: 0}, [a]
    for x in q:
        for y in f.adj(g, pid, x):
            if y not in d:
                d[y] = d[x] + 1; q.append(y)
    return d

def turns_to(g, q, target, max_turns):
    """Fewest turns for an army of q's to reach target from each region, moving as q's techs allow and treating
    regions it has passed as its own (fights on the way ignored)."""
    out = {}
    for start in [r for r, o in g["owner"].items() if o == q]:  # empty regions too: reserve can be placed there
        g2 = dict(g); g2["owner"] = dict(g["owner"])
        seen, front = {start}, {start}
        for t in range(1, max_turns + 1):
            nxt = set()
            for x in front:
                g2["owner"][x] = q
                nxt |= f.reach(g2, q, x)
            nxt -= seen
            if target in nxt:
                out[start] = t; break
            seen |= nxt; front = nxt
            for x in nxt: g2["owner"][x] = q
    return out

MOVE_NOW = getattr(f, "PLACED_CAN_MOVE", True)  # False: reserve placed this turn holds until next turn

def reach_report(g, q, target, n):
    P = g["players"]
    arr = turns_to(g, q, target, n)
    # reserve and Supply can only join if they can be placed somewhere that still arrives in time
    lag = 0 if MOVE_NOW else 1
    soon = [r for r, t in arr.items() if t <= n - lag]
    lines, total = [], 0
    for r, t in sorted(arr.items(), key=lambda x: (x[1], -g["troops"][x[0]])):
        if g["troops"][r]:
            lines.append(f"    {tag(g, r)} in {t} turn{'s' if t > 1 else ''}")
            total += g["troops"][r]
    if soon and not lines:
        lines.append(f"    no stacks, but reserve can be placed on {min(soon, key=arr.get)} and arrive in {min(arr[r] for r in soon) + lag}")
    res = P[q]["reserve"] if soon else 0
    sup = f.PAY[4] * f.QUESTIONS_PER_TURN * (n - lag) if soon else 0
    head = (f"  {P[q]['name']} -> {target} within {n} turn{'s' if n > 1 else ''}: stacks {total}, reserve {res}, "
            + (f"up to {total + res + sup} with {n - lag} full Suppl{'y' if n - lag == 1 else 'ies'}" if sup
               else f"{total} at most: nothing more can arrive in time"))
    return head, lines, total + res + sup

def main():
    if len(sys.argv) < 4:
        print(HELP); return
    g = load(); me = who(g, sys.argv[2]); cmd, a = sys.argv[3], sys.argv[4:]
    P = g["players"]
    if cmd == "near":
        r = region(g, a[0]); rad = int(a[1]) if len(a) > 1 else 2
        d = steps(g, me, r)
        for k in range(rad + 1):
            row = [tag(g, x) for x in sorted(d) if d[x] == k]
            if row: print(f"  {k} step{'s' if k != 1 else ''}: " + ", ".join(row))
    elif cmd in ("path", "dist"):
        x, y = region(g, a[0]), region(g, a[1])
        prev, q = {x: None}, [x]
        for c in q:
            for n in f.adj(g, me, c):
                if n not in prev:
                    prev[n] = c; q.append(n)
        if y not in prev:
            print("  no route over land" + ("" if "Navigation" in P[me]["techs"] else " (Navigation crosses seas)")); return
        route = [y]
        while prev[route[-1]] is not None: route.append(prev[route[-1]])
        route.reverse()
        print(f"  {len(route) - 1} steps" + ("" if cmd == "dist" else ": " + " > ".join(tag(g, r) for r in route)))
    elif cmd == "reach":
        q = who(g, a[0]); r = region(g, a[1]); n = max(1, min(3, int(a[2]) if len(a) > 2 else 2))
        head, lines, _ = reach_report(g, q, r, n)
        print(head); print("\n".join(lines) if lines else "    no stack can get there in time")
    elif cmd == "threats":
        n = max(1, min(3, int(a[0]) if a else 2))
        for c in sorted(c for c in f.cities(g) if g["owner"][c] == me):
            hold = g["troops"][c] * (1.5 if c in g["fort"] else 1)
            print(f"{c} (holds {g['troops'][c]}{', fort' if c in g['fort'] else ''})")
            for q, p in enumerate(P):
                if q == me or p.get("out") is not None or f.allied(g, me, q):
                    continue
                head, lines, worst = reach_report(g, q, c, n)
                if lines:
                    print(("!!" if worst >= hold else "  ") + head[1:]); print("\n".join(lines))
    elif cmd == "battle":
        att, hold = float(a[0]), float(a[1]); mult = 1.5 if len(a) > 2 and a[2].startswith("fort") else 1
        h = hold * mult
        if att > h: print(f"  attack wins, {max(1, int(att - h))} left (holders counted {h:g})")
        elif att < h: print(f"  holders win, {max(1, int(hold - att / mult))} left")
        else: print("  standoff: attackers go back unharmed")
    elif cmd == "rivals":
        for i, p in enumerate(P):
            mine = [r for r, o in g["owner"].items() if o == i]
            cs = [r for r in mine if r in f.cities(g)]
            big = sorted(mine, key=lambda r: -g["troops"][r])[:3]
            print(f"  {p['letter']} {p['name']}: {len(cs)} cities, {len(mine)} regions, reserve {p['reserve']}, "
                  f"techs {', '.join(p['techs']) or 'none'}, biggest " + (", ".join(tag(g, r) for r in big) or "none")
                  + (" (out)" if p.get("out") is not None else ""))
    else:
        print(HELP)

main()
