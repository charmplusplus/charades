#!/usr/bin/env python3
"""Summary of Anvil stage B part 1 (job 22629172, results section 304).

Reads results.txt (one key=value line per timing run) and prints, per
workload and layout: the median rate of each arm, the spread between reps,
Devastator's committed share, the layout scores of section 303's decision
rule, and Charades / Devastator ratios.  Usage: b1_summary.py [results.txt]
"""
import math
import re
import statistics
import sys
from collections import defaultdict

path = sys.argv[1] if len(sys.argv) > 1 else "results.txt"
runs = defaultdict(list)          # (workload, arm, ppn) -> [rate]
eff = defaultdict(list)           # Devastator committed / executed
for line in open(path):
    kv = dict(re.findall(r"(\w+)=(\S+)", line))
    tag = kv.get("tag", "")
    m = re.fullmatch(r"([gud])_(c|cx|d)(\d+)_r[123]", tag)
    if not m or kv.get("status") != "ok":
        continue
    w, arm, n = m.group(1), m.group(2), int(m.group(3))
    runs[(w, arm, n)].append(float(kv["M_ev_s"]))
    if arm == "d":
        eff[(w, n)].append(int(kv["committed"]) / int(kv["executed"]))

PPNS = [2, 4, 8, 16]
NAMES = {"g": "σ 2,000", "u": "uniform", "d": "dragonfly"}
med = {k: statistics.median(v) for k, v in runs.items()}
spread = {k: max(v) / min(v) for k, v in runs.items()}

print("median M ev/s (max/min of 3 reps)")
for w in "gud":
    for arm in (["c", "cx", "d"] if w == "d" else ["c", "d"]):
        cells = [f"{med[(w, arm, n)]:7.2f} ({spread[(w, arm, n)]:.2f})" for n in PPNS]
        print(f"  {NAMES[w]:10s} {arm:2s} " + " | ".join(cells))

def best_charades(w, n):
    if w == "d":
        return max(med[(w, "c", n)], med[(w, "cx", n)])
    return med[(w, "c", n)]

def scores(rate):
    best = {w: max(rate(w, n) for n in PPNS) for w in "gud"}
    out = {}
    for n in PPNS:
        r = [rate(w, n) / best[w] for w in "gud"]
        out[n] = (r, math.prod(r) ** (1 / 3))
    return out

print("\nlayout score: median / the engine's best median per workload; geometric mean")
sc = {"charades": scores(best_charades), "devastator": scores(lambda w, n: med[(w, "d", n)])}
for eng, s in sc.items():
    for n in PPNS:
        r, gm = s[n]
        print(f"  {eng:10s} {n:2d} x {128 // n - 1:2d}: " + " ".join(f"{x:.3f}" for x in r) + f"  gm {gm:.3f}")

print("\nrule (b): loss summed over both engines at one common layout")
for n in PPNS:
    loss = (1 - sc["charades"][n][1]) + (1 - sc["devastator"][n][1])
    print(f"  {n:2d} x {128 // n - 1:2d}: {loss:.3f}")

print("\nCharades / Devastator at the same layout (Charades: better of htram and direct on dragonfly)")
for w in "gud":
    print(f"  {NAMES[w]:10s} " + " | ".join(f"{best_charades(w, n) / med[(w, 'd', n)]:.2f}" for n in PPNS))

print("\nper PE (M ev/s per PE): Charades / Devastator at the same layout")
for w in "gud":
    print(f"  {NAMES[w]:10s} " + " | ".join(
        f"{best_charades(w, n) / (2 * n * (128 // n - 1)):.3f} / {med[(w, 'd', n)] / (2 * n * (128 // n - 1)):.3f}"
        for n in PPNS))

print("\nDevastator committed / executed (median of 3)")
for w in "gud":
    print(f"  {NAMES[w]:10s} " + " | ".join(f"{statistics.median(eff[(w, n)]):.3f}" for n in PPNS))

print("\nhtram / direct sends on dragonfly")
print("  " + " | ".join(f"{med[('d', 'c', n)] / med[('d', 'cx', n)]:.3f}" for n in PPNS))
