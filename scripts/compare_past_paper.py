"""
Check a past paper's marking key against the paper itself before transcribing (SPEC §8.7). Keys reprint the
questions, but sometimes with text cut or reworded, so questions are transcribed from the paper and only
solutions from the key. This lists what to look at:
  - every sentence of the paper whose wording (words only, in order) isn't in the key;
  - the points labels ("(3 marks)") in order, paper against key.
Diagrams, graphs and tables can't be compared as text: take them from the paper.

  pdftotext -layout paper.pdf paper.txt; pdftotext -layout key.pdf key.txt
  python3 scripts/compare_past_paper.py paper.txt key.txt
"""
import re
import sys

NOISE = (
    r"DO NOT WRITE IN THIS AREA AS IT WILL BE CUT OFF|This page has been left blank intentionally|See next page|"
    r"End of (section|questions)|(A )?spare (grid|diagram|set of axes|axes)[^.]*\.( If you need to use it[^.]*\.)?|"
    r"MATHEMATICS SPECIALIST|CALCULATOR-(FREE|ASSUMED)|Supplementary page|Question number:?|Working space for question|"
    r"Question \d+ \(continued\)"
)


def body(path: str) -> str:
    s = open(path, encoding="utf-8", errors="replace").read()
    start = re.search(r"\n\s*Question 1\b|\n\s*Question [0-9]+\s+\(\d+ marks?\)", s)
    s = s[start.start():] if start else s
    s = re.split(r"ACKNOWLEDGEMENTS|This document – apart from|This document - apart from", s)[0]
    return re.sub(NOISE, " ", s, flags=re.I)


def words(s: str) -> list[str]:
    return [w.lower() for w in re.findall(r"[A-Za-z]{2,}", s)]


def points(path: str) -> list[str]:
    s = open(path, encoding="utf-8", errors="replace").read()
    return re.findall(r"\((\d+) marks?\)", s)


def main(paper_path: str, key_path: str) -> None:
    key = " ".join(words(body(key_path)))
    missing = 0
    for sent in re.split(r"(?<=[.?:])\s+|\n\s*\n", body(paper_path)):
        w = words(sent)
        if len(w) < 5 or " ".join(w) in key:
            continue
        half = len(w) // 2
        if " ".join(w[:half]) in key and " ".join(w[half:]) in key:
            continue
        missing += 1
        print("  not in key:", re.sub(r"\s+", " ", sent).strip()[:220])
    print(f"{missing} sentences to check by eye (math layout often splits them; grep a phrase to confirm)")
    p, k = points(paper_path), points(key_path)
    print("points labels: same" if p == k else f"points labels differ:\n  paper: {' '.join(p)}\n  key:   {' '.join(k)}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
