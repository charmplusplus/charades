#!/usr/bin/env python3
"""Summary of job DL (Stampede3, Devastator's process layout at 2 nodes;
results section 306's companion, design in section 305).

Usage: dl_summary.py <job dir>   (holds deva_results.txt and apps_results.txt)
Prints counts per workload and layout, the median rate per layout and window
with the spread between reps, each layout's best window, the best layout over
2 x 23, per-worker rates, and 2 x 23 against F1's or F5's 2-node median.
"""
import re
import statistics
import sys
from collections import defaultdict

d = sys.argv[1] if len(sys.argv) > 1 else "."
LAYOUTS = ["2x23", "4x11", "6x7", "8x5"]
WORKERS = {"2x23": 46, "4x11": 44, "6x7": 42, "8x5": 40}          # per node
ORDER = ["g100", "g500", "g1000", "g2000", "g4000", "uni", "l10g500", "l10g2000", "df", "tr"]
NAME = {"g100": "σ 100", "g500": "σ 500", "g1000": "σ 1,000", "g2000": "σ 2,000", "g4000": "σ 4,000",
        "uni": "uniform", "l10g500": "lookahead 10, σ 500", "l10g2000": "lookahead 10, σ 2,000",
        "df": "dragonfly", "tr": "traffic"}
# F1's and F5's 2-node Devastator medians at 2 x 23 (best W), M ev/s, and counts
F1 = {"g100": 84.8, "g500": 74.9, "g1000": 66.2, "g2000": 50.1, "g4000": 40.8, "uni": 39.1,
      "l10g500": 73.6, "l10g2000": 48.0, "df": 62.6, "tr": 114.4}
F1N = {"g100": 361890620, "g500": 361889760, "g1000": 361892642, "g2000": 361891283, "g4000": 361889243,
       "uni": 361891305, "l10g500": 453283257, "l10g2000": 453282851, "df": 763505232, "tr": 1131048282}

rate = defaultdict(list)     # (wl, layout, w) -> [M ev/s]
counts = defaultdict(set)    # (wl, layout) -> {committed}
eff = defaultdict(list)      # (wl, layout, w) -> [committed / executed]

def kv(line):
    return dict(re.findall(r"(\w+)=(\S+)", line))

for line in open(f"{d}/deva_results.txt"):
    v = kv(line)
    m = re.fullmatch(r"(\w+?)_(\d+x\d+)_w(\d+)_r[123]", v.get("label", ""))
    if not m or v.get("status") != "ok" or "committed_per_s" not in v:
        continue
    k = (m.group(1), m.group(2), int(m.group(3)))
    rate[k].append(float(v["committed_per_s"]) / 1e6)
    counts[k[:2]].add(int(v["committed"]))
    eff[k].append(int(v["committed"]) / int(v["executed"]))
for line in open(f"{d}/apps_results.txt"):
    v = kv(line)
    m = re.fullmatch(r"(df|tr)_(\d+x\d+)_w(\d+)_r[123]", v.get("label", ""))
    if not m or v.get("status") != "ok":
        continue
    k = (m.group(1), m.group(2), int(m.group(3)))
    rate[k].append(float(v["M_ev_s"]))
    counts[k[:2]].add(int(v["committed"]))
    eff[k].append(int(v["committed"]) / int(v["executed"]))

med = {k: statistics.median(v) for k, v in rate.items()}
print("counts per workload and layout (one value each; 2 x 23 against F1/F5):")
for wl in ORDER:
    cells = []
    for lay in LAYOUTS:
        c = counts[(wl, lay)]
        tag = ""
        if lay == "2x23":
            tag = " = F1/F5" if c == {F1N[wl]} else " != F1/F5"
        cells.append(f"{lay}: {len(c)} value{'s' if len(c) != 1 else ''}{tag}")
    print(f"  {NAME[wl]:22s} " + "; ".join(cells))

print("\nmedian M ev/s per layout and window (max/min of the 3 reps); * = layout's best window")
best = {}
for wl in ORDER:
    print(f"  {NAME[wl]}")
    for lay in LAYOUTS:
        ws = sorted(w for (a, b, w) in med if a == wl and b == lay)
        bw = max(ws, key=lambda w: med[(wl, lay, w)])
        best[(wl, lay)] = (bw, med[(wl, lay, bw)])
        cells = []
        for w in ws:
            r = rate[(wl, lay, w)]
            cells.append(f"W {w}: {med[(wl, lay, w)]:7.2f} ({max(r) / min(r):.2f}){'*' if w == bw else ' '}")
        print(f"    {lay:5s} " + "  ".join(cells))

print("\nbest per layout ÷ 2 x 23 at its best W (higher: smaller processes help Devastator)")
print(f"  {'workload':22s} {'2x23 best':>16s} " + " ".join(f"{l:>14s}" for l in LAYOUTS[1:]) + "   best layout   control: 2x23 ÷ F1/F5")
for wl in ORDER:
    b0w, b0 = best[(wl, "2x23")]
    cells = []
    for lay in LAYOUTS[1:]:
        bw, b = best[(wl, lay)]
        cells.append(f"{b / b0:6.3f} (W {bw:>5d})")
    bl = max(LAYOUTS, key=lambda l: best[(wl, l)][1])
    print(f"  {NAME[wl]:22s} {b0:7.2f} (W {b0w:>5d}) " + " ".join(f"{c:>14s}" for c in cells) +
          f"   {bl:>5s} ({best[(wl, bl)][1] / b0:.3f})   {b0 / F1[wl]:.3f}")

print("\nper-worker rate at each layout's best W (M ev/s per worker; 2 nodes)")
for wl in ORDER:
    print(f"  {NAME[wl]:22s} " + "  ".join(f"{lay} {best[(wl, lay)][1] / (2 * WORKERS[lay]):.3f}" for lay in LAYOUTS))

print("\ncommitted ÷ executed at each layout's best W (median)")
for wl in ORDER:
    print(f"  {NAME[wl]:22s} " + "  ".join(
        f"{lay} {statistics.median(eff[(wl, lay, best[(wl, lay)][0])]):.3f}" for lay in LAYOUTS))
