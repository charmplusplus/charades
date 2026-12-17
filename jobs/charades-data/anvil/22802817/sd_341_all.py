#!/usr/bin/env python3
"""§341: per-process page faults and system time in every SD Charades run.

usage: sd_341_all.py <SD folder (copy of $P/SD_22802817)>
Reads each run's trace/<node>.tgz in place (gvt_waves_<process>.csv), sums each
process's minor faults, involuntary switches, user and system time over the run
(the start-up row left out), finds the last process in each wave, and joins the
run's rate and the sampler's irq jiffies per second per node.
"""
import csv, io, os, re, sys, tarfile, statistics as st

D = sys.argv[1]
sys.argv = [sys.argv[0], D, "none"]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sd_341.py")).read().split('if "runs" in SECTIONS')[0])
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sd_341.py")).read()
exec(src[src.index("def load_samples"):src.index('if "counters" in SECTIONS')])

HEAVY = 100000  # minor faults per process per run; normal processes take 8,000-60,000

out = []
for r in sorted(C, key=lambda r: r["start"]):
    procs = {}
    for h in PAIRS[r["pair"]]:
        f = os.path.join(D, "n2", "charades", r["tag"], "trace", h + ".tgz")
        with tarfile.open(f) as tf:
            for m in tf.getmembers():
                b = os.path.basename(m.name)
                if b.startswith("gvt_waves_") and b.endswith(".csv"):
                    p = int(b[len("gvt_waves_"):-4])
                    rows = list(csv.DictReader(io.TextIOWrapper(tf.extractfile(m))))
                    procs[p] = (h, [{k: float(v) for k, v in x.items()} for x in rows])
    n = min(len(x) for _, x in procs.values())
    last = {p: 0 for p in procs}
    for i in range(2, n):
        last[max(procs, key=lambda p: procs[p][1][i]["last_s"])] += 1
    tot = {p: dict(mf=sum(x["minflt"] for x in rs[1:]), sy=sum(x["stime_us"] for x in rs[1:]) / 1e6,
                   cs=sum(x["nivcsw"] for x in rs[1:]), node=h) for p, (h, rs) in procs.items()}
    heavy = sorted(p for p in tot if tot[p]["mf"] > HEAVY)
    heavy_last = sum(last[p] for p in heavy) / max(1, n - 2)
    irq = {}
    for h in PAIRS[r["pair"]]:
        a, b = window(h, r["start"], r["end"])
        ca = [int(v) for v in a[1]["cpu"].split(",")]
        cb = [int(v) for v in b[1]["cpu"].split(",")]
        irq[h] = (cb[5] - ca[5]) / (b[0] - a[0])
    hn = {h: sum(1 for p in heavy if tot[p]["node"] == h) for h in PAIRS[r["pair"]]}
    out.append((r, heavy, heavy_last, tot, irq, hn))
    print(f"{r['tag']:9s} {'SLOW' if r['slow'] else '    '} {r['rate']:7.2f}  heavy {len(heavy):2d} "
          f"({', '.join(f'{h} {hn[h]}' for h in hn)})  last-in-wave share of heavy {heavy_last:.2f}  "
          f"max minflt {max(t['mf'] for t in tot.values()):7.0f}  sum sys {sum(t['sy'] for t in tot.values()):6.1f} s  "
          f"irq {' / '.join(f'{irq[h]:.0f}' for h in irq)}")

print("== summary")
for lab, f in (("slow", True), ("normal", False)):
    xs = [o for o in out if o[0]["slow"] == f]
    nh = [len(o[1]) for o in xs]
    print(f"  {lab} ({len(xs)}): runs with a heavy process {sum(1 for k in nh if k)}; heavy processes per run median {st.median(nh)}, "
          f"max {max(nh)}; sum of sys time median {st.median(sum(t['sy'] for t in o[3].values()) for o in xs):.1f} s")
xs = [o for o in out if o[1]]
print(f"  runs with a heavy process: the heavy processes are last in {st.median(o[2] for o in xs):.2f} of waves (median)")
# does the irq-heavy node hold the heavy processes?
agree = tot_ = 0
for r, heavy, _, tot, irq, hn in out:
    if heavy:
        tot_ += 1
        agree += max(irq, key=irq.get) == max(hn, key=hn.get)
print(f"  node with the higher irq is the node with more heavy processes in {agree}/{tot_} runs")
# rate against number of heavy processes
by = {}
for r, heavy, *_ in out:
    by.setdefault(len(heavy), []).append(r["rate"])
for k in sorted(by):
    print(f"  {k:2d} heavy processes: {len(by[k]):3d} runs, rate median {st.median(by[k]):7.2f} (min {min(by[k]):.2f}, max {max(by[k]):.2f})")
# which processes (rank within node) are heavy, over all runs
cnt = {}
for r, heavy, _, tot, *_ in out:
    for p in heavy:
        cnt[p % 8] = cnt.get(p % 8, 0) + 1
print("  heavy processes by position on the node (process mod 8): " + ", ".join(f"{k}: {cnt.get(k, 0)}" for k in range(8)))
