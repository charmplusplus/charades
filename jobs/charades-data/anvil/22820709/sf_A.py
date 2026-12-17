#!/usr/bin/env python3
"""SF 22820709 phase A: per run, node and process, the page faults, huge-page
share, NUMA-balancing counters and CPU time; per node, the free 2 MB / 4 MB
blocks per NUMA domain at the run's start and the node-wide THP counters
over the run.  usage: sf_A.py <SF output folder>"""
import os, sys
from collections import defaultdict

D = sys.argv[1]
VM = ("pgfault", "thp_fault_alloc", "thp_fault_fallback", "compact_stall", "compact_fail",
      "compact_success", "numa_hint_faults", "numa_pages_migrated", "pgscan_direct", "allocstall_movable")


def kv(line):
    return dict(x.split("=", 1) for x in line.split() if "=" in x)


def load(h):
    I, Q, S, R, N, T = {}, defaultdict(list), defaultdict(list), defaultdict(list), defaultdict(list), []
    for line in open(os.path.join(D, "samp", h + ".txt")):
        f = line.split()
        if len(f) < 2:
            continue
        typ, t = f[0], float(f[1]) if f[0] != "E" else 0
        if typ == "I":
            d = kv(line); I[d["pid"]] = d
        elif typ == "Q":
            d = kv(line); Q[d["pid"]].append((t, d))
        elif typ == "S":
            d = kv(line); S[d["pid"]].append((t, d))
        elif typ == "R":
            pid = f[2].split("=")[1]
            th = [tuple(int(y) for y in x.split(":")) for x in f[3:]]
            R[pid].append((t, th))
        elif typ == "N":
            d = kv(line)
            N[int(d["node"])].append((t, [int(x) for x in d["free"].split(",")], int(d["memfree_kB"]), int(d["anon_huge_kB"])))
        elif typ == "T":
            d = kv(line)
            T.append((t, d))
    return I, Q, S, R, N, T


def at(rows, t):
    """last row at or before t (or the first row)"""
    best = rows[0] if rows else None
    for r in rows:
        if r[0] <= t:
            best = r
    return best


runs = [kv(l) for l in open(os.path.join(D, "results_A.txt")) if "engine=charades" in l]
cache = {}
for r in runs:
    t0, t1 = float(r["start"]), float(r["end"])
    print("=" * 100)
    print("%s arm=%s pair=%s M_ev_s=%s exec_s=%s wall=%s rolled_back=%s" % (r["tag"], r["arm"], r["pair"], r["M_ev_s"], r["exec_s"], r["wall"], r["rolled_back"]))
    for h in r["nodes"].split(","):
        if h not in cache:
            cache[h] = load(h)
        I, Q, S, R, N, T = cache[h]
        pids = [p for p in I if any(t0 - 2 <= q[0] <= t1 + 2 for q in Q[p])]
        print("-- %s: node-wide over the run (counter deltas)" % h)
        a, b = at(T, t0), at(T, t1 + 1)
        print("   " + " ".join("%s=%d" % (k, int(b[1][k]) - int(a[1][k])) for k in VM if k in a[1]))
        ta = [int(x) for x in a[1]["tlb"].split(",")]; tb = [int(x) for x in b[1]["tlb"].split(",")]
        ca = [int(x) for x in a[1]["cal"].split(",")]; cb = [int(x) for x in b[1]["cal"].split(",")]
        print("   TLB shootdown IRQs per 16-core block: " + " ".join("%d" % (y - x) for x, y in zip(ta, tb)))
        print("   function-call IRQs per block:        " + " ".join("%d" % (y - x) for x, y in zip(ca, cb)))
        # blk = user:sys:irq:softirq jiffies per 16-CPU block
        ba = [[int(z) for z in x.split(":")] for x in a[1]["blk"].split("|")]
        bb = [[int(z) for z in x.split(":")] for x in b[1]["blk"].split("|")]
        print("   sys jiffies per block:                " + " ".join("%d" % (y[1] - x[1]) for x, y in zip(ba, bb)))
        print("   free 2 MB (order 9) / 4 MB (order 10) blocks per NUMA domain at the start; MemFree GB:")
        print("   " + "  ".join("d%d %d/%d %.0f" % (n, at(N[n], t0)[1][9], at(N[n], t0)[1][10], at(N[n], t0)[2] / 1048576) for n in sorted(N)))
        print("   at the end:")
        print("   " + "  ".join("d%d %d/%d %.0f" % (n, at(N[n], t1)[1][9], at(N[n], t1)[1][10], at(N[n], t1)[2] / 1048576) for n in sorted(N)))
        print("   %-8s %4s %3s %10s %7s %7s %8s %8s %6s %7s %5s %6s %s" % ("pid", "proc", "dom", "minflt", "utime", "stime", "anon_GB", "huge_GB", "huge%", "rss_GB", "maps", "numaF", "tunables"))
        rows = []
        for p in sorted(pids, key=lambda p: int(I[p].get("localid", 99))):
            q = [x for x in Q[p] if t0 - 2 <= x[0] <= t1 + 2]
            s = [x for x in S[p] if t0 - 2 <= x[0] <= t1 + 2 and x[1].get("anon_kB", "NA").isdigit()]
            rr = [x for x in R[p] if t0 - 2 <= x[0] <= t1 + 2]
            if not q:
                continue
            ql = q[-1][1]
            dom = "?"
            if rr:
                cpus = [th[4] for th in rr[-1][1] if th[2] > 0]
                if cpus:
                    ds = sorted(set(c // 16 for c in cpus))
                    dom = ",".join(map(str, ds))
            sl = s[-1][1] if s else {}
            anon = int(sl.get("anon_kB", 0)) / 1048576
            huge = int(sl.get("anon_huge_kB", 0)) / 1048576
            nf = max((int(x[1].get("numa_faults", 0)) for x in s), default=0)
            rows.append((p, I[p].get("procid"), dom, int(ql["minflt"]), int(ql["utime"]), int(ql["stime"]), anon, huge,
                         100 * huge / anon if anon else 0, int(ql["rss"]) * 4 / 1048576, sl.get("maps", "NA"), nf, I[p].get("tunables")))
        for x in rows:
            print("   %-8s %4s %3s %10d %7d %7d %8.2f %8.2f %5.1f%% %7.2f %5s %6d %s" % x)
