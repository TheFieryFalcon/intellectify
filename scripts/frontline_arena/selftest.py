"""selftest.py [players] [seed] [turns] [map]: play dummy turns through submit.py and gm.py, with no AI players and no tokens.

Checks that a game starts, writes every view, brief and the rules, accepts checklist-valid drafts and resolves turns.
With turns 0 (the default) it plays until the game ends and checks result.json. Runs in a temp folder it then deletes.
"""
import sys, os, json, re, subprocess, tempfile, shutil
A = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(A))
import frontline_play as play
n = int(sys.argv[1]) if len(sys.argv) > 1 else 7
seed = int(sys.argv[2]) if len(sys.argv) > 2 else 1
turns = int(sys.argv[3]) if len(sys.argv) > 3 else 0
chart = sys.argv[4:5]
G = tempfile.mkdtemp(prefix="frontline_selftest_")


def run(*cmd, ok=True):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if ok and r.returncode != 0:
        sys.exit(f"FAILED: {' '.join(cmd)}\n{r.stdout}{r.stderr}")
    return r


try:
    run("python3", f"{A}/gm.py", "new", G, str(seed), str(n), *chart)
    letters = "ABCDEFG"[:n]
    # starts: everyone takes the last choice left, and nobody can pick out of turn
    for _ in range(2 * n):
        d = json.load(open(f"{G}/draft.json")); t = play.draft_turn(d)
        if not t:
            break
        other = letters[(t[0] + 1) % n]
        assert "WAITING" in run("python3", f"{A}/start.py", G, other, "1", ok=False).stdout, "picked out of turn"
        r = run("python3", f"{A}/start.py", G, letters[t[0]], str(t[2][-1] + 1) if t[1] == "slot" else t[2][-1], ok=False)
        assert r.returncode in (0, 3) and "You picked" in r.stdout, f"{letters[t[0]]} couldn't pick:\n{r.stdout}{r.stderr}"
    homes = [p["home"] for p in json.load(open(f"{G}/game.json"))["players"]]
    assert homes == json.load(open(f"{G}/draft.json"))["homes"] and len(set(homes)) == n, f"bad starts {homes}"
    for L in letters:
        assert os.path.getsize(f"{G}/players/{L}_view.txt") > 0, f"no view for {L}"
        b = open(f"{G}/briefs/{L}.md").read()
        assert not re.search(r"\{[A-Z0-9_]+\}", b), f"unfilled placeholder in brief {L}"
        assert f"wait.sh {G} {L}" in b
    rules = open(f"{G}/players/RULES.md").read()
    assert not re.search(r"\{[A-Z0-9_]+\}", rules), "unfilled placeholder in RULES.md"
    played = 0
    while True:
        g = json.load(open(f"{G}/game.json"))
        if g["over"] or (turns and played >= turns):
            break
        for i, p in enumerate(g["players"]):
            L = p["letter"]
            if p.get("out") is not None:
                continue
            v = open(f"{G}/players/{L}_view.txt").read()
            t = re.search(r"\(turn (\d+) of", v).group(1)
            threats = {c: "selftest: hold" for c in re.findall(r"!! Threat to (\w+)", v)}
            mine = [c for c, o in g["owner"].items() if o == i]
            json.dump({"supply": ["3 t"], "orders": [f"place {mine[0]} *"] if mine else [],
                       "checklist": {"threats": threats}, "note": "selftest"}, open(f"{G}/players/{L}_draft.json", "w"))
            open(f"{G}/players/{L}_notes.md", "w").write(
                f"T{t}\nGeography: selftest\nArmies: turn {t}\nDeals: none\nPlan: hold\n")
            r = run("python3", f"{A}/submit.py", G, L, ok=False)
            assert r.returncode == 0 and "Submitted" in r.stdout, f"{L} turn {t} not submitted:\n{r.stdout}"
        before = g["turn"]
        run("python3", f"{A}/gm.py", "resolve", G)
        g = json.load(open(f"{G}/game.json"))
        assert g["over"] or g["turn"] == before + 1, "turn did not advance"
        for L in letters:
            assert os.path.exists(f"{G}/players/{L}_view.txt")
        played += 1
    # a second submit of an unchanged notebook must be refused (the Armies check)
    if not g["over"]:
        L = next(p["letter"] for p in g["players"] if p.get("out") is None)
        json.dump({"orders": []}, open(f"{G}/players/{L}_draft.json", "w"))
        r = run("python3", f"{A}/submit.py", G, L, ok=False)
        assert r.returncode == 1 and "NOT SUBMITTED" in r.stdout, "stale notebook was accepted"
    else:
        res = json.load(open(f"{G}/result.json"))
        assert res["result"] and len(res["standings"]) == n
        print("result:", res["result"], "| ended", res["ended"])
    log = [json.loads(x) for x in open(f"{G}/answers.log")]
    assert len(log) >= played, "answers.log is missing turns"
    print(f"OK: {n} players, seed {seed}, {played} turns resolved, {len(log)} submissions logged")
finally:
    shutil.rmtree(G, ignore_errors=True)
