#!/usr/bin/env python3
"""SF 22820709 phase A, per second on one node: node-wide counter rates and
each process's minor faults, system time and huge-page share.
usage: sf_A_series.py <SF output folder> <node> [t0 t1]"""
import os, sys
from collections import defaultdict

D, H = sys.argv[1], sys.argv[2]
VM = ("pgfault", "numa_hint_faults", "numa_pte_updates", "numa_huge_pte_updates", "numa_pages_migrated",
      "pgmigrate_success", "pgmigrate_fail", "thp_fault_alloc", "thp_fault_fallback", "thp_split_pmd",
      "thp_collapse_alloc", "compact_migrate_scanned", "pgscan_kswapd")


def kv(line):
    return dict(x.split("=", 1) for x in line.split() if "=" in x)


T, Q, S, I = [], defaultdict(dict), defaultdict(dict), {}
for line in open(os.path.join(D, "samp", H + ".txt")):
    f = line.split()
    if f[0] == "T":
        T.append((float(f[1]), kv(line)))
    elif f[0] == "Q":
        d = kv(line); Q[d["pid"]][round(float(f[1]))] = d
    elif f[0] == "S":
        d = kv(line); S[d["pid"]][round(float(f[1]))] = d
    elif f[0] == "I":
        d = kv(line); I[d["pid"]] = d
t0 = float(sys.argv[3]) if len(sys.argv) > 3 else T[0][0]
t1 = float(sys.argv[4]) if len(sys.argv) > 4 else T[-1][0]
short = {"pgfault": "pgflt", "numa_hint_faults": "hint", "numa_pte_updates": "pteupd", "numa_huge_pte_updates": "hugeupd",
         "numa_pages_migrated": "nmig", "pgmigrate_success": "migok", "pgmigrate_fail": "migfail", "thp_fault_alloc": "thpA",
         "thp_fault_fallback": "thpFB", "thp_split_pmd": "splitP", "thp_collapse_alloc": "coll", "compact_migrate_scanned": "cmpscan",
         "pgscan_kswapd": "kswapd"}
print("node-wide per second on %s (TLB = shootdown IRQs per 16-core block, thousands)" % H)
print("%5s " % "t" + " ".join("%8s" % short[k] for k in VM) + "  TLB k/block")
for (ta, a), (tb, b) in zip(T, T[1:]):
    if tb < t0 or ta > t1:
        continue
    dt = tb - ta
    tl = [(int(y) - int(x)) / dt / 1000 for x, y in zip(a["tlb"].split(","), b["tlb"].split(","))]
    print("%5.0f " % (tb - t0) + " ".join("%8d" % ((int(b[k]) - int(a[k])) / dt) for k in VM) + "  " + " ".join("%5.0f" % x for x in tl))
pids = sorted([p for p in I if any(t0 - 2 <= t <= t1 + 2 for t in Q[p])], key=lambda p: int(I[p]["localid"]))
print("\nper process per second: minflt rate (thousands) / stime jiffies; S lines: huge share %")
print("%5s " % "t" + " ".join("%14s" % ("proc" + I[p]["procid"]) for p in pids))
ts = sorted(set(t for p in pids for t in Q[p]))
for ta, tb in zip(ts, ts[1:]):
    if tb < t0 or ta > t1:
        continue
    cells = []
    for p in pids:
        a, b = Q[p].get(ta), Q[p].get(tb)
        c = "-"
        if a and b:
            c = "%5.0f/%4d" % ((int(b["minflt"]) - int(a["minflt"])) / 1000, int(b["stime"]) - int(a["stime"]))
        s = S[p].get(tb)
        if s and s.get("anon_kB", "NA").isdigit() and int(s["anon_kB"]):
            c += " %3.0f%%" % (100 * int(s["anon_huge_kB"]) / int(s["anon_kB"]))
        else:
            c += "     "
        cells.append(c)
    print("%5.0f " % (tb - t0) + " ".join("%14s" % c for c in cells))
