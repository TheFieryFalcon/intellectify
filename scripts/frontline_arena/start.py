"""start.py <game folder> <letter> [choice]: a player's slot or start pick before turn 1 (start.sh waits for their turn).

Exits 3 while it's someone else's pick, and 0 once there is something for this player to read.
"""
import sys, os, json, io, time, contextlib
import gm
f = gm.f
D = os.path.abspath(sys.argv[1]); L = sys.argv[2].upper(); said = (sys.argv[3] if len(sys.argv) > 3 else "").lower()
view = f"{D}/players/{L}_view.txt"
g = json.load(open(f"{D}/game.json")); d = json.load(open(f"{D}/draft.json"))
me = next(i for i, p in enumerate(g["players"]) if p["letter"] == L)
name = lambda p: f"{g['players'][p]['name']} ({g['players'][p]['letter']})"


def save():
    json.dump(d, open(f"{D}/draft.json.tmp", "w")); os.replace(f"{D}/draft.json.tmp", f"{D}/draft.json")


t = f.draft_turn(d)
if t and t[0] == me and said:
    _, what, free = t
    pick = next((x for x in free if said == (str(x + 1) if what == "slot" else x)), None)
    if pick is None:
        print(f"NOT PICKED: '{said}' isn't one of the choices below.")
    else:
        f.draft_pick(d, pick); save()
        print(f"You picked {'slot ' if what == 'slot' else ''}{said}.")
        t = f.draft_turn(d)
        if not t:
            gm.begin(D, d)
if not t:
    if not os.path.exists(view): sys.exit(3)  # the last pick is being written
    time.sleep(1)  # the view may still be being written
    print("Everyone has a start: " + ", ".join(f"{name(p)} {d['homes'][p]}" for p in d["slots"]) + ". Turn 1 is open.")
    print(open(view).read()); sys.exit(0)
if t[0] != me:
    print("WAITING for another player's pick"); sys.exit(3)
_, what, free = t
board = io.StringIO()
with contextlib.redirect_stdout(board):
    f.show_tiles(g) if "tiles" in g["map"] else f.show_board(g)
print(board.getvalue())
print("Rolls, highest first: " + ", ".join(f"{name(p)} {' then '.join(map(str, d['rolls'][p]))}" for p in f.roll_order(d)))
print("Slots: " + ", ".join(f"{i + 1} {name(p) if p is not None else 'free'}" for i, p in enumerate(d["slots"])))
print("Starts:")
for c in d["starts"]:
    print("  " + f.start_facts(g["map"], c) + (f" [TAKEN by {name(d['homes'].index(c))}]" if c in d["homes"] else ""))
print("\nYOUR PICK: " + ("when you choose your start. Slots free: " + ", ".join(str(x + 1) for x in free) if what == "slot"
                         else "your start. Free: " + ", ".join(free)))
