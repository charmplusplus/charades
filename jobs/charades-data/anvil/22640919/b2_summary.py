#!/usr/bin/env python3
"""Summary of Anvil stage B part 2 (job 22640919, design section 306).

Reads results.txt (one key=value line per run, in run order) and prints:
  - counts per workload and arm,
  - the median rate of every cell with its spread (max/min of 3 reps),
  - runs below 0.80 of their cell's median, with their place in run order,
  - each engine's best fixed W and whether it sits at a grid edge,
  - Charades' controller / its best fixed W,
  - Devastator 32 x 3 / 16 x 7 and section 303's geometric-mean layout rule,
  - Charades / Devastator and Charades / ROSS,
  - htram / direct sends,
  - part 1 (job 22629172) cells repeated here.
Usage: b2_summary.py [results.txt]
"""
import math
import re
import statistics
import sys
from collections import defaultdict

path = sys.argv[1] if len(sys.argv) > 1 else "results.txt"
runs = defaultdict(list)      # (workload, arm, setting) -> [(order, rate)]
counts = defaultdict(set)     # (workload, arm) -> committed values
order = 0
for line in open(path):
    kv = dict(re.findall(r"(\w+)=(\S+)", line))
    m = re.fullmatch(r"([gud])_(c|cx|d16|d32|r)_(\w+?)_r([123])", kv.get("tag", ""))
    if not m:
        continue
    order += 1
    if kv.get("status") != "ok":
        print("not ok:", line.strip())
        continue
    w, arm, s = m.group(1), m.group(2), m.group(3)
    runs[(w, arm, s)].append((order, float(kv["M_ev_s"])))
    counts[(w, arm)].add(int(kv["committed"]))

NAMES = {"g": "σ 2,000", "u": "uniform", "d": "dragonfly"}
ARMS = {"c": "Charades htram", "cx": "Charades direct", "d16": "Devastator 16x7",
        "d32": "Devastator 32x3", "r": "ROSS"}
med = {k: statistics.median(r for _, r in v) for k, v in runs.items()}
spr = {k: max(r for _, r in v) / min(r for _, r in v) for k, v in runs.items()}


def wkey(s):
    return int(s[1:]) if s.startswith("w") else -1


def settings(w, arm):
    return sorted({s for (ww, a, s) in runs if ww == w and a == arm}, key=lambda s: (wkey(s), s))


print(f"runs read: {order}")
print("\ncounts (committed events; one value per workload and arm expected)")
for w in "gud":
    for arm in ARMS:
        if (w, arm) in counts:
            print(f"  {NAMES[w]:10s} {ARMS[arm]:16s} {sorted(counts[(w, arm)])}")

print("\nmedian M ev/s (max/min of 3 reps; * marks spread above 1.10); higher is better")
for w in "gud":
    for arm in ARMS:
        cells = [f"{s}={med[(w, arm, s)]:.1f}({spr[(w, arm, s)]:.2f}{'*' if spr[(w, arm, s)] > 1.10 else ''})"
                 for s in settings(w, arm)]
        if cells:
            print(f"  {NAMES[w]:10s} {ARMS[arm]:16s} " + "  ".join(cells))

print("\nruns below 0.80 of their cell's median (run number in order of 1..N)")
low = []
for k, v in runs.items():
    for o, r in v:
        if r < 0.80 * med[k]:
            low.append((o, k, r, med[k]))
for o, k, r, m in sorted(low):
    print(f"  run {o:3d}  {NAMES[k[0]]:10s} {ARMS[k[1]]:16s} {k[2]:7s} {r:7.2f} vs median {m:7.2f} ({r / m:.2f})")
n_cells = len(runs)
n_wide = sum(1 for k in runs if spr[k] > 1.10)
print(f"  cells with spread above 1.10: {n_wide} of {n_cells}")


def best_fixed(w, arm):
    ss = [s for s in settings(w, arm) if s.startswith("w")]
    b = max(ss, key=lambda s: med[(w, arm, s)])
    edge = b in (ss[0], ss[-1])
    return b, med[(w, arm, b)], edge, ss


print("\nbest fixed W per engine layout (edge = best at the grid's end)")
best = {}
for w in "gud":
    for arm in ("c", "cx", "d16", "d32"):
        ss = [s for s in settings(w, arm) if s.startswith("w")]
        if len(ss) < 2:
            continue
        b, r, edge, ss = best_fixed(w, arm)
        best[(w, arm)] = (b, r)
        i = ss.index(b)
        nb = [f"{s} {med[(w, arm, s)] / r:.3f}" for s in ss[max(0, i - 1):i + 2] if s != b]
        print(f"  {NAMES[w]:10s} {ARMS[arm]:16s} best {b:7s} {r:7.2f}{'  EDGE' if edge else ''}   neighbours: {', '.join(nb)}")

print("\nCharades controller / its best fixed W (htram)")
for w in "gud":
    b, r = best[(w, "c")]
    print(f"  {NAMES[w]:10s} {med[(w, 'c', 'mb0')]:7.2f} / {r:7.2f} ({b}) = {med[(w, 'c', 'mb0')] / r:.3f}")

print("\nDevastator 32 x 3 / 16 x 7, each at its best fixed W; section 303's rule")
ratio = {}
for w in "gud":
    ratio[w] = best[(w, "d32")][1] / best[(w, "d16")][1]
    print(f"  {NAMES[w]:10s} {best[(w, 'd32')][1]:7.2f} / {best[(w, 'd16')][1]:7.2f} = {ratio[w]:.3f}")
for arm in ("d16", "d32"):
    sc = [best[(w, arm)][1] / max(best[(w, 'd16')][1], best[(w, 'd32')][1]) for w in "gud"]
    print(f"  {ARMS[arm]:16s} scores " + " ".join(f"{x:.3f}" for x in sc) + f"  gm {math.prod(sc) ** (1 / 3):.3f}")
print("  per worker (M ev/s per worker), best W: " + "; ".join(
    f"{NAMES[w]} {best[(w, 'd16')][1] / 224:.3f} vs {best[(w, 'd32')][1] / 192:.3f}" for w in "gud"))


def dev_best(w):
    return max((best[(w, a)][1], a) for a in ("d16", "d32"))


def charades_best(w):
    cands = [(best[(w, "c")][1], "htram " + best[(w, "c")][0])]
    if (w, "cx") in best:
        cands.append((best[(w, "cx")][1], "direct " + best[(w, "cx")][0]))
    return max(cands)


print("\nCharades / Devastator, each at its best layout and best fixed W (higher is better for Charades)")
for w in "gud":
    cr, cs = charades_best(w)
    dr, da = dev_best(w)
    ctl = med[(w, "c", "mb0")]
    print(f"  {NAMES[w]:10s} {cr:7.2f} ({cs}) / {dr:7.2f} ({ARMS[da]} {best[(w, da)][0]}) = {cr / dr:.3f};"
          f"  controller / Devastator best {ctl / dr:.3f}")

print("\nROSS (median M ev/s); Charades best fixed / ROSS best")
for w in "gud":
    ss = settings(w, "r")
    rb = max(ss, key=lambda s: med[(w, "r", s)])
    line = "  ".join(f"{s} {med[(w, 'r', s)]:.2f}" for s in ss)
    extra = ""
    if "cons" in ss:
        extra = f"; cons / best {med[(w, 'r', 'cons')] / med[(w, 'r', rb)]:.3f}"
    spread_opt = max(med[(w, 'r', s)] for s in ss if s.startswith('opt')) / min(med[(w, 'r', s)] for s in ss if s.startswith('opt'))
    print(f"  {NAMES[w]:10s} {line}; best {rb}; optimistic max/min {spread_opt:.3f}{extra};"
          f" Charades / ROSS {charades_best(w)[0] / med[(w, 'r', rb)]:.2f}")

print("\nhtram / direct sends")
for w in "gu":
    print(f"  {NAMES[w]:10s} W 400: {med[(w, 'c', 'w400')] / med[(w, 'cx', 'w400')]:.3f}")
print("  dragonfly  " + "  ".join(f"{s} {med[('d', 'c', s)] / med[('d', 'cx', s)]:.3f}" for s in settings("d", "cx")))

print("\npart 1 (job 22629172) cells repeated here: this job / part 1")
P1 = {("g", "c", "w400"): 200.86, ("u", "c", "w400"): 167.06, ("d", "c", "w10000"): 142.25,
      ("d", "cx", "w10000"): 141.90, ("g", "d16", "w1000"): 206.62, ("u", "d16", "w1000"): 163.57,
      ("d", "d16", "w20000"): 177.38}
for k, v in P1.items():
    print(f"  {NAMES[k[0]]:10s} {ARMS[k[1]]:16s} {k[2]:7s} {med[k]:7.2f} / {v:7.2f} = {med[k] / v:.3f}")
