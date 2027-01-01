"""
Run every question's SymPy `verify` code and print its answers as JSON lines (docs/SPEC.md §11.2).

Convention for a question's `verify` field (Python):

    def answers(**params):
        # params are the variant's parameters ({} for questions without variants)
        return {"a": sympy_value, "b": [x, y], "c": "option-id"}

Values may be SymPy expressions, Matrices (matrix answers), ints, Fractions/Rationals, lists (vectors, lists, sets) or
strings (MCQ option IDs). The Node side (packages/content/src/verify.ts) checks each value
against the question's answer key using the app's own checker.

Trig equations: SymPy's solveset can silently drop roots (for example of 2sin(x)**2 - sin(x) - 1 = 0
or sec(x)**2 - sec(x) - 2 = 0 on [0, 2pi]), and a check that only substitutes the roots found never
notices. Solve a polynomial in sin, cos or sec first and then each basic equation, or count the roots
numerically across the interval, so a missing root fails.

Usage: python3 scripts/verify_questions.py [--only ID,ID,...|-] [PATH ...] > out.jsonl
PATH is a question file or a folder of them (default content/questions). --only limits the run to those question IDs; "-" reads them from standard input, one on each line.
Variants run in parallel, one process per CPU, and print in file order.
"""
import json
import os
import signal
import sys
import traceback
from multiprocessing import Pool
from pathlib import Path

import sympy
import yaml

sys.path.insert(0, str(Path(__file__).parent))
import verify_geometry  # noqa: E402


def to_payload(value):
    if isinstance(value, sympy.MatrixBase):
        # SymPy's default \left[\begin{matrix}…\right] doesn't parse as a matrix in the checker; bmatrix does.
        return {"kind": "latex", "value": sympy.latex(value, mat_str="bmatrix", mat_delim="")}
    if isinstance(value, str):
        return {"kind": "choice", "value": value}
    if isinstance(value, (list, tuple)):
        return {"kind": "list", "value": [sympy.latex(sympy.sympify(v)) for v in value]}
    return {"kind": "latex", "value": sympy.latex(sympy.nsimplify(value) if isinstance(value, float) else sympy.sympify(value))}


# One variant's verify code may run at most this long. A SymPy call that never returns (solve on a sum of
# many absolute values did) would otherwise hang CI for hours with no message.
VARIANT_SECONDS = 120


class VerifyTimeout(Exception):
    pass


def _timed_out(signum, frame):
    raise VerifyTimeout(f"verify code took longer than {VARIANT_SECONDS} s")


def run_variant(task):
    """Run one variant's verify code. Returns its JSON lines and whether it failed."""
    qid, code, index, params = task
    ns = {"sympy": sympy, **{k: getattr(sympy, k) for k in dir(sympy) if not k.startswith("_")}}
    ns.update({k: getattr(verify_geometry, k) for k in dir(verify_geometry) if not k.startswith("_") and k not in ("math", "sympy")})
    signal.signal(signal.SIGALRM, _timed_out)
    signal.alarm(VARIANT_SECONDS)
    try:
        exec(code, ns)
        # Parameters starting with "_" are figure coordinates, not inputs (SPEC §9.3).
        result = ns["answers"](**{k: v for k, v in (params or {}).items() if not k.startswith("_")})
        return [json.dumps({"question": qid, "variant": index, "part": part, **to_payload(value)}) for part, value in result.items()], False
    except Exception:
        return [json.dumps({"question": qid, "variant": 0 if index is None else index, "error": traceback.format_exc(limit=2)})], True
    finally:
        signal.alarm(0)


def tasks(paths, only):
    files = []
    for p in map(Path, paths):
        files += sorted(p.rglob("*.yaml")) if p.is_dir() else [p] if p.exists() else []
    for path in files:
        docs = yaml.safe_load(path.read_text())
        for q in docs if isinstance(docs, list) else [docs]:
            if not q or not q.get("verify") or (only is not None and q["id"] not in only):
                continue
            variants = q.get("variants")
            for i, params in enumerate(variants or [{}]):
                yield (q["id"], q["verify"], i if variants else None, params)


def main(argv) -> int:
    only = None
    if argv[:1] == ["--only"]:
        only = set((sys.stdin.read() if argv[1] == "-" else argv[1].replace(",", "\n")).split())
        argv = argv[2:]
    work = list(tasks(argv or ["content/questions"], only))
    failures = 0
    with Pool(min(os.cpu_count() or 1, max(len(work), 1))) as pool:
        for lines, failed in pool.imap(run_variant, work, chunksize=1):
            failures += failed
            for line in lines:
                print(line)
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
