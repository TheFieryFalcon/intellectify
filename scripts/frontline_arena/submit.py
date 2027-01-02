"""submit.py <game folder> <letter>: check a player's draft against the turn checklist, then submit it as their reply."""
import sys, json, os, re
D = os.path.abspath(sys.argv[1]); P = f"{D}/players"
L = sys.argv[2].upper()
view, draft, reply, notes = (f"{P}/{L}_view.txt", f"{P}/{L}_draft.json", f"{P}/{L}_reply.json", f"{P}/{L}_notes.md")
last = f"{D}/.{L}_notes_last.md"  # the notebook as last submitted (not a player file)
HEADS = ("Geography:", "Armies:", "Deals:", "Plan:")
MAX_LINES = 25
if os.path.exists(reply):
    sys.exit(0)  # already submitted (or out): just wait
if not os.path.exists(view):
    print(f"NOT SUBMITTED: the game hasn't started; choose your start first (start.sh)"); sys.exit(1)
v = open(view).read()
m = re.search(r"\(turn (\d+) of", v)
turn = int(m.group(1)) if m else 0
problems = []
try:
    r = json.load(open(draft))
except FileNotFoundError:
    print(f"NOT SUBMITTED: write your orders to {draft} first"); sys.exit(1)
except Exception as e:
    print(f"NOT SUBMITTED: {draft} isn't valid JSON ({e})"); sys.exit(1)


def section(lines, head):
    """The lines under a heading, up to the next heading."""
    out, on = [], False
    for ln in lines:
        if any(ln.startswith(h) for h in HEADS):
            on = ln.startswith(head)
            if on: out.append(ln[len(head):].strip())
            continue
        if on: out.append(ln.strip())
    return [x for x in out if x]


lines = open(notes).read().splitlines() if os.path.exists(notes) else []
if not lines or f"T{turn}" not in lines[0].replace(" ", ""):
    problems.append(f"notebook: rewrite {notes} this turn, with 'T{turn}' on its first line")
if len(lines) > MAX_LINES:
    problems.append(f"notebook: {len(lines)} lines; cut it to {MAX_LINES} by rewriting, not appending")
for h in HEADS:
    if not section(lines, h):
        problems.append(f"notebook: needs a '{h}' heading with something under it")
prev = open(last).read().splitlines() if os.path.exists(last) else []
if prev and section(lines, "Armies:") and section(lines, "Armies:") == section(prev, "Armies:"):
    problems.append("notebook: Armies is unchanged from last turn; update every rival's stacks and reserves from this view")
answers = (r.get("checklist") or {}).get("threats") or {}
threatened = sorted(set(re.findall(r"!! Threat to (\w+)", v)))
for c in threatened:
    if not str(answers.get(c, "")).strip():
        problems.append(f"threat: {c} is marked !!; add checklist.threats.{c} saying what you do about it")
if problems:
    print("NOT SUBMITTED. Fix these, then run wait.sh again:\n  " + "\n  ".join(problems)); sys.exit(1)
with open(f"{D}/answers.log", "a") as f:  # audit trail: threats shown, answers given, notebook size
    f.write(json.dumps({"turn": turn, "player": L, "threatened": threatened, "answers": answers,
                        "note": r.get("note", ""), "notebook_lines": len(lines)}) + "\n")
with open(last, "w") as f:
    f.write("\n".join(lines))
os.replace(draft, reply)
print(f"Submitted turn {turn}.")
